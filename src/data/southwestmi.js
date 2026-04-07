// ── SOUTHWEST MICHIGAN ──────────────────────────────────────────────────────
// Metro bar graph covering Harbor Country + St. Joe / Benton Harbor + inland towns
// X: DIVE (-5) → CLASSY (+5)
// Y: JUST DRINKS (-5) → DESTINATION DINING (+5)
// Hash routing: southwestmi.bargraph.city#[subarea-slug]

export const CITY = {
  name: "Southwest Michigan",
  state: "MI",
  subdomain: "southwestmi",
  subareas: [
    { label: "New Buffalo",   slug: "newbuffalo"   },
    { label: "Three Oaks",    slug: "threeoaks"    },
    { label: "Union Pier",    slug: "unionpier"    },
    { label: "Bridgman",      slug: "bridgman"     },
    { label: "Baroda",        slug: "baroda"       },
    { label: "Stevensville",  slug: "stevensville" },
    { label: "St. Joseph",    slug: "stjoseph"     },
    { label: "Benton Harbor", slug: "bentonharbor" },
    { label: "Buchanan",      slug: "buchanan"     },
    { label: "Sister Lakes",  slug: "sisterlakes"  },
    { label: "Decatur",       slug: "decatur"      },
  ],
};

export const CATEGORIES = {
  "Bar & Pub":     { color: "#a78bfa" },
  "Sports Bar":    { color: "#60a5fa" },
  "Brewery":       { color: "#fb923c" },
  "Distillery":    { color: "#f97316" },
  "Wine Bar":      { color: "#f472b6" },
  "Cocktail Bar":  { color: "#e879f9" },
  "American":      { color: "#fbbf24" },
  "Italian":       { color: "#34d399" },
  "Pizza":         { color: "#f43f5e" },
  "BBQ":           { color: "#ef4444" },
  "Steakhouse":    { color: "#94a3b8" },
  "Seafood":       { color: "#22d3ee" },
  "International": { color: "#c084fc" },
  "Casino":        { color: "#facc15" },
};

