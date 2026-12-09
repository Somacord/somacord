"""Export the approved Overture places for the launch area to venues.json.
Rules: docs/venue-loading-plan.md. Settings: venue-config.json."""
import json
import sys
from pathlib import Path

import duckdb

config = json.loads((Path(__file__).parent / "venue-config.json").read_text())
box = config["bbox"]
source = f"s3://overturemaps-us-west-2/release/{config['release']}/theme=places/type=place/*"

db = duckdb.connect()
db.execute("INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';")
rows = db.execute(
    f"""
    SELECT id, names.primary, taxonomy.primary, addresses[1].locality,
           round((bbox.ymin + bbox.ymax) / 2, 6), round((bbox.xmin + bbox.xmax) / 2, 6)
    FROM read_parquet('{source}')
    WHERE bbox.xmin BETWEEN ? AND ? AND bbox.ymin BETWEEN ? AND ?
      AND operating_status = 'open'
      AND confidence >= ?
      AND names.primary IS NOT NULL
      AND (list_contains(?, taxonomy.primary) OR list_has_any(taxonomy.hierarchy, ?))
      AND NOT list_contains(?, taxonomy.primary)
      AND NOT list_has_any(coalesce(taxonomy.hierarchy, []), ?)
    ORDER BY id
    """,
    [box["west"], box["east"], box["south"], box["north"], config["minConfidence"],
     config["include"], config["includeAncestors"], config["exclude"], config["exclude"]],
).fetchall()

# The approved plan counted about 3,800. Far fewer or far more means the data or filters changed.
if not 2500 <= len(rows) <= 5000:
    sys.exit(f"Unexpected venue count: {len(rows)}. Nothing written.")

keys = ["id", "name", "category", "neighborhood", "latitude", "longitude"]
venues = [dict(zip(keys, row), release=config["release"]) for row in rows]
Path(sys.argv[1]).write_text(json.dumps(venues, ensure_ascii=False, separators=(",", ":")))
print(f"Wrote {len(venues)} venues")
