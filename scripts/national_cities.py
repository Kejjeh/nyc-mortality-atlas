"""Build a public city-year snapshot from FBI CIUS Table 8 workbooks."""
import collections
import datetime
import hashlib
import io
import json
from pathlib import Path
import re
import sys
import time
import urllib.parse
import urllib.request
import zipfile

from openpyxl import load_workbook

BASE = "https://api.usa.gov/crime/fbi/cde/s3/signedurl?"
STATES = set("Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|District of Columbia|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming|Puerto Rico".split("|"))


def download(url):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=100) as response:
                return response.read()
        except OSError:
            if attempt == 2:
                raise RuntimeError("FBI download failed; previous snapshot retained") from None
            time.sleep(3 * (attempt + 1))


def parse(book):
    sheet = load_workbook(io.BytesIO(book), read_only=True, data_only=True).active
    rows = iter(sheet.values)
    for row in rows:
        header = [re.sub(r"\s+", " ", str(v)).strip().lower() for v in row]
        if "city" in header and "population" in header and "state" in header:
            break
    else:
        raise ValueError("Table 8 header changed")
    state_i, city_i, pop_i = map(header.index, ["state", "city", "population"])
    murder_i = next(i for i,h in enumerate(header) if "murder" in h and "manslaughter" in h)
    grouped = collections.defaultdict(list)
    current = None
    for row in rows:
        st = row[state_i]
        if st:
            current = re.sub(r"[\d,*]+$", "", str(st).strip()).strip().title()
            if current == "District Of Columbia":
                current = "District of Columbia"
        city, pop, deaths = row[city_i], row[pop_i], row[murder_i]
        if current not in STATES or not isinstance(city,str) or not city.strip():
            continue
        name = re.sub(r"[\d,*]+$", "", city.strip()).strip()
        if not name:
            continue
        grouped[current,name].append((pop,deaths))
    records=[]
    for (state, city), entries in sorted(grouped.items()):
        pop, deaths = entries[0]
        if len(entries)==1 and isinstance(pop,(float,int)) and pop>0 and int(pop)==pop and isinstance(deaths,(float,int)) and deaths>=0 and int(deaths)==deaths:
            records.append([state,city,int(pop),int(deaths)])
    if len(records)<5000 or len({r[0] for r in records})<40:
        raise ValueError(f"Incomplete national table: {len(records)} usable records")
    return records,len(grouped)-len(records)


def annual(year):
    key=f"cius/{year}/offenses-known-to-le-{year}.zip"
    link=json.loads(download(BASE+urllib.parse.urlencode({"key":key,"API_KEY":"DEMO_KEY"})))[key]
    with zipfile.ZipFile(io.BytesIO(download(link))) as z:
        names=[n for n in z.namelist() if re.search(r"table[ _-]*0?8[^0-9]",Path(n).name,re.I) and n.lower().endswith(".xlsx") and not n.startswith("__MACOSX")]
        if len(names)!=1:
            raise ValueError(f"{year}: expected one Table 8 workbook, found {names}")
        book=z.read(names[0])
    rows,excluded=parse(book)
    print(year,len(rows),"eligible",excluded,"excluded",flush=True)
    return {"year":year,"sourceKey":key,"workbook":names[0],"sha256":hashlib.sha256(book).hexdigest(),"excluded":excluded,"rows":rows}


if __name__=="__main__":
    output=Path(sys.argv[1])
    output.mkdir(parents=True,exist_ok=True)
    info=[]
    for year in map(int,sys.argv[2:]):
        table=annual(year)
        # A content-addressed filename allows readers to load an internally consistent release.
        file=f"cities-{year}-{table['sha256'][:12]}.json"
        (output/file).write_text(json.dumps(table.pop("rows"),separators=(",",":")),encoding="utf-8")
        info.append(dict(table,file=file))
    (output/"manifest.json").write_text(json.dumps({"checked":datetime.date.today().isoformat(),"years":info},indent=2),encoding="utf-8")
