export type Figure = {
  name: string;
  role: string;
  party: "Democratic" | "Republican" | "Independent";
  level: "local" | "national";
  since: number;
  bio: string;
};

export type City = {
  id: string;
  name: string;
  state: string;
  coordinates: [number, number]; // [lng, lat]
  population: string;
  figures: Figure[];
};

export const CITIES: City[] = [
  {
    id: "nyc",
    name: "New York",
    state: "NY",
    coordinates: [-74.006, 40.7128],
    population: "8.34M",
    figures: [
      { name: "Eric Adams", role: "Mayor", party: "Democratic", level: "local", since: 2022, bio: "Former NYPD captain and Brooklyn Borough President serving as the 110th Mayor of New York City." },
      { name: "Chuck Schumer", role: "U.S. Senator", party: "Democratic", level: "national", since: 1999, bio: "Senate Majority Leader, representing New York since 1999." },
      { name: "Kirsten Gillibrand", role: "U.S. Senator", party: "Democratic", level: "national", since: 2009, bio: "Junior senator from New York, focusing on military reform and family policy." },
      { name: "Alexandria Ocasio-Cortez", role: "U.S. Representative (NY-14)", party: "Democratic", level: "national", since: 2019, bio: "Progressive congresswoman representing parts of the Bronx and Queens." },
    ],
  },
  {
    id: "la",
    name: "Los Angeles",
    state: "CA",
    coordinates: [-118.2437, 34.0522],
    population: "3.82M",
    figures: [
      { name: "Karen Bass", role: "Mayor", party: "Democratic", level: "local", since: 2022, bio: "First woman elected Mayor of Los Angeles, former U.S. Representative." },
      { name: "Alex Padilla", role: "U.S. Senator", party: "Democratic", level: "national", since: 2021, bio: "First Latino senator from California, former Secretary of State of California." },
      { name: "Adam Schiff", role: "U.S. Senator", party: "Democratic", level: "national", since: 2024, bio: "Former House Intelligence Committee chair, elected to Senate in 2024." },
      { name: "Gavin Newsom", role: "Governor of California", party: "Democratic", level: "national", since: 2019, bio: "40th Governor of California, former Mayor of San Francisco." },
    ],
  },
  {
    id: "chi",
    name: "Chicago",
    state: "IL",
    coordinates: [-87.6298, 41.8781],
    population: "2.66M",
    figures: [
      { name: "Brandon Johnson", role: "Mayor", party: "Democratic", level: "local", since: 2023, bio: "Former Cook County Commissioner and CTU organizer, elected as 57th Mayor." },
      { name: "Dick Durbin", role: "U.S. Senator", party: "Democratic", level: "national", since: 1997, bio: "Senate Majority Whip representing Illinois." },
      { name: "Tammy Duckworth", role: "U.S. Senator", party: "Democratic", level: "national", since: 2017, bio: "Iraq War veteran and Purple Heart recipient." },
      { name: "JB Pritzker", role: "Governor of Illinois", party: "Democratic", level: "national", since: 2019, bio: "43rd Governor of Illinois." },
    ],
  },
  {
    id: "hou",
    name: "Houston",
    state: "TX",
    coordinates: [-95.3698, 29.7604],
    population: "2.30M",
    figures: [
      { name: "John Whitmire", role: "Mayor", party: "Democratic", level: "local", since: 2024, bio: "Longest-serving Texas state senator before becoming the 63rd Mayor of Houston." },
      { name: "Ted Cruz", role: "U.S. Senator", party: "Republican", level: "national", since: 2013, bio: "Senior senator from Texas, former presidential candidate." },
      { name: "John Cornyn", role: "U.S. Senator", party: "Republican", level: "national", since: 2002, bio: "Former Senate Majority Whip and Texas Attorney General." },
      { name: "Greg Abbott", role: "Governor of Texas", party: "Republican", level: "national", since: 2015, bio: "48th Governor of Texas." },
    ],
  },
  {
    id: "phx",
    name: "Phoenix",
    state: "AZ",
    coordinates: [-112.074, 33.4484],
    population: "1.62M",
    figures: [
      { name: "Kate Gallego", role: "Mayor", party: "Democratic", level: "local", since: 2019, bio: "Youngest big-city mayor in the U.S. when first elected." },
      { name: "Mark Kelly", role: "U.S. Senator", party: "Democratic", level: "national", since: 2020, bio: "Former NASA astronaut and Navy combat pilot." },
      { name: "Ruben Gallego", role: "U.S. Senator", party: "Democratic", level: "national", since: 2025, bio: "Marine veteran and former U.S. Representative." },
      { name: "Katie Hobbs", role: "Governor of Arizona", party: "Democratic", level: "national", since: 2023, bio: "24th Governor of Arizona." },
    ],
  },
  {
    id: "phl",
    name: "Philadelphia",
    state: "PA",
    coordinates: [-75.1652, 39.9526],
    population: "1.55M",
    figures: [
      { name: "Cherelle Parker", role: "Mayor", party: "Democratic", level: "local", since: 2024, bio: "100th and first woman Mayor of Philadelphia." },
      { name: "John Fetterman", role: "U.S. Senator", party: "Democratic", level: "national", since: 2023, bio: "Former Lieutenant Governor of Pennsylvania." },
      { name: "Dave McCormick", role: "U.S. Senator", party: "Republican", level: "national", since: 2025, bio: "Former hedge fund CEO and Army Ranger." },
      { name: "Josh Shapiro", role: "Governor of Pennsylvania", party: "Democratic", level: "national", since: 2023, bio: "48th Governor of Pennsylvania, former Attorney General." },
    ],
  },
  {
    id: "sat",
    name: "San Antonio",
    state: "TX",
    coordinates: [-98.4936, 29.4241],
    population: "1.47M",
    figures: [
      { name: "Ron Nirenberg", role: "Mayor", party: "Independent", level: "local", since: 2017, bio: "Mayor of San Antonio focused on equity and transit." },
      { name: "Joaquin Castro", role: "U.S. Representative (TX-20)", party: "Democratic", level: "national", since: 2013, bio: "Member of the House Foreign Affairs and Intelligence Committees." },
      { name: "Ted Cruz", role: "U.S. Senator", party: "Republican", level: "national", since: 2013, bio: "Senior senator from Texas." },
    ],
  },
  {
    id: "sd",
    name: "San Diego",
    state: "CA",
    coordinates: [-117.1611, 32.7157],
    population: "1.39M",
    figures: [
      { name: "Todd Gloria", role: "Mayor", party: "Democratic", level: "local", since: 2020, bio: "37th and first Black and openly gay Mayor of San Diego." },
      { name: "Scott Peters", role: "U.S. Representative (CA-50)", party: "Democratic", level: "national", since: 2013, bio: "Represents the San Diego area in Congress." },
    ],
  },
  {
    id: "dal",
    name: "Dallas",
    state: "TX",
    coordinates: [-96.797, 32.7767],
    population: "1.30M",
    figures: [
      { name: "Eric Johnson", role: "Mayor", party: "Republican", level: "local", since: 2019, bio: "Mayor of Dallas; switched party affiliation in 2023." },
      { name: "Colin Allred", role: "Former U.S. Representative (TX-32)", party: "Democratic", level: "national", since: 2019, bio: "Former NFL linebacker and civil rights attorney." },
    ],
  },
  {
    id: "atx",
    name: "Austin",
    state: "TX",
    coordinates: [-97.7431, 30.2672],
    population: "0.97M",
    figures: [
      { name: "Kirk Watson", role: "Mayor", party: "Democratic", level: "local", since: 2023, bio: "Former state senator returning as Mayor of Austin." },
      { name: "Lloyd Doggett", role: "U.S. Representative (TX-37)", party: "Democratic", level: "national", since: 1995, bio: "Senior Texas congressman." },
    ],
  },
  {
    id: "sea",
    name: "Seattle",
    state: "WA",
    coordinates: [-122.3321, 47.6062],
    population: "0.75M",
    figures: [
      { name: "Bruce Harrell", role: "Mayor", party: "Democratic", level: "local", since: 2022, bio: "57th Mayor of Seattle, former City Council President." },
      { name: "Patty Murray", role: "U.S. Senator", party: "Democratic", level: "national", since: 1993, bio: "Senate President pro tempore." },
      { name: "Maria Cantwell", role: "U.S. Senator", party: "Democratic", level: "national", since: 2001, bio: "Chair of the Senate Commerce Committee." },
      { name: "Pramila Jayapal", role: "U.S. Representative (WA-7)", party: "Democratic", level: "national", since: 2017, bio: "Chair of the Congressional Progressive Caucus." },
    ],
  },
  {
    id: "den",
    name: "Denver",
    state: "CO",
    coordinates: [-104.9903, 39.7392],
    population: "0.71M",
    figures: [
      { name: "Mike Johnston", role: "Mayor", party: "Democratic", level: "local", since: 2023, bio: "46th Mayor of Denver, former state senator." },
      { name: "Michael Bennet", role: "U.S. Senator", party: "Democratic", level: "national", since: 2009, bio: "Former Denver Public Schools superintendent." },
      { name: "John Hickenlooper", role: "U.S. Senator", party: "Democratic", level: "national", since: 2021, bio: "Former Governor of Colorado and Mayor of Denver." },
    ],
  },
  {
    id: "bos",
    name: "Boston",
    state: "MA",
    coordinates: [-71.0589, 42.3601],
    population: "0.65M",
    figures: [
      { name: "Michelle Wu", role: "Mayor", party: "Democratic", level: "local", since: 2021, bio: "55th Mayor of Boston; first woman and person of color elected to the office." },
      { name: "Elizabeth Warren", role: "U.S. Senator", party: "Democratic", level: "national", since: 2013, bio: "Senior senator from Massachusetts." },
      { name: "Ed Markey", role: "U.S. Senator", party: "Democratic", level: "national", since: 2013, bio: "Co-sponsor of the Green New Deal." },
      { name: "Maura Healey", role: "Governor of Massachusetts", party: "Democratic", level: "national", since: 2023, bio: "73rd Governor of Massachusetts." },
    ],
  },
  {
    id: "dc",
    name: "Washington",
    state: "DC",
    coordinates: [-77.0369, 38.9072],
    population: "0.68M",
    figures: [
      { name: "Muriel Bowser", role: "Mayor", party: "Democratic", level: "local", since: 2015, bio: "8th Mayor of the District of Columbia." },
      { name: "Eleanor Holmes Norton", role: "U.S. Delegate (DC)", party: "Democratic", level: "national", since: 1991, bio: "Non-voting delegate to the U.S. House." },
    ],
  },
  {
    id: "mia",
    name: "Miami",
    state: "FL",
    coordinates: [-80.1918, 25.7617],
    population: "0.44M",
    figures: [
      { name: "Francis Suarez", role: "Mayor", party: "Republican", level: "local", since: 2017, bio: "Mayor of Miami, former presidential candidate." },
      { name: "Marco Rubio", role: "U.S. Senator", party: "Republican", level: "national", since: 2011, bio: "Senior senator from Florida." },
      { name: "Rick Scott", role: "U.S. Senator", party: "Republican", level: "national", since: 2019, bio: "Former Governor of Florida." },
      { name: "Ron DeSantis", role: "Governor of Florida", party: "Republican", level: "national", since: 2019, bio: "46th Governor of Florida." },
    ],
  },
  {
    id: "atl",
    name: "Atlanta",
    state: "GA",
    coordinates: [-84.388, 33.749],
    population: "0.50M",
    figures: [
      { name: "Andre Dickens", role: "Mayor", party: "Democratic", level: "local", since: 2022, bio: "61st Mayor of Atlanta." },
      { name: "Jon Ossoff", role: "U.S. Senator", party: "Democratic", level: "national", since: 2021, bio: "Youngest sitting U.S. senator at time of election." },
      { name: "Raphael Warnock", role: "U.S. Senator", party: "Democratic", level: "national", since: 2021, bio: "Senior pastor of Ebenezer Baptist Church." },
      { name: "Brian Kemp", role: "Governor of Georgia", party: "Republican", level: "national", since: 2019, bio: "83rd Governor of Georgia." },
    ],
  },
  {
    id: "min",
    name: "Minneapolis",
    state: "MN",
    coordinates: [-93.265, 44.9778],
    population: "0.43M",
    figures: [
      { name: "Jacob Frey", role: "Mayor", party: "Democratic", level: "local", since: 2018, bio: "48th Mayor of Minneapolis." },
      { name: "Amy Klobuchar", role: "U.S. Senator", party: "Democratic", level: "national", since: 2007, bio: "Senior senator from Minnesota." },
      { name: "Tim Walz", role: "Governor of Minnesota", party: "Democratic", level: "national", since: 2019, bio: "41st Governor of Minnesota." },
      { name: "Ilhan Omar", role: "U.S. Representative (MN-5)", party: "Democratic", level: "national", since: 2019, bio: "One of the first two Muslim women elected to Congress." },
    ],
  },
  {
    id: "no",
    name: "New Orleans",
    state: "LA",
    coordinates: [-90.0715, 29.9511],
    population: "0.38M",
    figures: [
      { name: "LaToya Cantrell", role: "Mayor", party: "Democratic", level: "local", since: 2018, bio: "First woman to serve as Mayor of New Orleans." },
      { name: "Bill Cassidy", role: "U.S. Senator", party: "Republican", level: "national", since: 2015, bio: "Senior senator from Louisiana." },
      { name: "John Kennedy", role: "U.S. Senator", party: "Republican", level: "national", since: 2017, bio: "Junior senator from Louisiana." },
    ],
  },
  {
    id: "det",
    name: "Detroit",
    state: "MI",
    coordinates: [-83.0458, 42.3314],
    population: "0.63M",
    figures: [
      { name: "Mike Duggan", role: "Mayor", party: "Democratic", level: "local", since: 2014, bio: "75th Mayor of Detroit." },
      { name: "Debbie Stabenow", role: "U.S. Senator", party: "Democratic", level: "national", since: 2001, bio: "Senior senator from Michigan." },
      { name: "Gretchen Whitmer", role: "Governor of Michigan", party: "Democratic", level: "national", since: 2019, bio: "49th Governor of Michigan." },
    ],
  },
  {
    id: "lv",
    name: "Las Vegas",
    state: "NV",
    coordinates: [-115.1398, 36.1699],
    population: "0.66M",
    figures: [
      { name: "Shelley Berkley", role: "Mayor", party: "Democratic", level: "local", since: 2025, bio: "Former U.S. Representative elected Mayor of Las Vegas." },
      { name: "Catherine Cortez Masto", role: "U.S. Senator", party: "Democratic", level: "national", since: 2017, bio: "First Latina elected to the U.S. Senate." },
      { name: "Jacky Rosen", role: "U.S. Senator", party: "Democratic", level: "national", since: 2019, bio: "Junior senator from Nevada." },
    ],
  },
  {
    id: "sf",
    name: "San Francisco",
    state: "CA",
    coordinates: [-122.4194, 37.7749],
    population: "0.81M",
    figures: [
      { name: "Daniel Lurie", role: "Mayor", party: "Democratic", level: "local", since: 2025, bio: "46th Mayor of San Francisco, founder of Tipping Point Community." },
      { name: "Nancy Pelosi", role: "U.S. Representative (CA-11)", party: "Democratic", level: "national", since: 1987, bio: "Speaker Emerita of the U.S. House of Representatives." },
    ],
  },
  {
    id: "pdx",
    name: "Portland",
    state: "OR",
    coordinates: [-122.6765, 45.5152],
    population: "0.65M",
    figures: [
      { name: "Keith Wilson", role: "Mayor", party: "Independent", level: "local", since: 2025, bio: "Trucking executive elected Mayor of Portland in 2024." },
      { name: "Ron Wyden", role: "U.S. Senator", party: "Democratic", level: "national", since: 1996, bio: "Chair of the Senate Finance Committee." },
      { name: "Jeff Merkley", role: "U.S. Senator", party: "Democratic", level: "national", since: 2009, bio: "Junior senator from Oregon." },
    ],
  },
];

export const PARTY_COLOR: Record<Figure["party"], string> = {
  Democratic: "#3b6fa0",
  Republican: "#c2453a",
  Independent: "#7a7a7a",
};
