// Advanced emission factors (kg CO2 per unit/km/flight/year)
export const EMISSION_FACTORS = {
  car: {
    petrol: 0.170,   // kg CO2 per km (average petrol/diesel passenger car)
    suv: 0.250,      // kg CO2 per km (SUV/larger diesel engine)
    hybrid: 0.090,   // kg CO2 per km (hybrid engine efficiency)
    ev: 0.040        // kg CO2 per km (EV indirect emissions from typical power grid)
  },
  bike: 0.000,       // kg CO2 per km (electric/manual bike is negligible)
  bus: 0.050,        // kg CO2 per km (per passenger average)
  electricity: {
    grid: 0.500,     // kg CO2 per kWh (standard utility grid mix)
    mix: 0.220,      // kg CO2 per kWh (partial solar/wind clean mix)
    renewable: 0.000 // kg CO2 per kWh (100% green/renewable tariff)
  },
  flights: 500.000,  // kg CO2 per average short/medium-haul flight
  diet: {
    meat: 2500,      // kg CO2 per year (high meat eater)
    balanced: 1700,  // kg CO2 per year (balanced/flexitarian diet)
    vegetarian: 1000,// kg CO2 per year (no meat)
    vegan: 500       // kg CO2 per year (pure plant-based diet)
  },
  recycle: {
    none: 0,         // kg CO2 per year (no recycling)
    partial: -200,   // kg CO2 per year (saves 200 kg CO2 via recycling)
    full: -500       // kg CO2 per year (saves 500 kg CO2 via maximum recycling & composting)
  }
};

/**
 * Calculate annual emissions in kg CO2 based on inputs
 */
export const calculateEmissions = (inputs) => {
  const carType = inputs.carType || 'petrol';
  const carFactor = EMISSION_FACTORS.car[carType] !== undefined ? EMISSION_FACTORS.car[carType] : EMISSION_FACTORS.car.petrol;
  const car = inputs.carTravel * 365 * carFactor;
  
  const bike = inputs.bikeTravel * 365 * EMISSION_FACTORS.bike;
  const bus = inputs.busTravel * 365 * EMISSION_FACTORS.bus;
  
  const energyTariff = inputs.energyTariff || 'grid';
  const electricityFactor = EMISSION_FACTORS.electricity[energyTariff] !== undefined ? EMISSION_FACTORS.electricity[energyTariff] : EMISSION_FACTORS.electricity.grid;
  const electricity = inputs.electricityConsumption * 12 * electricityFactor;
  
  const flights = inputs.flightsPerYear * EMISSION_FACTORS.flights;
  
  const dietType = inputs.dietType || 'balanced';
  const diet = EMISSION_FACTORS.diet[dietType] !== undefined ? EMISSION_FACTORS.diet[dietType] : EMISSION_FACTORS.diet.balanced;
  
  const recycleHabits = inputs.recycleHabits || 'partial';
  const recycle = EMISSION_FACTORS.recycle[recycleHabits] !== undefined ? EMISSION_FACTORS.recycle[recycleHabits] : EMISSION_FACTORS.recycle.partial;
  
  // Total cannot be negative
  const total = Math.max(0, car + bike + bus + electricity + flights + diet + recycle);

  return {
    car: Math.round(car),
    bike: Math.round(bike),
    bus: Math.round(bus),
    electricity: Math.round(electricity),
    flights: Math.round(flights),
    diet: Math.round(diet),
    recycle: Math.round(recycle),
    total: Math.round(total)
  };
};

/**
 * Calculates Eco Score from 0 to 100 based on total annual CO2 emissions (in kg)
 * A sustainable level is < 2,000 kg (2 tonnes) per year per person.
 * High footprint is > 12,000 kg (12 tonnes) per year.
 */
export const calculateEcoScore = (totalEmissions) => {
  let score = 100;

  if (totalEmissions <= 2000) {
    // Green Hero: 80 - 100
    score = 80 + ((2000 - totalEmissions) * 20) / 2000;
  } else if (totalEmissions <= 6000) {
    // Eco Friendly: 60 - 79
    score = 60 + ((6000 - totalEmissions) * 20) / 4000;
  } else if (totalEmissions <= 12000) {
    // Moderate: 40 - 59
    score = 40 + ((12000 - totalEmissions) * 20) / 6000;
  } else {
    // High Impact: Below 40
    score = Math.max(0, 40 - ((totalEmissions - 12000) * 40) / 18000);
  }

  const finalScore = Math.round(score);

  if (finalScore >= 80) {
    return {
      score: finalScore,
      category: 'Green Hero',
      color: 'from-emerald-400 to-teal-500',
      textColor: 'text-emerald-400',
      badgeColor: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      description: 'Incredible job! You live a highly sustainable life. Keep leading by example!'
    };
  } else if (finalScore >= 60) {
    return {
      score: finalScore,
      category: 'Eco Friendly',
      color: 'from-green-400 to-emerald-500',
      textColor: 'text-green-400',
      badgeColor: 'bg-green-500/10 border-green-500/30 text-green-400',
      description: 'Great job! Your footprint is lower than average, and you make solid sustainable choices.'
    };
  } else if (finalScore >= 40) {
    return {
      score: finalScore,
      category: 'Moderate',
      color: 'from-amber-400 to-orange-500',
      textColor: 'text-amber-400',
      badgeColor: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
      description: 'Your carbon footprint is moderate. There are simple changes you can make to reduce your impact.'
    };
  } else {
    return {
      score: finalScore,
      category: 'High Impact',
      color: 'from-rose-500 to-red-600',
      textColor: 'text-rose-400',
      badgeColor: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
      description: 'Your carbon footprint is high. Try implementing some of the AI recommendations to start saving.'
    };
  }
};

