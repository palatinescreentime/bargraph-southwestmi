# 🍺 The Bar Graph — Palatine, IL

Live at **[palatine.bargraph.city](https://palatine.bargraph.city)**

Part of the [Bar Graph](https://bargraph.city) network — interactive scatter plots
mapping local bars and restaurants by vibe and food quality.

## Adding this city's data
Edit `src/data/palatine.js` — each bar entry looks like:
```js
{ name: "Bar Name", address: "123 Main St", cat: "Sports Bar", price: 8, x: 1.2, y: -0.5 }
```
- `x`: -5 (Sketchy) → +5 (Classy)
- `y`: -5 (Just Drinks) → +5 (Destination Dining)
- `price`: average drink in dollars (controls circle size)

## Adding a new city
1. Duplicate this entire repo, rename it `bargraph-[cityname]`
2. Replace `src/data/palatine.js` with your city's data file
3. Update `public/CNAME` to `[cityname].bargraph.city`
4. Update `index.html` title
5. Push to GitHub, enable Pages, add DNS CNAME in Namecheap

## Running locally
```bash
npm install
npm run dev
```
