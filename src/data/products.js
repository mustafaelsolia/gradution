export const categories = [
  'All',
  'Engine Parts',
  'Brake System',
  'Filters',
  'Electrical Parts',
  'Suspension',
  'Lighting',
  'Tires'
];

export const products = [
  {
    id: 'ENG-001',
    name: 'Premium Engine Oil Filter',
    category: 'Filters',
    brand: 'Bosch',
    vehicle: 'Toyota Corolla 2017-2022',
    price: 18.5,
    rating: 4.8,
    stock: 34,
    image: 'oil-filter',
    description: 'High-flow oil filter designed to protect the engine from dirt, deposits, and metallic particles during daily driving conditions.',
    compatibility: ['Toyota Corolla', 'Toyota Auris', 'Toyota Yaris Sedan']
  },
  {
    id: 'BRK-014',
    name: 'Ceramic Brake Pad Set',
    category: 'Brake System',
    brand: 'Brembo',
    vehicle: 'Honda Civic 2016-2021',
    price: 74.0,
    rating: 4.9,
    stock: 18,
    image: 'brake-pad',
    description: 'Low-dust ceramic brake pads with smooth stopping performance and reduced brake noise for city and highway driving.',
    compatibility: ['Honda Civic', 'Honda Accord', 'Honda HR-V']
  },
  {
    id: 'ELC-222',
    name: '12V Heavy Duty Car Battery',
    category: 'Electrical Parts',
    brand: 'Varta',
    vehicle: 'Universal 55Ah-70Ah vehicles',
    price: 132.75,
    rating: 4.7,
    stock: 12,
    image: 'battery',
    description: 'Reliable battery for stable starting power and consistent electrical performance across different weather conditions.',
    compatibility: ['Sedans', 'Compact SUVs', 'Light commercial vehicles']
  },
  {
    id: 'SUS-082',
    name: 'Front Shock Absorber Pair',
    category: 'Suspension',
    brand: 'KYB',
    vehicle: 'Nissan Sunny 2015-2020',
    price: 119.99,
    rating: 4.6,
    stock: 9,
    image: 'shock',
    description: 'Front shock absorber pair for improved ride comfort, stability, and safer handling on uneven roads.',
    compatibility: ['Nissan Sunny', 'Nissan Versa', 'Nissan Sentra']
  },
  {
    id: 'LGT-170',
    name: 'LED Headlight Assembly',
    category: 'Lighting',
    brand: 'Philips',
    vehicle: 'Hyundai Elantra 2018-2022',
    price: 155.0,
    rating: 4.8,
    stock: 7,
    image: 'headlight',
    description: 'High-visibility LED headlight assembly with long service life and clear night-driving performance.',
    compatibility: ['Hyundai Elantra', 'Hyundai i30']
  },
  {
    id: 'TIR-011',
    name: 'All-Season Tire 205/55 R16',
    category: 'Tires',
    brand: 'Michelin',
    vehicle: 'Multiple compact vehicles',
    price: 96.25,
    rating: 4.9,
    stock: 22,
    image: 'tire',
    description: 'Durable all-season tire with balanced grip, braking performance, and fuel efficiency for everyday driving.',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Hyundai Elantra']
  }
];
