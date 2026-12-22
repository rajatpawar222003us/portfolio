// Content for the Toledo Atlas section: one entry per app, each a walkthrough of steps.
// Image keys are paths under src/assets/apps without the extension, e.g. "explorer/presets".
// Figures are copied from each app as run on November 23, 2026.

export type Step = {
  title: string;
  body: string[];
  img?: string;
  img2?: string; // optional second image shown beside the first
  alt?: string;
  caption?: string;
  narrow?: boolean; // image is small, so cap its width
  stack?: boolean; // put img2 under img instead of beside it
  uses?: string[]; // what someone could use the feature for
  usesLabel?: string; // heading over the uses list, if not the walkthrough's default
  alt2?: string; // alt text for img2
  bullets?: string[];
};
export type Chapter = { title: string; intro?: string; steps: Step[] };
export type AtlasApp = {
  slug: string;
  name: string;
  emblem: string;
  accent: string;
  question: string;
  lede: string;
  stats: { value: string; label: string }[];
  chapters: Chapter[];
  built: string[];
  honest: string[];
};

export const atlasIntro = {
  title: "Toledo Atlas",
  lede: "Seven apps about living in Toledo, each answering its own question about housing, transit, heat, evictions, lead, sidewalks or traffic safety, and a front door that holds the few findings that only appear when you read them together.",
};

