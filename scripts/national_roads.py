"""Aggregate the NHTSA FARS crash file by its own state and city codes."""
import collections
import csv
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile
from national_cities import download


def annual(year, output):
    source=f"https://static.nhtsa.gov/nhtsa/downloads/FARS/{year}/National/FARS{year}NationalCSV.zip"
    with zipfile.ZipFile(io.BytesIO(download(source))) as archive:
        name, = [n for n in archive.namelist() if Path(n).name.lower()=="accident.csv"]
        raw=archive.read(name)
    groups=collections.defaultdict(int)
    seen=set()
    total=outside=0
    for r in csv.DictReader(io.StringIO(raw.decode("cp1252"))):
        key=r["ST_CASE"]
        if key in seen or int(r["YEAR"])!=year:
            raise ValueError("Unexpected duplicate case or incorrect reporting year")
        seen.add(key)
        deaths=int(r["FATALS"])
        if deaths<=0:
            raise ValueError("Invalid fatality count")
        total+=deaths
        code=int(r["CITY"])
        if code in (0,9997,9998,9999) or r["CITYNAME"].strip().lower() in ("unknown","not reported","other","not applicable"):
            outside+=deaths
            continue
        groups[(r["STATENAME"].strip(),r["CITYNAME"].strip(),code)]+=deaths
    rows=[[s,c,code,k] for (s,c,code),k in sorted(groups.items())]
    if len(rows)<1000 or sum(r[3] for r in rows)+outside!=total or total<25000:
        raise ValueError("Incomplete FARS release")
    sha=hashlib.sha256(raw).hexdigest()
    file=f"road-{year}-{sha[:12]}.json"
    (output/file).write_text(json.dumps(rows,separators=(",",":")),encoding="utf-8")
    print(year,len(rows),"FARS locations",total,"fatalities",outside,"unassigned",flush=True)
    return dict(year=year,source=source,file=file,sha256=sha,total=total,unassigned=outside)


if __name__=="__main__":
    out=Path(sys.argv[1])
    years=[annual(int(y),out) for y in sys.argv[2:]]
    (out/"roads.json").write_text(json.dumps({"years":years},indent=2),encoding="utf-8")
