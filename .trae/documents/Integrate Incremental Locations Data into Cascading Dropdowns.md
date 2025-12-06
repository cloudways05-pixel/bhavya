## Scalable Ingestion Plan for India States + UTs
- Create `apps/web/data/locations/india/` with one JSON file per state/UT for manageability
- Add a small aggregator that loads all files and produces a single `locations.json` at runtime (or merge in code)
- Preserve your naming, deduplicate, and sort for UI; maintain aliases if needed
- Wire `signup.tsx` cascading dropdowns to the aggregated map: Country → State → Cities

## File Structure
- `apps/web/data/locations/india/andhra-pradesh.json`
- `apps/web/data/locations/india/arunachal-pradesh.json`
- `apps/web/data/locations/india/assam.json`
- ... (one file each for: Bihar, Chhattisgarh, Goa, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland, Odisha, Punjab, Rajasthan, Sikkim, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand, West Bengal)
- UTs: Andaman & Nicobar Islands, Chandigarh, Dadra & Nagar Haveli and Daman & Diu, Delhi (NCT), Jammu & Kashmir, Ladakh, Lakshadweep, Puducherry

## Example File Content (Assam)
- `apps/web/data/locations/india/assam.json`:
  - {
    "state": "Assam",
    "cities": [
      "Guwahati","North Guwahati","Dispur","Jorhat","Titabor","Mariani","Teok",
      "Dibrugarh","Naharkatia","Duliajan","Digboi","Tinsukia","Makum","Doom Dooma",
      "Silchar","Lakhipur","Karimganj","Hailakandi",
      "Nagaon","Hojai","Doboka","Kaliabor","Kampur",
      "Tezpur","Dhekiajuli","Biswanath Chariali",
      "Mangaldoi","Udalguri","Rangia",
      "Barpeta","Barpeta Road",
      "Bongaigaon","Goalpara",
      "Dhubri","Gossaigaon","Kokrajhar",
      "Sivasagar","Nazira","Sonari","Moranhat",
      "Ledo","Lumding","Badarpur","Sarbhog","Gauripur","Marigaon (Morigaon)"
    ]
  }

## Aggregation Logic
- Read all `india/*.json` files into `{ India: { [state]: cities[] } }`
- Deduplicate cities, keep provided casing and names
- Sort for UI; optionally store raw order in metadata for audit

## Wiring Steps
1) Implement runtime aggregation in `signup.tsx` (or a helper) to build the map
2) Derive `stateOptions` from `Object.keys(locations['India'])`
3) Derive `cityOptions` from `locations['India'][state]`
4) Reset `state`/`city` on parent change; disable child dropdowns until parent is selected

## Validation & Performance
- Validate each file (no empty names, no duplicates)
- For very large city lists, enable type-ahead filter
- Lazy-load state files when selected to keep initial bundle small

## Next
- I will create files for the states you’ve provided (Assam, Bihar, Chhattisgarh, Goa, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland, Odisha, Punjab, Rajasthan, Sikkim, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand, West Bengal) and UTs, then wire the dropdowns to the aggregated data.