export const apps: AtlasApp[] = [
  {
    slug: "explorer",
    name: "Toledo Explorer",
    emblem: "explorer",
    accent: "#1f7a7a",
    question: "Where in Lucas County fits the way you live?",
    lede: "The main guide to living in Toledo. Tell it what matters to you and it ranks the neighborhoods that fit. Then you can open any neighborhood, filter its properties, and open any home to see its estimated value, what renting might cost and what's nearby.",
    stats: [
      { value: "205,325", label: "property records to look up" },
      { value: "167", label: "census tracts scored" },
      { value: "11", label: "factors you can weight" },
    ],
    chapters: [
      {
        title: "Find a neighborhood",
        intro: "The first screen asks who's moving and what matters, then ranks every tract in the county for that person.",
        steps: [
          {
            title: "Start with a quick setup or a preset",
            body: [
              "Not everyone knows how to weight eleven factors, so a short quick setup asks plain questions, like renting or buying, and sets everything up from the answers.",
              "Or pick the closest preset: Balanced, Family with Kids, Young Professional, Retiree, Budget-Focused, Schools First or College Student. Each card shows what it puts first.",
            ],
            img: "explorer/quicksetup",
            img2: "explorer/presets",
            alt: "The quick setup asking whether you're looking to rent or buy, beside the grid of preset cards",
            caption: "Quick setup (left) and the seven presets (right).",
          },
          {
            title: "Fine-tune anything in Custom settings",
            body: [
              "Every factor has a slider from 0 (ignore it) to 10 (top priority): schools, traffic safety, violent crime, transit access, recreation, shopping and groceries, healthcare, libraries, childcare, affordability, and colleges and universities.",
              "Most factors also take specific types, so \"recreation\" can mean parks and zoos for one person and a cinema or gym for another. Choosing colleges brings up a campus question, so a student is scored on distance to their own campus.",
            ],
            img: "explorer/custom",
            alt: "Custom settings: a slider for each factor with chips for specific place types",
          },
          {
            title: "Say how you'll live there",
            body: [
              "Two answers change what \"convenient\" and \"affordable\" mean. Without a car, distances are scored for walking and the bus instead of driving. Buying uses a home price range, and renting uses a monthly rent range, a rent basis, bedrooms, household size and income.",
            ],
            img: "explorer/life",
            alt: "Getting around, buying or renting, and the home price range slider",
          },
          {
            title: "Get ranked neighborhoods, on a list and a map",
            body: [
              "Find my neighborhood scores every tract against your weights and returns the best matches, each with a match score out of 100. The map beside the list shades the county from lower to higher match, and clicking a tract jumps to its card.",
            ],
            img: "explorer/results",
            alt: "Ranked tract cards beside a map of matching tracts",
          },
          {
            title: "Every card shows why it ranked",
            body: [
              "A card leads with the tract's median sale price and what renters there typically pay. Below that, a bar for each factor you weighted shows where the tract stands within Lucas County, where a full bar is the best in the county.",
              "Facts that matter for a move come along: the school rating, the share of renters who are cost-burdened, and the share of homes in a FEMA flood zone.",
            ],
            img: "explorer/rankcard",
            narrow: true,
            alt: "A tract card with a match score of 88, factor bars and fact chips",
          },
        ],
      },
      {
        title: "Explore a neighborhood",
        intro: "Explore Tract opens that neighborhood's own map, with every property the county has on record.",
        steps: [
          {
            title: "All of the tract's properties pop up",
            body: [
              "Each marker is a property, colored by kind: registered rentals, other homes, commercial buildings, shops and places, and schools and colleges. Tiles beside the map count properties, registered rentals and homes with a recorded sale.",
              "A Plugins panel can switch on layers from the other Toledo apps, such as bus stop records, eviction rates or heat, right on this map.",
            ],
            img: "explorer/tract",
            alt: "Tract 8204's property map with colored markers, count tiles and the plugins panel",
          },
          {
            title: "Filter by property type",
            body: [
              "Chips above the map filter by kind: House, Apartment building, Residential building, Commercial building, or Vacant or no building data. Two switches show registered rentals only or draw FEMA flood zones. The counts update with the filter.",
            ],
            img: "explorer/filtered",
            alt: "The same map filtered to houses only, with counts updated",
            caption: "Filtered to houses: 897 properties became 865.",
          },
          {
            title: "Or browse every parcel, even unmapped ones",
            body: [
              "Below the map, a list holds every parcel the county assessor has on record in the tract, filtered the same way, with its last sale price. Sort it by street or price, or type part of an address. Some parcels have no map location, so the list is the only way to reach those.",
            ],
            img: "explorer/records",
            alt: "A list of addresses with property type, bedrooms and last sale price",
          },
        ],
      },
      {
        title: "Open a property",
        intro: "Clicking a property opens its card. A property with a recorded sale gets the full profile.",
        steps: [
          {
            title: "Estimated value and rent",
            body: [
              "The card opens with an estimated value today and a likely sale range. The model behind it was tested on 2025 to 2026 sales it hadn't seen, and about 8 in 10 ordinary sales landed inside the range it gave.",
              "It says what moved the estimate most, such as recent sales nearby, zoning and street, or neighborhood figures, and compares the recorded sale with what the model expected for that date. Estimated rent comes from the value, using the tract's rent-to-price ratio.",
            ],
            img: "explorer/estimate",
            alt: "Estimated value card with a likely sale range and what moved the estimate, beside an estimated rent card",
            caption: "An automated estimate from public records, not an appraisal. It can't see inside the house.",
          },
          {
            title: "The house, from the assessor's record",
            body: [
              "Build quality, condition, bedrooms, bathrooms, living area, year built, stories and air conditioning appear as tiles, with heating, garage, basement and exterior below. Links go to the parcel on the Auditor's site and to rental listing searches.",
            ],
            img: "explorer/details",
            alt: "Tiles for build quality, condition, bedrooms, bathrooms, living area, year built, stories and air conditioning",
          },
          {
            title: "What renting might cost here",
            body: [
              "Three rent figures sit side by side: HUD's fair market rent for the size, the tract's typical rent, and the estimate from this property. Each measures something different, and the page says so. It also shows how many renters nearby are cost-burdened, and the income a household needs to afford HUD's rent here against HUD's income limits for its size.",
            ],
            img: "explorer/renting",
            alt: "HUD fair market rent, typical tract rent and property estimate, with a cost burden bar and an affordability note",
          },
        ],
      },
      {
        title: "What's around it",
        intro: "Under every property sits a row of tabs about its surroundings. Safety lives in its own tab and in Toledo Traffic Safety, so it's skipped here.",
        steps: [
          {
            title: "Nearby amenities",
            body: [
              "Groceries, food and drink, healthcare, parks, childcare, libraries, shops, and schools and colleges, each with the distance to its nearest place. Every group lists up to six of each type, nearest first.",
            ],
            img: "explorer/tab_amenities",
            alt: "Nearby amenities tab with category pills and lists of the nearest convenience stores, department stores and supermarkets",
          },
          {
            title: "Pick a place, get the best route",
            body: [
              "Clicking any place in the list opens a route panel above it: the fastest drivable route from the home, drawn on a map, with the miles by road and the last stretch from the road to the door.",
              "The road part is solid and the walk to the door is dotted, following a real footpath where one is mapped. Here, Kroger is 1.13 miles away in a straight line but 1.5 miles by road, with 150 feet on foot at the end.",
              "The same route panel works in the Schools and Transit tabs, so you can check the drive to a school or the walk to a bus stop the same way.",
            ],
            uses: [
              "See the real distance to the store you'd use every week, not the straight-line one",
              "Check the drive to a child's school before choosing between two houses",
              "Compare two homes by how far each is from the same places",
            ],
            img: "explorer/route",
            alt: "A best driving route panel to Kroger, 1.5 miles by road and 150 feet to the door, above the amenity lists with Kroger highlighted",
            caption: "Routes run on a precomputed OpenStreetMap street graph, so each takes about a tenth of a second.",
          },
          {
            title: "Fire and police stations",
            body: [
              "Two tabs list the nearest six fire stations and police stations. Picking one draws the driving route from the station to the property, the way a response would travel, with a Reverse button for the other direction.",
              "Beside the map, the station's card gives the department, station number, address, main and non-emergency lines, website, the area it serves and the services it lists, with each source and the date it was read.",
              "The tab says plainly that the nearest station isn't always the one that responds, because dispatchers send units by district and availability. The card starts with \"In an emergency, call 911\".",
            ],
            uses: [
              "Find the non-emergency number for the area before you move in",
              "See which department covers an address that sits near a city or township line",
            ],
            img: "explorer/fire",
            alt: "Nearest fire stations list, a driving route from Sylvania Fire-EMS Firehouse 61 to the property, and the station's card",
          },
          {
            title: "Schools and universities",
            body: ["The nearest schools, colleges and universities, with distances."],
            img: "explorer/tab_schools",
            alt: "A list of the nearest schools and universities with distances",
          },
          {
            title: "Transit",
            body: [
              "Bus routes near the home, drawn on the map with a filter by route, and the nearest stops with how many buses stop there on a weekday, from TARTA's published schedule.",
            ],
            img: "explorer/tab_transit",
            alt: "Bus routes near the home drawn on a map, above the nearest stops with weekday bus counts",
          },
          {
            title: "Everything on one map",
            body: ["The closest places of any type, or one chosen type, numbered on a map around the home, with bus stops as an optional layer."],
            img: "explorer/tab_map",
            alt: "A map with numbered nearby places around the home and bus stop markers",
          },
        ],
      },
      {
        title: "Bring in the other apps",
        intro: "The last tab, Interactive Map, puts the other six Toledo apps on a map of the property as plugins. Each one has a switch, works the way it does in its own app, and starts from the house you opened. The examples below use a house in the Old West End, because Heat and Lead cover the city of Toledo only.",
        steps: [
          {
            title: "Plan a trip from the house with Toledo Transit",
            body: [
              "The tab opens with a trip planner. The start is the property, or a point you click on the map, or an address you type. The destination is any place from Explorer's own lists (groceries, healthcare, schools, fire and police stations), a point on the map, or an address.",
              "With Toledo Transit switched on, the trip is planned right under the map: bus, walk, bike and car side by side, then the ways to go by bus, since none is best on every count. One has the fewest buses, one the least walking, one the latest start. Pick one to see its steps, down to the stop to board at and when to get off.",
              "The trip is held only while the page is open. Nothing about where someone is going is saved or put in a link.",
            ],
            uses: [
              "See if a household without a car could reach the hospital, a job or a grocery store from this house",
              "Compare the bus with walking or biking for a short trip",
              "Check a commute for the time you'd actually leave, by weekday, Saturday, Sunday or a date",
            ],
            img: "explorer/pm_trip_plan",
            img2: "explorer/pm_trip_out",
            stack: true,
            alt: "Plan a trip panel with Mercy Saint Vincent Medical Center chosen from the healthcare list, above the trip answer comparing bus, walk, bike and car with bus options and steps",
            caption: "From the house to Mercy Saint Vincent Medical Center: 24 minutes by bus with one bus, 31 on foot, 13 by bike.",
          },
          {
            title: "How far the bus reaches, and which buses are near",
            body: [
              "Transit's own map comes along too: home areas shaded by how many jobs the bus adds within 30, 45 or 60 minutes, for any of nine time windows, from a 4:30 AM start to Sunday evening. The house's area shows the typical, best and worst departure, and what walking alone or a car would reach.",
              "Below that, Buses from this point lists every route within a mile with its nearest stop. Picking one draws its whole path on the map and marks the stop to board at.",
            ],
            uses: [
              "Judge whether a house works for someone who relies on the bus for work",
              "See which routes run past the house and where to catch them",
            ],
            img: "explorer/pm_transit_map",
            img2: "explorer/pm_bus_route",
            stack: true,
            alt: "Map shaded by jobs the bus adds around the house, above the same map with Route 22's path drawn and its boarding stop marked",
            caption: "Top: jobs the bus adds in 60 minutes. Bottom: Route 22 to Franklin Park Mall picked from the list of nearby buses.",
          },
          {
            title: "Toledo Heat: how hot it gets, and where to cool off",
            body: [
              "Heat shades the city's home areas by summer surface heat and the share of houses with no central air on record, with layers for tree canopy, older residents and the walk to a cooling place.",
              "The house's area gets a card: here it runs 11.2 F above the county's typical surface, has 19% tree canopy, and 75% of its 52 houses have no central air on record. The National Weather Service advisory for Lucas County is checked live. Under the map, the cooling places open at the day and hour you pick are listed nearest first, by walking time.",
            ],
            uses: [
              "Know whether a house without central air sits in one of the hottest parts of the city",
              "Find the nearest library or community center open on a hot afternoon",
            ],
            img: "explorer/pm_heat_map",
            img2: "explorer/pm_heat_card",
            stack: true,
            alt: "Heat layer around the house with hot hexagons in red, above the Heat card showing +11.2 F, 19% tree canopy and 75% of houses with no central air",
          },
          {
            title: "Toledo Lead: the rental certificates and water lines",
            body: [
              "Lead colors Toledo's census tracts by the share of older rentals with a current lead-safe certificate, or by the city's water service line record, or by the deadline each tract had to meet.",
              "The tract card gives the share with a likely range, how many certificates are new and how many run out by the end of 2028, and how the service lines on the city's and owner's sides break down. An address lookup is built into the plugin.",
            ],
            uses: [
              "See whether older rentals in the area tend to have a lead-safe certificate before renting there",
              "Check what the city lists for the water line to a house",
            ],
            img: "explorer/pm_lead_map",
            img2: "explorer/pm_lead_card",
            stack: true,
            alt: "Lead tract layer around the house, above the card for Tract 21: 26% of 105 older rentals have a current certificate",
          },
          {
            title: "Toledo Evictions: the filing rate for the tract",
            body: [
              "Evictions doesn't add a layer. It adds a card for the house's tract: filings a year per 100 renter households, which quarter of the city's tracts that falls in, and each year's rate from 2020 to 2025.",
              "The card keeps the app's own care: 2020 and 2021 are hatched and left out of the rate because of the federal moratorium, the dashed line is the 2018 to 2019 baseline, and a note says how much a year's rate could move by chance.",
            ],
            uses: [
              "Understand how often renters in the area face an eviction filing",
              "Tell a steady pattern from a one-year spike",
            ],
            img: "explorer/pm_ev_card",
            alt: "Evictions card for census tract 21 around the Old West End: 11.1 filings a year per 100 renter households, third quarter, with a bar for each year",
          },
          {
            title: "Toledo Traffic Safety: the crash places nearby",
            body: [
              "Traffic Safety draws every intersection and tenth-mile piece of road with a reported crash from 2021 to 2025, sized by count, with views for places that keep coming back, all crashes, or crashes with someone on foot or a bike.",
              "Search a street or pick a dot and its five years open: crashes each year colored by county rank, how many hurt someone, the most common kinds of crash and the time of day. Monroe Street and North Detroit Avenue, a few blocks from this house, had 77 crashes, 22 of them with someone hurt, and kept coming back in all five years.",
            ],
            uses: [
              "Find the intersections to be careful at on a daily walk or drive",
              "See if a child's route to school crosses a place that keeps coming back",
            ],
            img: "explorer/pm_traffic_card",
            narrow: true,
            alt: "Traffic Safety card for Monroe Street and North Detroit Avenue: 77 crashes, 22 with someone hurt, crashes by year, kind and time of day",
          },
          {
            title: "Toledo Bus Stops: what's on record at each stop",
            body: [
              "Bus Stops draws every TARTA stop in the city with the sidewalks, ramps and street points around it. Picking a stop sketches its record: the nearest sidewalk on its side of the street, the nearest ramp, and the share of nearby street with a mapped sidewalk, each checked against a limit you set.",
              "Under the map, the nearest stops to the house are listed with the same three checks, followed by the stops the city's record flags.",
            ],
            uses: [
              "Check whether the stop you'd use has a sidewalk and a ramp, for a stroller, a wheelchair or a walker",
              "Choose between two stops when one is a little farther but better connected",
            ],
            img: "explorer/pm_stops_map",
            img2: "explorer/pm_stops_card",
            stack: true,
            alt: "Bus stops and mapped sidewalks around the house with Monroe and Robinwood NE selected, above the stop's record: sidewalk 9 feet, ramp 3 feet, 96% of street",
          },
          {
            title: "Two apps at once: a cooling place becomes a bus trip",
            body: [
              "Plugins talk to each other through one shared place, one destination and one ring. Under How the apps work together, ready-made pairs switch on two apps at once.",
              "With Heat and Transit on, every cooling place has Plan a bus trip here. Clicking it makes that library the trip's destination, and Transit plans the trip from the house, noting the destination was picked in Toledo Heat.",
              "Several plugins can be on at once, but one or two at a time keeps the map readable.",
            ],
            uses: [
              "Plan how an older neighbor without a car would get to a cooling center during a heat advisory",
            ],
            img: "explorer/pm_cooling",
            img2: "explorer/pm_cooling_trip",
            stack: true,
            alt: "Cooling places listed nearest first with Plan a bus trip here buttons, above a Transit trip from the house to Mott Library",
            caption: "Mott Library, 24 minutes' walk, picked in Heat and planned in Transit: 36 minutes by bus, 22 on foot.",
          },
          {
            title: "Two apps at once: crash places and the stops around them",
            body: [
              "Crash place to nearby stops turns on Traffic Safety and Bus Stops together. Selecting a crash place draws a 300-foot ring around it, and Bus Stops lists the stops inside the ring and the nearest ones beyond it, each with its sidewalk and ramp record.",
              "The strip at the bottom shows what's shared right now: the selected place, the destination and the ring, and which app set each one.",
            ],
            uses: [
              "See which bus riders wait near a dangerous intersection",
              "Spot a stop near a crash place that also has no sidewalk on record",
            ],
            img: "explorer/pm_crash_map",
            img2: "explorer/pm_crash_stops",
            stack: true,
            alt: "A 300-foot ring around Monroe Street and North Detroit Avenue with bus stops, above the list of the nearest stops with sidewalk and ramp checks",
          },
          {
            title: "One shared place, in plain sight",
            body: [
              "Every plugin reads and sets the same few things, and this strip shows them all, so it's always clear why a plugin is showing what it shows. Start fresh clears everything the app saved on this computer.",
            ],
            img: "explorer/pm_together",
            alt: "How the apps work together strip: selected place, destination and ring, with buttons to turn on ready-made pairs",
          },
        ],
      },
    ],
    built: [
      "Ten public sources, including county property records, OpenStreetMap, the Census, school ratings, crime, TARTA and FEMA, joined onto 167 census tracts in a bronze, silver and gold data lake.",
      "A user-weighted scoring engine: each factor is placed within the county, weighted by the person's sliders, and broken into specific place types on demand.",
      "Started as a Streamlit app and rebuilt in React and FastAPI, with hash routes so the back button works and any screen can be bookmarked.",
      "Routing runs on a precomputed OpenStreetMap street graph instead of a live API. Two fixes to how osmnx searches the graph took a route from about 2.4 seconds to 0.1, with identical answers.",
      "The value model is a LightGBM model checked with spatial cross-validation, so it's tested on places it hasn't seen. A random split overstated its accuracy badly.",
      "Ingestion retries with backoff and resumes where it stopped, because free public APIs fail.",
      "A plugin contract lets each app's map, panels and lookups run inside another app: a pinned source copy built into the host as its own lazy chunk, so React and Leaflet stay single copies and a host keeps working if another app is offline.",
      "Plugins share only a selected place, a destination and a ring, and never combine each other's figures. A shared canvas-event layer routes each click to the topmost feature under the pointer, so a house pin stays clickable under a plugin's layer.",
    ],
    honest: [
      "The value is labeled an automated estimate, not an appraisal, with its tested range shown.",
      "Rent figures of different kinds aren't blended. Each is labeled with what it measures.",
      "Owner names are on the Auditor's site, not here, and the page says the owner of record isn't necessarily the landlord.",
    ],
  },
  {
    slug: "transit",
    name: "Toledo Transit",
    emblem: "transit",
    accent: "#2456d6",
    question: "How far can the bus take you?",
    lede: "How many jobs a person can reach by bus within an hour from any home in Lucas County, how that changes by time of day and day of week, and whether a late shift can still get home.",
    stats: [
      { value: "2,668", label: "jobs the bus adds for a typical home, weekday morning" },
      { value: "76%", label: "of homes gain nothing from the bus, 8 to 10 PM" },
      { value: "20 trips", label: "checked by hand against TARTA's planner" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "The finding, up front",
            body: [
              "Within an hour, the bus adds about 24,000 jobs on average for homes within a quarter mile of a stop, but nothing for the 32% of homes more than 0.6 miles from one. From 8 to 10 PM, 76% of homes gain nothing from it.",
              "\"The week as a bus line\" draws each time window as a stop, sized by the jobs the bus adds. Weekday stops are largest until 8 PM, and the last departure is 11:21 PM.",
            ],
            img: "transit/overview",
            alt: "Headline finding with stat cards, above the week drawn as a bus line with stops sized by jobs",
          },
          {
            title: "Pick any point on the map",
            body: [
              "The map shades home areas by jobs the bus adds. Selecting a point shows its numbers next to the county's, plus the buses that leave from there and the jobs reachable on them.",
            ],
            img: "transit/map",
            alt: "Map of jobs added by the bus with a selected point's figures in a side panel",
          },
          {
            title: "Compare one trip four ways",
            body: [
              "Enter a home and a workplace to compare the bus, walking, a bike and a car, with a step-by-step bus itinerary, the cost of just missing a bus, and the trip home after a shift.",
              "The page shows the result of its own check: on 20 trips looked up by hand in TARTA's planner, the bus time was within 5 minutes on 15.",
            ],
            img: "transit/compare",
            alt: "A trip compared by bus, walk, bike and car with a timed itinerary and the ride home",
            narrow: true,
          },
          {
            title: "Can a late shift get home?",
            body: [
              "Finish at 5 PM and 27% of homes have a bus home within two hours. Finish at 10 PM and it's 9.1%. At 11 PM, 0.0%. That's for the 40 largest job areas, counting any wait.",
            ],
            img: "transit/late",
            alt: "Circles for 5 PM, 9 PM, 10 PM, 11 PM and midnight showing the share of homes with a bus home",
          },
        ],
      },
    ],
    built: [
      "One starting point per residential H3 cell, and bus, walking and driving times to every job block from TARTA's published schedule. The full run takes about an hour and resumes if stopped.",
      "Jobs by block with arrival times by industry from Census microdata, so the time-of-day windows reflect when jobs start.",
      "The 0.6-mile walking limit was tested against a first run and against 10 trips chosen to stress it.",
      "Nothing contacts TARTA's planner, because its terms ban scraping. Checks use answers entered by hand.",
    ],
    honest: [
      "The headline \"jobs the bus adds\" counts only jobs beyond what you could already walk to.",
      "Car times have no traffic data, and the page says they're likely a little high.",
      "Shift times are examples, not any employer's real shifts.",
    ],
  },
  {
    slug: "evictions",
    name: "Toledo Evictions",
    emblem: "evictions",
    accent: "#6b4a8a",
    question: "Where do eviction filings concentrate in Toledo?",
    lede: "Eviction filings by census tract, January 2020 through July 2026. It's a fixed, dated study, kept dignified on purpose: buildings, landlords and people are never shown.",
    stats: [
      { value: "10.4", label: "filings a year per 100 renter households, 2022 to 2025" },
      { value: "1.4–39.8", label: "range across tracts" },
      { value: "36,318", label: "filings in the study" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "The finding: the same places, year after year",
            body: [
              "From 2022 to 2025 there were about 10.4 eviction filings a year for every 100 renter households in Toledo. By tract that ranges from 1.4 to 39.8, and the pattern repeats from year to year.",
              "A calendar strip gives every month a cell, with the federal moratorium marked. Filings fell to 84 in April 2020, about 17% of a usual April, and were back to the pre-pandemic level by 2022.",
            ],
            img: "evictions/finding",
            alt: "Headline figures above a month-by-month calendar of filings from 2020 to 2026 with the moratorium marked",
          },
          {
            title: "Explore the tracts",
            body: [
              "Tracts are shaded in broad bands, because the exact order shifts from year to year. Selecting one shows its rate, its band, each year's rate from 2020 to 2025 beside Eviction Lab's 2018 to 2019 average, and how far a year's rate would move from chance alone.",
            ],
            img: "evictions/map",
            alt: "Tract map in four bands with a selected tract's yearly rates",
          },
        ],
      },
    ],
    built: [
      "Eviction Lab's method: residential cases only, duplicates removed, and commercial cases screened out by looking for business names among defendants.",
      "Tracts are mapped only where most parcels are in Toledo and there are at least 100 renter households. Elsewhere a low count could just mean cases go to another court.",
      "The time-of-year chart is shown only because the pattern passed a test and matched data the test didn't use.",
    ],
    honest: [
      "A filing starts a court case. It isn't a completed eviction, and one household can be filed against more than once.",
      "The racial majority comparison describes tracts, not households, and the page says what it can't show.",
      "From August 2026 the source has no tract for any filing, so those months count citywide only.",
    ],
  },
  {
    slug: "bus-stops",
    name: "Toledo Bus Stops",
    emblem: "bus-stops",
    accent: "#2f8f4e",
    question: "What do the city's records show around bus stops?",
    lede: "Whether the city's records show a sidewalk and a ramp near each TARTA bus stop in Toledo. It reports what's on record, and nothing has been checked in person.",
    stats: [
      { value: "1,385", label: "TARTA stops inside the city" },
      { value: "101", label: "with no mapped sidewalk within 100 ft on their side" },
      { value: "1,036", label: "flagged by none of the three checks" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "Three questions asked at every stop",
            body: [
              "Is a mapped sidewalk within 100 feet, on the stop's side of the street? Is a ramp on record within 200 feet? How much of the street within a quarter mile has a mapped sidewalk?",
              "A drawn intersection shows the typical stop: a sidewalk 4 feet away, a ramp 79 feet away and 93% of nearby street mapped.",
            ],
            img: "bus-stops/findings",
            alt: "Headline counts for each check above a drawn intersection showing the typical stop",
          },
          {
            title: "Look up any stop",
            body: ["Search by name or street and the map flies there, with that stop's own results drawn out on the same diagram."],
            img: "bus-stops/map",
            alt: "Stop map with a selected stop and its own diagram of distances",
          },
          {
            title: "Where the gaps cluster",
            body: ["86 of the 101 stops with no mapped sidewalk on their side are on 22 streets. Laskey has 11 and Airport has 7. One sign per stop, farthest first."],
            img: "bus-stops/streets",
            alt: "Rows of stop signs for each street, with Laskey's eleven stops listed by distance",
          },
          {
            title: "Every working limit was tested",
            body: [
              "Each limit is a working choice, so each one is a bar you can press to see how many stops another limit would flag. The sidewalk count barely moves, from 104 stops at 75 feet to 95 at 150 feet. The ramp count moves at every distance, from 496 to 108, so the page calls it a rough signal.",
            ],
            img: "bus-stops/limits",
            alt: "Bar charts showing how each count changes with the distance limit",
          },
        ],
      },
    ],
    built: [
      "Only sidewalk the stop reaches without crossing a street's centerline counts. Before November 10 a plain straight line was used, and it counted sidewalks across the street.",
      "That change followed three checks: the city draws each side of a street as its own strip, 99.7% of stops sit on the side their name gives, and a hand-checked sample against Ohio's aerial photos.",
      "The app refreshes daily from the city's map layers and TARTA's schedule file, while the written findings stay fixed to a dated copy.",
    ],
    honest: [
      "No stop is ever called inaccessible. A missing record may be a real gap or a gap in the records.",
      "A record doesn't show width, slope, condition or snow clearing.",
    ],
  },
  {
    slug: "heat",
    name: "Toledo Heat",
    emblem: "heat",
    accent: "#d0592a",
    question: "Where does summer run hot, and how far is it to cool down?",
    lede: "Where Lucas County runs hot in summer, where houses have no central air conditioning, and how far it is to walk to a cooling place on a given day and hour.",
    stats: [
      { value: "21,790", label: "homes in areas both hot and lacking central AC" },
      { value: "+10.4°F", label: "their typical surface heat" },
      { value: "84% → 1%", label: "within a 30-min walk, Wed 2 PM vs. Fri 6 PM" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "The finding",
            body: [
              "21,790 homes are in areas that run hot and where many houses lack central air conditioning. 84% of them can walk to an indoor place open to all ages within 30 minutes at 2 PM on a Wednesday. At 6 PM it depends on the day, from 72% on Monday to 1% on Friday.",
              "Rings show that share for each day and hour, because cooling places keep office hours and heat doesn't.",
            ],
            img: "heat/findings",
            alt: "Headline figures and a map of where heat and missing central AC meet",
          },
          {
            title: "Explore the map, layer by layer",
            body: [
              "Surface heat, tree canopy, central AC, older residents and the walk to cooling each stand alone, with no combined score. Choose who can use a place, a day and an hour, and the nearest open place is found for every home area in the browser, instantly, from a precomputed walking matrix.",
            ],
            img: "heat/map",
            alt: "Heat map with layer buttons and a selected home area's figures",
          },
          {
            title: "Cooling places, checked by hand",
            body: [
              "Every place with its listed hours and who can use it, checked against the county map, library hours, city notices and the Area Office on Aging. When the National Weather Service has a heat advisory in effect, advisory hours are used instead.",
            ],
            img: "heat/places",
            alt: "Cards for each cooling place with hours, who can use it and how it was checked",
          },
        ],
      },
    ],
    built: [
      "26 clear summer satellite scenes from 2021 to 2025, county house records and H3 home areas about 1,300 feet across.",
      "The cooling place list is live: the app reads the county's layer daily, checks it (record counts, coverage, points inside the county, hand-checked records still present) and rebuilds walking times only if it passes. Otherwise it keeps the last good read, with its date.",
      "Address lookup goes through the Census geocoder only in request bodies, never in a URL. It isn't logged or stored, and the page says so before anything is sent.",
    ],
    honest: [
      "There's no combined score, because the feasibility check found its top areas changed with small choices about what went in.",
      "Surface heat isn't air temperature and says nothing about nights. Window AC units aren't counted.",
    ],
  },
  {
    slug: "lead",
    name: "Toledo Lead",
    emblem: "lead",
    accent: "#2a7a5f",
    question: "Which older rentals have a lead-safe certificate on the city's record?",
    lede: "Toledo asks owners of rentals with 1 to 4 units built before 1978 to get a lead-safe certificate, tract by tract against deadlines. This app tracks coverage against each deadline, read from the city's public record every day.",
    stats: [
      { value: "14,824", label: "older rentals the rule covers" },
      { value: "61% vs 7%", label: "with a certificate, first tracts due vs. those still ahead" },
      { value: "Daily", label: "checked reads of the city's record" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "Each deadline is a step down",
            body: [
              "In the 17 tracts due by June 30, 2025, 61% of these rentals have a current certificate on the city's record. Across tracts still ahead of their deadline, 7% do.",
              "Each deadline group is a step, with a line for the range its share could reasonably be in. The water service line record sits beside it: 58% of matched homes have a line listed as lead, galvanized or likely lead.",
            ],
            img: "lead/findings",
            alt: "Headline figures above steps for each deadline group from June 2025 to December 2028",
          },
          {
            title: "Tract by tract, in bands",
            body: ["Shares are shown in broad bands, because exact ranks move with small numbers. Tracts with fewer than 30 rentals get no band. A tract's panel shows its deadline, days left, likely range and service line mix."],
            img: "lead/map",
            alt: "Tract map in coverage bands with a selected tract's panel",
          },
          {
            title: "Watching the record change",
            body: [
              "Every good daily read is kept, so the app can show certificates gained or lost toward each deadline and changes to the service line listings. It projects nothing, and only counts weeks the reads fully cover.",
            ],
            img: "lead/changing",
            alt: "Cards for each deadline with certificates gained in the reads so far",
          },
          {
            title: "Look up one address",
            body: [
              "Type a Toledo street address and the app reads the public record for that one parcel: what kind of building it is and when it was built, whether it's on the rental registry and so in the group the lead-safe rule covers, the tract's deadline, whether a current certificate is on the city's record and until when, and the city's listing for the water line on both sides.",
              "The address is matched against the county's parcel list on the app's own server, and it isn't sent anywhere else, logged or kept. The page points to the city's own map and line viewer for the official answer.",
            ],
            uses: [
              "Check a rental you're about to sign for before moving in with young children",
              "See whether the city lists the line to a house as lead, copper or unknown",
            ],
            img: "lead/lookup",
            narrow: true,
            alt: "Lookup for 112 Islington St: a registered one-family rental built in 1900 with a current certificate to February 2030, and a city-side line listed as unknown, likely lead",
          },
        ],
      },
    ],
    built: [
      "Certificates, tract deadlines and service lines are read from the City of Toledo's public ArcGIS layers once the last good read is a day old. Each read is checked, and a failed one leaves the last good read showing.",
      "Certificates are followed by case number, because the layer renumbers its records between reads.",
      "Address lookup matches on the server against the extract, with no outside geocoder, and travels only in a POST body.",
    ],
    honest: [
      "A rental with no certificate on record may be exempt, newly applied, no longer rented or unmatched. Nothing here says anyone is breaking the rule.",
      "\"Likely lead\" is the city's category, not a test result. The app points to the city's own map for the official answer.",
    ],
  },
  {
    slug: "traffic-safety",
    name: "Toledo Traffic Safety",
    emblem: "traffic-safety",
    accent: "#b7811a",
    question: "Where do reported crashes keep happening year after year?",
    lede: "Reported crashes across Lucas County: the places that stay among the county's busiest for crashes year after year, main roads compared with roads like them, and where people on foot and on bikes are hurt.",
    stats: [
      { value: "60,775", label: "reported crashes, 2021 to 2025" },
      { value: "26", label: "places in the county's top 100 every year" },
      { value: "23% vs 2%", label: "of crashes on foot vs. others left someone killed or seriously hurt" },
    ],
    chapters: [
      {
        title: "Walk through it",
        steps: [
          {
            title: "The same places, year after year",
            body: [
              "26 places in Lucas County were among the 100 with the most reported crashes in every one of the last 5 years, and 58 in at least 4. Each row is a place, and each cell is a year, colored by its rank in the county that year.",
            ],
            img: "traffic-safety/findings",
            alt: "Headline figures above rows of places with a colored cell for each year",
          },
          {
            title: "Explore any place",
            body: [
              "Every intersection and tenth of a mile with a reported crash, sized by count and colored by years in the top 100. A place's card shows its five years, injury counts and the most common kinds of crash. You can search by street or address, matched against the county's own address points with no outside geocoder.",
            ],
            img: "traffic-safety/map",
            alt: "Map of crash places with a selected intersection's five-year strip",
          },
          {
            title: "Main roads, against roads like them",
            body: [
              "A busy road has more crashes because more people drive it. Each counted road is compared with what a negative binomial model expects for its kind, traffic and length, after empirical Bayes smoothing. Suder Avenue has 13 times the crashes expected.",
            ],
            img: "traffic-safety/roads",
            alt: "Map of roads colored against roads like them, with a list of the roads furthest above",
          },
          {
            title: "On foot and on a bike",
            body: [
              "Of 643 reported crashes with someone on foot, 23% left someone killed or seriously hurt, against 2% of other crashes. They happen more in the evening, more in the dark, and more often within 150 feet of a bus stop (29% against 17%).",
            ],
            img: "traffic-safety/foot",
            alt: "Stat cards for crashes on foot and on a bike above a chart of when they happen",
          },
        ],
      },
    ],
    built: [
      "Crashes from ODOT's public yearly layers, with the City of Toledo's detail joined inside the city. Places are OpenStreetMap intersections or tenths of a mile of road.",
      "It refreshes itself: when the sources change, the whole pipeline runs into a new folder and goes live only if its checks pass.",
      "Refitting with FHWA's yearly traffic and a before-and-after test of road projects were both tried. Neither improved on what's shown, so both stay out of the app and are rerun on each refresh.",
    ],
    honest: [
      "Fatal and serious crashes are too few to rank at any one place, so they're shown as totals, never by year.",
      "The city's high injury network is shown beside these places, not redrawn.",
      "Nearness to a bus stop shows where people on foot are hurt, not that stops cause it.",
    ],
  },
];