/**
 * Generate intelligent recommendations dynamically based on category ratios
 */
export const getAIAdvisorTips = (breakdown, total) => {
  const tips = [];

  if (total === 0) {
    return [
      {
        category: 'General',
        title: 'Start Tracking!',
        tip: 'Please enter your daily and annual consumption metrics above to receive customized, AI-driven sustainability tips.',
        impact: 'High'
      }
    ];
  }

  // Find the highest emission source
  const categories = [
    { name: 'car', value: breakdown.car, displayName: 'Car Travel' },
    { name: 'flights', value: breakdown.flights, displayName: 'Flights' },
    { name: 'electricity', value: breakdown.electricity, displayName: 'Electricity' },
    { name: 'diet', value: breakdown.diet, displayName: 'Dietary Intake' }
  ];

  categories.sort((a, b) => b.value - a.value);
  const highest = categories[0];

  // 1. Primary Advice based on highest category
  if (highest.name === 'car' && highest.value > 0) {
    tips.push({
      category: 'Transportation',
      title: 'Reduce Car Dependency & Upgrade Vehicle',
      tip: 'Your car emissions are your highest footprint category. Consider switching to a hybrid/electric car, carpooling, or riding a bike for trips under 5km. This can save over 1,500 kg of CO2 annually.',
      impact: 'High'
    });
    tips.push({
      category: 'Transportation',
      title: 'Eco-Driving Habits',
      tip: 'Maintain steady speeds, check tire pressure monthly, and avoid carrying excess load. Well-maintained vehicles emit up to 5% less CO2.',
      impact: 'Medium'
    });
  } else if (highest.name === 'flights' && highest.value > 0) {
    tips.push({
      category: 'Air Travel',
      title: 'Reduce Flights & Purchase Offsets',
      tip: 'Aviation is a significant carbon contributor. Plan local vacations (staycations) or use rail networks for regional trips. For necessary air travel, purchase verified carbon offsets and fly economy class.',
      impact: 'High'
    });
    tips.push({
      category: 'Air Travel',
      title: 'Fly Direct & Select Newer Fleets',
      tip: 'Try to book direct routes. Takeoffs and landings consume massive fuel. Choosing modern airlines using newer aircraft types cuts emissions.',
      impact: 'Medium'
    });
  } else if (highest.name === 'electricity' && highest.value > 0) {
    tips.push({
      category: 'Home Energy',
      title: 'Transition to Renewable Tariff',
      tip: 'Electricity consumption drives your emissions. Switch to a green utility tariff or install rooftop solar panels. A solar install or zero-carbon tariff can instantly drop your energy emissions to 0 kg CO2.',
      impact: 'High'
    });
    tips.push({
      category: 'Home Energy',
      title: 'Upgrade to LEDs & Unplug Standby Load',
      tip: 'Switch all lightbulbs to LEDs and unplug idle appliances. Standby energy loads (phantom loads) can account for up to 10% of household utility bills.',
      impact: 'Medium'
    });
  } else if (highest.name === 'diet' && highest.value > 1000) {
    tips.push({
      category: 'Diet & Lifestyle',
      title: 'Incorporate More Plant-Based Meals',
      tip: 'Diet is your largest emission source. Swapping beef or lamb for beans, tofu, or poultry just a few days a week can cut dietary emissions by more than 40% (nearly 800 kg of CO2 per year).',
      impact: 'High'
    });
    tips.push({
      category: 'Diet & Lifestyle',
      title: 'Minimize Food Waste',
      tip: 'Plan meals in advance, store food correctly, and compost leftovers. Landfill food waste rots and emits methane, a greenhouse gas 25x more potent than CO2.',
      impact: 'Medium'
    });
  }

  // 2. Secondary advice if grid is dirty or recycling is low
  if (breakdown.electricity > 2000 && highest.name !== 'electricity') {
    tips.push({
      category: 'Home Energy',
      title: 'Invest in Renewable Energy',
      tip: 'Your home energy footprint is substantial. Switching to a renewable energy supplier or installing solar panels can yield instant large-scale emission savings.',
      impact: 'High'
    });
  }

  if (breakdown.recycle >= 0) { // i.e. 0 (none) or partial discount is low
    tips.push({
      category: 'Waste & Circularity',
      title: 'Maximize Composting & Recycling',
      tip: 'Stepping up recycling and organic composting can give you a flat carbon offset credit of up to 500 kg CO2 per year on this platform!',
      impact: 'Medium'
    });
  }

  // 3. General Eco Habits
  tips.push({
    category: 'Lifestyle',
    title: 'Support Climate Conscious Brands',
    tip: 'Choose clothing and products that are durable, recycled, and certified carbon neutral. Fast fashion has high supply-chain emissions.',
    impact: 'Low'
  });

  return tips.slice(0, 4);
};