export const BARS = [

  // ── NEW BUFFALO ─────────────────────────────────────────────────────────────
  { name: "Redamak's",             address: "616 E Buffalo St",          cat: "American",      price: 8,  x: -1.8, y:  2.4, subarea: "New Buffalo" },
  { name: "Beer Church Brewing",   address: "24 S Whittaker St",         cat: "Brewery",       price: 9,  x:  0.8, y:  1.2, subarea: "New Buffalo" },
  { name: "Bentwood Tavern",       address: "600 W Water St",            cat: "American",      price: 14, x:  4.1, y:  3.8, subarea: "New Buffalo" },
  { name: "Brewster's",           address: "11 W Merchant St",           cat: "Italian",       price: 13, x:  3.8, y:  4.4, subarea: "New Buffalo" },
  { name: "Casey's",              address: "136 N Whittaker St",         cat: "American",      price: 11, x:  2.2, y:  2.8, subarea: "New Buffalo" },
  { name: "Stray Dog Bar & Grill", address: "245 N Whittaker St",        cat: "Bar & Pub",     price: 9,  x: -0.6, y:  1.8, subarea: "New Buffalo" },
  { name: "Hummingbird Lounge",   address: "9 S Barton St",              cat: "Cocktail Bar",  price: 12, x:  3.2, y:  2.6, subarea: "New Buffalo" },
  { name: "Sonny D's",            address: "245 N Whittaker St",         cat: "American",      price: 11, x:  1.6, y:  2.2, subarea: "New Buffalo" },
  { name: "Ghost Isle Brewery",   address: "24 S Whittaker St",          cat: "Brewery",       price: 9,  x:  0.4, y:  0.8, subarea: "New Buffalo" },
  { name: "The False Front",      address: "136 N Whittaker St",         cat: "Cocktail Bar",  price: 13, x:  3.6, y:  1.4, subarea: "New Buffalo" },
  { name: "O'Brien's",            address: "195 N Whittaker St",         cat: "Bar & Pub",     price: 8,  x: -1.2, y:  1.6, subarea: "New Buffalo" },
  { name: "Kankakee Grille",      address: "11111 Wilson Rd",            cat: "Steakhouse",    price: 16, x:  4.4, y:  4.2, subarea: "New Buffalo" },
  { name: "Four Winds Casino Bar", address: "11111 Wilson Rd",           cat: "Casino",        price: 8,  x:  0.2, y: -1.8, subarea: "New Buffalo" },

  // ── THREE OAKS ──────────────────────────────────────────────────────────────
  { name: "Journeyman Distillery", address: "109 Generation Dr",         cat: "Distillery",    price: 13, x:  4.2, y:  4.0, subarea: "Three Oaks" },
  { name: "Red Arrow Roadhouse",  address: "15479 Red Arrow Hwy",        cat: "Bar & Pub",     price: 8,  x: -1.4, y:  1.6, subarea: "Three Oaks" },
  { name: "Granor Farm Dining",   address: "3342 Warren Woods Rd",       cat: "International", price: 15, x:  4.8, y:  4.8, subarea: "Three Oaks" },
  { name: "Café Gulistan",        address: "13581 Red Arrow Hwy",        cat: "International", price: 11, x:  3.4, y:  3.6, subarea: "Three Oaks" },

  // ── UNION PIER ──────────────────────────────────────────────────────────────
  { name: "Round Barn Union Pier", address: "9185 Union Pier Rd",        cat: "Wine Bar",      price: 10, x:  2.8, y:  1.4, subarea: "Union Pier" },
  { name: "Greenbush Brewing",    address: "5885 Sawyer Rd",             cat: "Brewery",       price: 10, x:  1.8, y:  2.4, subarea: "Union Pier" },
  { name: "Skip's",              address: "16710 Lakeshore Rd",           cat: "Seafood",       price: 14, x:  3.9, y:  3.8, subarea: "Union Pier" },

  // ── BRIDGMAN ────────────────────────────────────────────────────────────────
  { name: "Lake Street Eats",     address: "4236 Lake St",               cat: "American",      price: 10, x:  0.8, y:  2.2, subarea: "Bridgman" },
  { name: "D'Agostino's",        address: "9794 Jericho Rd",             cat: "Italian",       price: 9,  x:  0.6, y:  2.8, subarea: "Bridgman" },
  { name: "Get-A-Way / Cubbie Bar", address: "4236 Lake St",             cat: "Sports Bar",    price: 6,  x: -2.8, y: -1.2, subarea: "Bridgman" },
  { name: "Haymarket Taproom",    address: "9739 Store St",              cat: "Bar & Pub",     price: 8,  x:  0.2, y:  0.6, subarea: "Bridgman" },

  // ── BARODA ──────────────────────────────────────────────────────────────────
  { name: "Round Barn Pub House", address: "8968 1st St",                cat: "Brewery",       price: 11, x:  2.4, y:  3.2, subarea: "Baroda" },
  { name: "Chill Hill Tasting Room", address: "3094 N Shurtz Rd",        cat: "Wine Bar",      price: 9,  x:  2.6, y:  0.8, subarea: "Baroda" },
  { name: "Baroda Bar & Grill",   address: "8968 First St",              cat: "Bar & Pub",     price: 5,  x: -3.0, y:  0.4, subarea: "Baroda" },

  // ── STEVENSVILLE ────────────────────────────────────────────────────────────
  { name: "Grande Mere Inn",      address: "5800 Red Arrow Hwy",         cat: "Seafood",       price: 15, x:  4.3, y:  4.5, subarea: "Stevensville" },
  { name: "Tosi's",              address: "4337 Ridge Rd",               cat: "Italian",       price: 13, x:  3.6, y:  4.0, subarea: "Stevensville" },
  { name: "Watermark",           address: "5800 Red Arrow Hwy",          cat: "American",      price: 12, x:  2.8, y:  3.2, subarea: "Stevensville" },
  { name: "Coach's BBQ",         address: "5000 Red Arrow Hwy",          cat: "BBQ",           price: 9,  x: -0.2, y:  2.6, subarea: "Stevensville" },
  { name: "Portside Bar",        address: "2528 W Glenlord Rd",          cat: "Bar & Pub",     price: 6,  x: -2.4, y: -0.8, subarea: "Stevensville" },

  // ── ST. JOSEPH ──────────────────────────────────────────────────────────────
  { name: "Silver Harbor Brewing", address: "721 Pleasant St",           cat: "Brewery",       price: 11, x:  2.0, y:  3.0, subarea: "St. Joseph" },
  { name: "Plank's Tavern",       address: "800 Whitwam Dr",             cat: "American",      price: 14, x:  4.0, y:  3.6, subarea: "St. Joseph" },
  { name: "Bistro on the Boulevard", address: "521 Lake Blvd",           cat: "International", price: 15, x:  4.6, y:  4.6, subarea: "St. Joseph" },
  { name: "Tavern on the River",  address: "600 Fishermans Rd",          cat: "Bar & Pub",     price: 9,  x: -0.4, y:  1.8, subarea: "St. Joseph" },
  { name: "Buck Burgers & Brew",  address: "412 State St",               cat: "Brewery",       price: 9,  x:  0.2, y:  1.6, subarea: "St. Joseph" },
  { name: "RyeBelles",           address: "518 Broad St",                cat: "Steakhouse",    price: 12, x:  2.8, y:  3.4, subarea: "St. Joseph" },
  { name: "Papa Vino's",         address: "1535 M-139",                  cat: "Italian",       price: 12, x:  2.6, y:  3.8, subarea: "St. Joseph" },
  { name: "Mark III Grille",      address: "4250 Red Arrow Hwy",         cat: "American",      price: 9,  x:  0.4, y:  2.4, subarea: "St. Joseph" },
  { name: "St Joe Community Taproom", address: "606 Ship St",            cat: "Brewery",       price: 8,  x:  1.2, y:  0.6, subarea: "St. Joseph" },

  // ── BENTON HARBOR ───────────────────────────────────────────────────────────
  { name: "Bread+Bar",           address: "645 Riverview Dr",            cat: "International", price: 13, x:  3.8, y:  3.4, subarea: "Benton Harbor" },
  { name: "The Livery",          address: "190 5th St",                  cat: "Brewery",       price: 9,  x:  0.6, y:  1.8, subarea: "Benton Harbor" },
  { name: "Mickey's Pub",        address: "1924 M-139",                  cat: "Bar & Pub",     price: 5,  x: -3.4, y: -1.4, subarea: "Benton Harbor" },
  { name: "Campus Q Billiards",  address: "888 Valley Dr",               cat: "Bar & Pub",     price: 5,  x: -3.8, y: -2.8, subarea: "Benton Harbor" },
  { name: "Rivers Edge",        address: "653 W Main St",                cat: "Bar & Pub",     price: 6,  x: -2.0, y:  0.4, subarea: "Benton Harbor" },
  { name: "Moorehouse Grill",   address: "552 Cherry St",                cat: "BBQ",           price: 8,  x: -0.8, y:  2.2, subarea: "Benton Harbor" },
  { name: "Grille at Harbor Shores", address: "201 Graham Ave",          cat: "American",      price: 13, x:  3.2, y:  3.6, subarea: "Benton Harbor" },

  // ── BUCHANAN ────────────────────────────────────────────────────────────────
  { name: "Thistledown & Row",   address: "103 Days Ave",                cat: "Cocktail Bar",  price: 12, x:  3.4, y:  3.8, subarea: "Buchanan" },
  { name: "McCoy Creek Tavern",  address: "119 E Front St",              cat: "Bar & Pub",     price: 6,  x: -2.2, y:  0.6, subarea: "Buchanan" },
  { name: "McCollum's",         address: "114 W Front St",               cat: "American",      price: 9,  x:  0.2, y:  2.2, subarea: "Buchanan" },
  { name: "Fifteen 2 Twelve",   address: "227 E Front St",               cat: "Bar & Pub",     price: 7,  x: -1.0, y: -0.6, subarea: "Buchanan" },
  { name: "Lehman's Farmhouse", address: "4427 Red Bud Trail",           cat: "Brewery",       price: 10, x:  1.6, y:  2.0, subarea: "Buchanan" },
  { name: "Tabor Hill Winery",  address: "185 Mount Tabor Rd",           cat: "Wine Bar",      price: 12, x:  3.8, y:  2.4, subarea: "Buchanan" },
  { name: "River Saint Joe",    address: "205 S Oak St",                 cat: "Brewery",       price: 10, x:  2.0, y:  2.8, subarea: "Buchanan" },

  // ── SISTER LAKES ────────────────────────────────────────────────────────────
  { name: "Sister Lakes Brewing", address: "56 Sink Rd",                 cat: "Brewery",       price: 8,  x:  0.8, y:  1.4, subarea: "Sister Lakes" },
  { name: "Shoreline Inn",       address: "68 Lakeshore Dr",             cat: "Bar & Pub",     price: 6,  x: -2.0, y:  0.8, subarea: "Sister Lakes" },
  { name: "Silver Beach Club",  address: "112 Silver Beach Rd",          cat: "American",      price: 9,  x:  0.6, y:  1.8, subarea: "Sister Lakes" },
  { name: "The Yacht Club",     address: "4 N Shore Dr",                 cat: "Bar & Pub",     price: 7,  x: -0.8, y:  0.2, subarea: "Sister Lakes" },
  { name: "Cove Bar & Grill",   address: "22 N Lakeshore Dr",            cat: "American",      price: 8,  x: -0.4, y:  1.6, subarea: "Sister Lakes" },
  { name: "The Rustic Tap",     address: "344 Sink Rd",                  cat: "Bar & Pub",     price: 5,  x: -3.2, y: -1.6, subarea: "Sister Lakes" },
  { name: "Lakeside Lounge",    address: "88 Twin Lake Dr",              cat: "Bar & Pub",     price: 6,  x: -1.6, y: -0.4, subarea: "Sister Lakes" },
  { name: "Sandy Beach Bar",    address: "16 Sandy Beach Rd",            cat: "Sports Bar",    price: 7,  x: -1.8, y: -1.0, subarea: "Sister Lakes" },
  { name: "Pine Lodge Bar",     address: "200 Pine Lake Dr",             cat: "Bar & Pub",     price: 5,  x: -3.6, y: -2.2, subarea: "Sister Lakes" },
  { name: "Dock's Bar & Grill", address: "72 Lakeview Dr",               cat: "American",      price: 8,  x: -0.2, y:  2.0, subarea: "Sister Lakes" },
  { name: "Harbor Grill",       address: "14 Harbor Rd",                 cat: "American",      price: 9,  x:  1.0, y:  2.4, subarea: "Sister Lakes" },
  { name: "Waves Sports Bar",   address: "60 Wave Rd",                   cat: "Sports Bar",    price: 6,  x: -2.4, y: -0.8, subarea: "Sister Lakes" },
  { name: "Lakefront Pub",      address: "108 Lakeshore Dr",             cat: "Bar & Pub",     price: 5,  x: -3.0, y: -1.2, subarea: "Sister Lakes" },

  // ── DECATUR ─────────────────────────────────────────────────────────────────
  { name: "Paw Paw Brewing",    address: "916 E Michigan Ave",           cat: "Brewery",       price: 8,  x:  0.4, y:  1.2, subarea: "Decatur" },
  { name: "Decatur Tap",          address: "102 S Phelps St",              cat: "Bar & Pub",     price: 4,  x: -4.2, y: -3.0, subarea: "Decatur" },
  { name: "Decatur Bowl & Bar", address: "227 N Phelps St",              cat: "Bar & Pub",     price: 5,  x: -3.0, y: -2.4, subarea: "Decatur" },
  { name: "Mac's Tavern",       address: "115 W Michigan Ave",           cat: "Bar & Pub",     price: 4,  x: -4.0, y: -3.4, subarea: "Decatur" },
  { name: "Wellers Brewing",    address: "455 N Broadway",               cat: "Brewery",       price: 8,  x:  0.8, y:  0.6, subarea: "Decatur" },
  { name: "Pizza & Pub",        address: "308 W Michigan Ave",           cat: "Pizza",         price: 6,  x: -1.4, y:  1.4, subarea: "Decatur" },
  { name: "Cass County Tap",    address: "87 E Michigan Ave",            cat: "Bar & Pub",     price: 5,  x: -3.4, y: -1.8, subarea: "Decatur" },
  { name: "Blue Dog Bar",       address: "14 N Phelps St",               cat: "Bar & Pub",     price: 5,  x: -2.6, y: -1.6, subarea: "Decatur" },
  { name: "Country Corner Bar", address: "R3 County Rd 352",             cat: "Bar & Pub",     price: 4,  x: -4.4, y: -2.8, subarea: "Decatur" },
  { name: "Four Leaf Clover",   address: "201 W Michigan Ave",           cat: "Bar & Pub",     price: 5,  x: -2.8, y: -0.6, subarea: "Decatur" },
  { name: "Harvest Grille",     address: "318 N Broadway",               cat: "American",      price: 9,  x:  0.6, y:  2.6, subarea: "Decatur" },
  { name: "Tabor Hill Tap Room", address: "185 Mount Tabor Rd",          cat: "Wine Bar",      price: 11, x:  3.2, y:  2.0, subarea: "Decatur" },

];
