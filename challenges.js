// EcoSphere Global Datasets and Carbon Coefficients

export const CARBON_FACTORS = {
  // Transport coefficients (kg CO2 per km or per unit)
  transport: {
    car_petrol: 0.192,   // Average petrol car
    car_diesel: 0.171,   // Average diesel car
    car_hybrid: 0.110,   // Hybrid vehicle
    car_ev: 0.053,       // Electric vehicle (average grid mix)
    public_transit: 0.041, // Bus or train average
    flight_short: 0.150, // Short haul flight (< 1500km) per passenger-km
    flight_long: 0.115,  // Long haul flight (> 1500km) per passenger-km
    cycling_walking: 0.0  // Zero carbon
  },

  // Home energy coefficients (kg CO2 per unit)
  home: {
    electricity: 0.354,  // per kWh
    natural_gas: 0.185,  // per kWh
    heating_oil: 0.268,  // per kWh
    coal: 0.340,         // per kWh
    lpg: 0.214,          // per kWh
    solar_offset: -0.300 // Savings per kWh solar produced
  },

  // Dietary footprints (kg CO2 per day based on overall diet)
  diet: {
    heavy_meat: 7.26,  // High beef/lamb consumption
    average_meat: 5.63, // Average meat consumption (pork, chicken, occasional beef)
    pescatarian: 3.91,  // Fish and veggies, no red meat or poultry
    vegetarian: 3.81,   // Dairy & eggs, no meat
    vegan: 2.89         // Purely plant-based
  },

  // Consumption / shopping and waste (kg CO2 per day baseline)
  consumption: {
    heavy: 5.2,    // Frequent new gadgets, designer clothing, fast fashion
    moderate: 2.8, // Occasional purchases, balanced consumer goods
    minimalist: 1.1, // High recycling, thrift shopping, minimal waste
    recycled_offset: -0.4 // Offset per day for active recycling/composting
  }
};

export const MOCK_AVERAGES = {
  global: 4.8,     // Metric tonnes of CO2 per capita per year
  usa: 14.7,
  europe: 6.4,
  india: 1.9,
  china: 7.6
};

export const HABITS = [
  {
    id: "meat_free_mondays",
    title: "Meat-free Mondays",
    description: "Replace all animal meat with plant-based alternatives for one day every week.",
    category: "diet",
    impact: 160, // kg CO2 saved per year
    difficulty: "Easy",
    points: 20,
    icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />` // Placeholder paths, we will draw beautiful custom shapes or standard SVG shapes
  },
  {
    id: "bike_commute",
    title: "Cycle Short Trips",
    description: "Ride a bicycle or walk for any trips under 5 kilometers instead of driving.",
    category: "transport",
    impact: 380, // kg CO2 saved per year
    difficulty: "Medium",
    points: 50
  },
  {
    id: "led_conversion",
    title: "Switch to LED Bulbs",
    description: "Replace all incandescent and halogen light bulbs in your home with energy-saving LEDs.",
    category: "home",
    impact: 120, // kg CO2 saved per year
    difficulty: "Easy",
    points: 15
  },
  {
    id: "cold_wash_air_dry",
    title: "Cold Wash & Hang Dry",
    description: "Wash your laundry at 30°C or cold, and line dry clothes instead of using a tumble dryer.",
    category: "home",
    impact: 190, // kg CO2 saved per year
    difficulty: "Easy",
    points: 25
  },
  {
    id: "compost_waste",
    title: "Compost Organic Waste",
    description: "Separate food scraps and organic waste from general trash to compost and reduce methane.",
    category: "waste",
    impact: 110, // kg CO2 saved per year
    difficulty: "Medium",
    points: 30
  },
  {
    id: "unplug_vampires",
    title: "Unplug Standby Devices",
    description: "Use smart power strips or unplug TVs, chargers, and computers when not in active use.",
    category: "home",
    impact: 75, // kg CO2 saved per year
    difficulty: "Easy",
    points: 15
  },
  {
    id: "carpool_commute",
    title: "Carpool or Public Transit",
    description: "Commute to work or school using public transport or share a ride with co-workers.",
    category: "transport",
    impact: 720, // kg CO2 saved per year
    difficulty: "Medium",
    points: 60
  },
  {
    id: "thrift_fashion",
    title: "Buy Secondhand / Thrift",
    description: "Commit to buying secondhand clothes and electronics instead of buying brand new products.",
    category: "consumption",
    impact: 280, // kg CO2 saved per year
    difficulty: "Hard",
    points: 70
  },
  {
    id: "zero_single_use",
    title: "Ban Single-Use Plastics",
    description: "Carry reusable bags, water bottles, and travel mugs to eliminate single-use plastics.",
    category: "waste",
    impact: 85, // kg CO2 saved per year
    difficulty: "Easy",
    points: 20
  },
  {
    id: "smart_thermostat",
    title: "Optimize Home Heating",
    description: "Lower your thermostat by 1°C in winter or set AC 1°C higher in summer.",
    category: "home",
    impact: 320, // kg CO2 saved per year
    difficulty: "Medium",
    points: 40
  }
];

export const BADGES = [
  {
    id: "first_steps",
    title: "Eco Explorer",
    description: "Complete your initial footprint calculation onboarding.",
    iconClass: "badge-explorer",
    requirement: "Complete onboarding onboarding"
  },
  {
    id: "logger_pro",
    title: "Green Chronicler",
    description: "Log your daily activity 3 times to track your progress.",
    iconClass: "badge-chronicler",
    requirement: "Log 3 entries"
  },
  {
    id: "habit_pioneer",
    title: "Habit Hero",
    description: "Adopt and keep at least 3 active carbon-reducing habits.",
    iconClass: "badge-habits",
    requirement: "Adopt 3 habits"
  },
  {
    id: "carbon_cutter",
    title: "Carbon Slasher",
    description: "Save over 100kg of CO2 emissions through logged actions.",
    iconClass: "badge-carbon",
    requirement: "Save 100kg CO2"
  },
  {
    id: "plant_powered",
    title: "Plant Powered",
    description: "Log a vegetarian or vegan diet choice 5 times.",
    iconClass: "badge-diet",
    requirement: "Log 5 veggie/vegan meals"
  },
  {
    id: "master_reducer",
    title: "Eco Champion",
    description: "Accumulate 150 EcoPoints through habits and savings.",
    iconClass: "badge-champion",
    requirement: "Reach 150 EcoPoints"
  }
];