export const findings = [
  {
    img: "atlas/finding1",
    apps: "Heat · Transit · Bus Stops · Evictions · Explorer",
    title: "Overlapping burdens come in two kinds, in different parts of the city",
    nums: [
      { v: "28", l: "\"older homes\" tracts, typically built in 1907, 1.6 miles from downtown", c: "#8b54b0" },
      { v: "18", l: "\"edge of the network\" tracts, built around 1962, 5.7 miles out", c: "#e08a2c" },
    ],
    body: "Lining up 12 measures for 111 tracts and marking the worst fifth splits them into two groups that run opposite ways. No tract shows both. Cost pressure lines up with neither (correlations of 0.26 or less), so help aimed at one pattern wouldn't automatically reach the other.",
  },
  {
    img: "atlas/finding2",
    apps: "Heat · Transit",
    title: "Close to the bus, until evening",
    nums: [
      { v: "96%", l: "of the hottest, least-cooled homes gain jobs by bus in the afternoon", c: "#1f6f73" },
      { v: "54%", l: "still do at 8 to 10 PM", c: "#e0a83a" },
    ],
    body: "These 21,790 homes sit mostly near the center of Toledo, which helps by day. By evening nearly half gain nothing from the bus, and 57% are more than a 30-minute walk from a cooling place open at 6 PM.",
  },
  {
    img: "atlas/finding3",
    apps: "Bus Stops · Census · Transit",
    title: "Sidewalk gaps sit mostly where fewer people rely on the bus",
    nums: [
      { v: "10%", l: "of stops have a gap on record where the most households have no car", c: "#1f6f73" },
      { v: "32%", l: "do where the fewest households lack a car", c: "#e0a83a" },
    ],
    body: "Stops with a gap sit a typical 4.9 miles from downtown, against 2.7 miles for the rest. Fewer households there depend on the bus, though anyone there who does may have the harder walk.",
  },
  {
    img: "atlas/finding4",
    apps: "Traffic Safety · Bus Stops · Transit",
    title: "Hurt on foot near the bus, and the sidewalk record",
    nums: [
      { v: "49 of 311", l: "stops where someone on foot was hurt nearby also have a gap on record", c: "#b7811a" },
      { v: "~79", l: "would, if the two were unrelated", c: "#5b6a7c" },
    ],
    body: "They're mostly different stops, largely because gaps sit on quieter streets: a typical 7 other crashes within 300 feet, against 14 for the rest.",
  },
  {
    img: "atlas/finding5",
    apps: "Heat · Explorer's walking network",
    title: "Where one more cooling place would reach the most",
    nums: [{ v: "46% → 64%", l: "of hot, low-AC homes within a 15-minute walk after adding three buildings", c: "#1f6f73" }],
    body: "A slider adds buildings one at a time, each picked to reach the most homes not yet covered, and the map shows the walking reach grow. It turns a finding into something a planner could act on.",
  },
];
