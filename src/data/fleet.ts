export type CarCategory =
  | '5 Seater Simple'
  | 'SUV'
  | '7 Seater MPV'
  | 'Luxury Sedan'
  | 'Other';

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: Exclude<CarCategory, 'Other'>;
  seats: string;
  transmission: string;
  fuel: string;
  luggage: string;
  dailyRate: string;
  highlight: string;
  image: string;
  angleLabel: string;
}

export const CONTACTS: ContactPerson[] = [
  {
    id: 'rohit',
    name: 'Rohit Chaudhary',
    role: 'Owner & Direct Booking Desk',
    phone: '9627277947',
    displayPhone: '+91 96272 77947',
    whatsappNumber: '919627277947',
  },
  {
    id: 'ashish',
    name: 'Ashish Sharma',
    role: 'Fleet Coordinator & Dispatch',
    phone: '7404457580',
    displayPhone: '+91 74044 57580',
    whatsappNumber: '917404457580',
  },
];

export const OWNER_WHATSAPP_NUMBER = '919627277947';

export const CAR_TYPES: {
  id: CarCategory;
  label: string;
  subtitle: string;
  seats: string;
}[] = [
  {
    id: '5 Seater Simple',
    label: '5 Seater Simple',
    subtitle: 'Dzire, Amaze, Swift & Baleno for city & highway runs',
    seats: '5 Seats',
  },
  {
    id: 'SUV',
    label: 'SUV',
    subtitle: 'Fortuner, Scorpio-N & XUV700 for commanding road presence',
    seats: '5–7 Seats',
  },
  {
    id: '7 Seater MPV',
    label: '7 Seater MPV',
    subtitle: 'Innova Crysta & Hycross for family & corporate tours',
    seats: '7–8 Seats',
  },
  {
    id: 'Luxury Sedan',
    label: 'Luxury Sedan',
    subtitle: 'Executive black sedans for weddings & VIP arrivals',
    seats: '5 Seats',
  },
  {
    id: 'Other',
    label: 'Other Car / Custom',
    subtitle: 'Tempo Traveller, Force Urbania, or specific model request',
    seats: 'Custom',
  },
];

export const PICKUP_LOCATIONS: string[] = [
  'Delhi NCR — Connaught Place / Central Delhi',
  'IGI Airport (Terminal 1 / 2 / 3), New Delhi',
  'Gurugram — Cyber City & Golf Course Road',
  'Noida — Sector 18 / Expressway',
  'Faridabad & Ballabgarh',
  'Ghaziabad & Indirapuram',
  'Chandigarh / Mohali',
  'Jaipur City & Airport',
  'Custom Pickup Address',
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'dzire-sedan',
    name: 'Swift Dzire / Pearl Sedan',
    category: '5 Seater Simple',
    seats: '5 Seater',
    transmission: 'Manual / Auto',
    fuel: 'Petrol / CNG',
    luggage: '3 Bags',
    dailyRate: '₹2,200 / day',
    highlight: 'Refined 5-seater comfort with economical highway mileage.',
    image: '/src/assets/images/car_five_seater_sedan_1797098869454.jpg',
    angleLabel: 'Studio Three-Quarter View',
  },
  {
    id: 'baleno-hatch',
    name: 'Baleno / Urban 5-Seater',
    category: '5 Seater Simple',
    seats: '5 Seater',
    transmission: 'Manual / AMT',
    fuel: 'Petrol',
    luggage: '2 Bags',
    dailyRate: '₹1,900 / day',
    highlight: 'Agile city hatchback ideal for daily commutes and weekend escapes.',
    image: '/src/assets/images/car_five_seater_hatchback_1797098870925.jpg',
    angleLabel: 'Underground Lounge Profile',
  },
  {
    id: 'fortuner-suv',
    name: 'Fortuner / Scorpio-N 4x4',
    category: 'SUV',
    seats: '7 Seater',
    transmission: 'Automatic / 4WD',
    fuel: 'Diesel',
    luggage: '4 Bags',
    dailyRate: '₹5,500 / day',
    highlight: 'High-clearance chassis built for mountain highways and VIP convoys.',
    image: '/src/assets/images/car_flagship_suv_1797098872523.jpg',
    angleLabel: 'Obsidian Stance Portrait',
  },
  {
    id: 'flagship-suv',
    name: 'Black Flagship Executive SUV',
    category: 'SUV',
    seats: '7 Seater',
    transmission: 'Automatic',
    fuel: 'Diesel / Petrol',
    luggage: '5 Bags',
    dailyRate: '₹7,800 / day',
    highlight: 'Full-size prestige SUV with panoramic cabin and chauffeur option.',
    image: '/src/assets/images/hero_luxury_suv_1797098869990.jpg',
    angleLabel: 'Twilight Pavilion Showcase',
  },
  {
    id: 'innova-mpv',
    name: 'Innova Crysta / Touring MPV',
    category: '7 Seater MPV',
    seats: '7 Seater',
    transmission: 'Manual / Auto',
    fuel: 'Diesel / Hybrid',
    luggage: '5 Bags',
    dailyRate: '₹3,600 / day',
    highlight: 'Captain-seat touring cabin engineered for long outstation journeys.',
    image: '/src/assets/images/car_family_mpv_1797098872550.jpg',
    angleLabel: 'Glass Garage Side Profile',
  },
  {
    id: 'audi-luxury',
    name: 'Executive Black Luxury Sedan',
    category: 'Luxury Sedan',
    seats: '5 Seater',
    transmission: 'Automatic',
    fuel: 'Petrol',
    luggage: '3 Bags',
    dailyRate: '₹8,500 / day',
    highlight: 'Flagship dark sedan tailored for corporate delegates and weddings.',
    image: '/src/assets/images/car_luxury_sedan_1797098873544.jpg',
    angleLabel: 'Dusk Slate Exterior',
  },
];
