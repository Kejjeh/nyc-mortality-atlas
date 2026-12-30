"""Reproduce the 2024 diary checks. Requires pandas, numpy, scipy.
Run: python diary_checks.py PATH_TO_EXTRACTED_CMAP_CSVS PATH_TO_CHICAGO_TRACT_IDS
Tract input: one 11-digit 2020 Chicago census tract GEOID per line, no header.
NYC Open Data queries are public and read-only. No respondent files are written.
"""
import argparse
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

import json
import numpy as np
import pandas as pd
from scipy.stats import beta, norm


def city_query(dataset, select, where, **extra):
    params = {"$select": select, "$where": where, "$limit": "50000", **extra}
    url = f"https://data.cityofnewyork.us/resource/{dataset}.json?{urlencode(params)}"
    with urlopen(url, timeout=120) as response:
        data = json.load(response)
    if len(data) == 50000:
        raise ValueError("Query reached its row limit; paginate before using.")
    return pd.DataFrame(data)


def nyc_sums(dataset, weight, filters):
    frame = city_query(dataset, f"hh_id,sum({weight}) as v",
                       f"{weight}>0 AND {filters}", **{"$group": "hh_id"})
    return frame.set_index("hh_id").v.astype(float)


def cycling_nyc():
    midweek = "travel_dow in (2,3,4)"
    bicycle = "unlinked_trip=0 AND mode_priority in (2,4,82,103,201,202,203,204)"
    return pd.concat({
        "trips": nyc_sums("wgnh-qwsg", "trip_weight_citywide", midweek+" AND "+bicycle),
        "days": nyc_sums("naav-ygga", "day_weight_citywide", midweek),
        "people": nyc_sums("i2im-iqtt", "person_weight_citywide", "1=1"),
        "commuters": nyc_sums("i2im-iqtt", "person_weight_citywide", "work_mode=103"),
    }, axis=1).fillna(0)


def cycling_chicago(directory, tract_file):
    homes = pd.read_csv(directory / "hh.csv", dtype={"home_tract_2020": str})
    tracts = set(tract_file.read_text().splitlines())
    homes = homes[homes.home_tract_2020.isin(tracts) & (homes.hh_weight > 0)]
    def totals(file, mode, bike, weight):
        frame = pd.read_csv(directory / file, usecols=["hh_id", mode, weight])
        return frame[(frame[mode] == bike) & (frame[weight] > 0)].groupby("hh_id")[weight].sum()
    return pd.DataFrame({
        "trips": totals("trip_linked.csv", "linked_trip_mode", 11, "linked_trip_weight"),
        "commuters": totals("person.csv", "work_mode", 103, "person_weight"),
    }).reindex(homes.hh_id).fillna(0)


def estimate(frame, powers):
    columns = frame[list(powers)]
    signs = pd.Series(powers)
    totals = columns.sum()
    point = np.prod(totals ** signs)
    influence = (columns / totals * signs).sum(axis=1)
    log_se = np.sqrt(len(frame) * influence.var(ddof=1))
    return point, log_se


def interval(point, log_se, confidence=.95):
    z = norm.ppf((1+confidence)/2)
    return point*np.exp(np.array([-1, 1])*z*log_se)


def diary_clock(frame, prefix):
    cols = ["date", "hour", "minute", "seconds" if prefix == "depart" else "second"]
    date, hour, minute, second = (frame[f"{prefix}_{c}"] for c in cols)
    h, m, s = (pd.to_numeric(col, errors="coerce") for col in (hour, minute, second))
    valid = h.between(0,23) & m.between(0,59) & s.between(0,59)
    return pd.to_datetime(date).where(valid) + pd.to_timedelta(3600*h+60*m+s,unit="s")


def subway():
    cols = ("hh_id,linked_trip_id,leg_num,mode_priority,mode_type,trip_weight_citywide,"
            "depart_date,depart_hour,depart_minute,depart_seconds,"
            "arrive_date,arrive_hour,arrive_minute,arrive_second")
    frame = city_query("wgnh-qwsg", cols, "unlinked_trip=1 AND n_legs=3 AND trip_weight_citywide>0")
    frame["begin"] = diary_clock(frame, "depart")
    frame["end"] = diary_clock(frame, "arrive")
    records = []
    for _, legs in frame.sort_values("leg_num").groupby("linked_trip_id"):
        if legs.leg_num.tolist() != ["1","2","3"]:
            continue
        a,b,c = legs.itertuples(index=False)
        if (a.mode_type,b.mode_priority,c.mode_type) != ("1","30","1"):
            continue
        if not (a.begin <= a.end <= b.begin <= b.end <= c.begin <= c.end):
            continue
        if legs.trip_weight_citywide.astype(float).max()-legs.trip_weight_citywide.astype(float).min() >= 1e-5:
            continue
        inner = (c.begin-a.end).total_seconds()/60
        if inner > 0:
            records.append((a.hh_id,float(b.trip_weight_citywide),inner,(c.end-a.begin).total_seconds()/60))
    trips = pd.DataFrame(records,columns=["hh","w","inner","outer"])
    for subset in (trips,trips[trips.outer<=180]):
        for clock in ("inner","outer"):
            mean = np.average(subset[clock],weights=subset.w)
            scores = ((subset[clock]-mean)*subset.w/subset.w.sum()).groupby(subset.hh).sum()
            se = np.sqrt(len(scores)*scores.var(ddof=1))
            print(clock,len(subset),len(scores),mean,mean+np.array([-1,1])*1.96*se)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cmap",type=Path)
    parser.add_argument("tracts",type=Path)
    args = parser.parse_args()
    subway()
    city = cycling_nyc()
    chicago = cycling_chicago(args.cmap,args.tracts)
    volumes = []
    for name,data,powers in [("NYC",city,{"trips":1,"people":1,"days":-1}),
                             ("Chicago",chicago,{"trips":1})]:
        volume,se = estimate(data,powers)
        factor,fs = estimate(data,{**powers,"commuters":-1})
        volumes.append((volume,se))
        print(name,len(data),volume,interval(volume,se),factor,interval(factor,fs))
    (ny,sn),(chi,sc) = volumes
    allocation = .025
    odds = np.array([beta.ppf(allocation/2,11,41),beta.ppf(1-allocation/2,12,40)])
    joint = odds/(1-odds)*interval(ny/chi,np.hypot(sn,sc),1-allocation)
    print("Chicago/NYC direct diary scenario",11/40*ny/chi,joint)


if __name__ == "__main__":
    main()
