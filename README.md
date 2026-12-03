# Raat Ka Dak — Night Mail Heritage Stays

> _"Some things are worth resurrecting."_

A submission to **Kiroween 2026**, Resurrection category, by **BookIndia Tourism**.

---

## What it is

Raat Ka Dak ("Night Mail") is a curated web directory of 12 real heritage rest houses across India — dak bungalows, circuit houses, and forest rest houses — that have been invisible online for decades. The site gives each property a searchable listing page with folklore, travel tips, coordinates, and a one-click path to contact BookIndia Tourism by email or WhatsApp.

No server. No payments. No data stored.

---

## Running locally

No build step, no install.

```bash
# Any static server works; npx serve is convenient
npx serve .
# Then open http://localhost:3000
```

The only runtime dependency is `data/listings.json`, loaded via `fetch()` from the same origin.

---

## Running tests

```bash
node tests/listings.test.js
```

This runs 12 property checks (P1–P12) against `data/listings.json` using only Node's built-in `assert` module. Exits 0 on success, 1 on any failure.

---

## Project structure

```
raat-ka-dak/
├── index.html          Single-page entry point
├── css/styles.css      All styles; no other CSS files
├── js/app.js           All behaviour; no other JS files
├── data/listings.json  12 listing objects
├── assets/img/         12 property photographs
├── tests/
│   └── listings.test.js  Schema/property tests (Node, no runner)
└── .kiro/              Spec, steering, and hooks (tooling only)
```

---

## Image credits

All images are public-domain, CC0, CC-BY, or CC-BY-SA. Full credits below.

| Listing | Photographer / Source | Licence |
|---|---|---|
| Aritar Dak Bungalow | Amitabha Gupta ([Wikimedia](https://commons.wikimedia.org/wiki/File:Aritar_Dak_Bungalow_at_Aritar,_East_Sikkim_01.jpg)) | CC BY 4.0 |
| Rinchenpong Dak Bungalow | Regi2023 ([Wikimedia](https://commons.wikimedia.org/wiki/File:Rinchenpong_Dak_Bungalow_01.jpg)) | CC BY-SA 4.0 |
| Narkanda Dak Bungalow | Museum of Photographic Arts, San Diego via Wikimedia Commons ([Wikimedia](https://commons.wikimedia.org/wiki/File:Dak_Bungalow_of_Narkanda_Village_of_Shimla_District_in_Indian_State_of_Himachal_Pradesh_in_1868_.jpg)) | Public domain |
| Malerkotla Railway Dak Bungalow | Unknown (1922 survey publication) ([Wikimedia](https://commons.wikimedia.org/wiki/File:Photograph_of_the_Dak_Bungalow_(adjoining_railway_station),_Malerkotla,_Malerkotla_State,_published_in_%27Indian_States,_A_Biographical,_Historical,_and_Administrative_Survey%27_(1922)_(cropped).jpg)) | Public domain |
| Cooch Behar Government Circuit House | Amitabha Gupta ([Wikimedia](https://commons.wikimedia.org/wiki/File:Government_Circuit_House,_Naranarayan_Road,_Coochbehar_Town,_West_Bengal,_India_01.jpg)) | CC BY 4.0 |
| Sanchi Circuit House | Biswarup Ganguly ([Wikimedia](https://commons.wikimedia.org/wiki/File:Entrance_-_Circuit_House_-_Sanchi_-_2013-02-21_4243.JPG)) | CC BY 3.0 |
| Gorumara Forest Rest House | Jonoikobangali ([Wikimedia](https://commons.wikimedia.org/wiki/File:Gorumara_Forest_Rest_House_Arnab_Dutta.JPG)) | CC BY-SA 3.0 |
| Kasauli Government Circuit House | Harvinder Chandigarh ([Wikimedia](https://commons.wikimedia.org/wiki/File:Government_circuit_house,_Kasauli,India.jpg)) | CC BY-SA 4.0 |
| Jhirna Forest Rest House | A. J. T. Johnsingh, WWF-India and NCF ([Wikimedia](https://commons.wikimedia.org/wiki/File:Jhirna_forest_rest_house,_built_in_1908,_Corbett_TR,_AJTJ.jpg)) | CC BY-SA 4.0 |
| Jiridamali Forest Rest House | Biswarup Ganguly ([Wikimedia](https://commons.wikimedia.org/wiki/File:Forest_Rest_House_Office_-_Jiridamali_-_Dhenkanal_2018-01-25_9155.JPG)) | CC BY 3.0 |
| Dodital Forest Rest House | Sumita Roy Dutta ([Wikimedia](https://commons.wikimedia.org/wiki/File:Forest_rest_house_at_Dodital_Uttarakhand_India_DSCN4906.jpg)) | CC BY-SA 4.0 |
| Theppakadu Log House | Timothy A. Gonsalves ([Wikimedia](https://commons.wikimedia.org/wiki/File:Log_House_Theppakadu_Mudumalai_Sep22_A7C_02935.jpg)) | CC BY-SA 4.0 |

---

## Folklore disclaimer

All stories on this site are oral tradition — told on the verandah, not verified history. They are storytelling, not factual claims about these properties or their guests.

---

## Contact

Enquiries: [Support@bookindiatourism.com](mailto:Support@bookindiatourism.com)

---

## Hackathon notes

- **Category:** Resurrection
- **Constraint:** Vanilla HTML/CSS/JS, no build step, no frameworks, no external network requests at page load
- **Hosting:** GitHub Pages (repo root served directly)
- **Data source:** `data/listings.json`, 12 real properties, hand-curated
