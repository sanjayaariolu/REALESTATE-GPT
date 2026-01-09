import mongoose from 'mongoose';
import dotenv from 'dotenv';
// Load local env file used by the project
dotenv.config({ path: process.env.DOTENV_PATH || '.env.local' });

// Determine the MongoDB URI
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI || process.env.MONGO_URL;
if (!mongoUri) {
  console.error('No MongoDB URI found in environment (MONGO_URI or MONGODB_URI or MONGO_URL)');
  process.exit(1);
}

console.log('Using MongoDB URI from env, connecting...');
await mongoose.connect(mongoUri);
console.log('Connected to MongoDB');

// Import Property model
import Property from './models/propertymodel.js';

const sampleProperties = [
  {
    title: 'Luxury 2BHK in Bandra',
    location: 'Mumbai',
    type: 'Flat',
    beds: 2,
    baths: 2,
    sqft: 1200,
    price: 15000000, // 1.5 Cr
    availability: 'Yes',
    description: 'Modern 2BHK with sea view, high-end finishes, and premium amenities.',
    amenities: ['Gym', 'Pool', 'Parking', 'Security', 'Club House'],
    image: ['https://via.placeholder.com/300x200?text=Bandra+Villa'],
    phone: '+91-9876543210'
  },
  {
    title: 'Spacious 3BHK in Powai',
    location: 'Mumbai',
    type: 'Flat',
    beds: 3,
    baths: 2,
    sqft: 1500,
    price: 10000000, // 1 Cr
    availability: 'Yes',
    description: 'Spacious 3BHK apartment with open terrace and good natural light.',
    amenities: ['Parking', 'Security', 'Community Garden'],
    image: ['https://via.placeholder.com/300x200?text=Powai+Apartment'],
    phone: '+91-9876543211'
  },
  {
    title: '2BHK Apartment in Andheri',
    location: 'Mumbai',
    type: 'Flat',
    beds: 2,
    baths: 1,
    sqft: 900,
    price: 75000000, // 75 Lakh
    availability: 'Yes',
    description: 'Comfortable 2BHK close to metro and shopping centers.',
    amenities: ['Lift', 'Parking', 'Water Tank'],
    image: ['https://via.placeholder.com/300x200?text=Andheri+Flat'],
    phone: '+91-9876543212'
  },
  {
    title: 'Premium Villa in Bangalore',
    location: 'Bangalore',
    type: 'Villa',
    beds: 4,
    baths: 3,
    sqft: 2500,
    price: 200000000, // 2 Cr
    availability: 'Yes',
    description: 'Luxury villa with swimming pool, home theater, and private garden.',
    amenities: ['Pool', 'Home Theater', 'Private Garden', 'Security'],
    image: ['https://via.placeholder.com/300x200?text=Bangalore+Villa'],
    phone: '+91-9876543213'
  },
  {
    title: '2BHK in Whitefield',
    location: 'Bangalore',
    type: 'Flat',
    beds: 2,
    baths: 2,
    sqft: 1100,
    price: 85000000, // 85 Lakh
    availability: 'Yes',
    description: 'Modern apartment in IT hub area with excellent connectivity.',
    amenities: ['Gym', 'Parking', 'Security'],
    image: ['https://via.placeholder.com/300x200?text=Whitefield+Flat'],
    phone: '+91-9876543214'
  },
  {
    title: 'Cozy 1BHK in Koramangala',
    location: 'Bangalore',
    type: 'Flat',
    beds: 1,
    baths: 1,
    sqft: 550,
    price: 50000000, // 50 Lakh
    availability: 'Yes',
    description: 'Compact 1BHK in vibrant neighborhood with cafes and restaurants.',
    amenities: ['Parking', 'Water Tank'],
    image: ['https://via.placeholder.com/300x200?text=Koramangala+Flat'],
    phone: '+91-9876543215'
  },
  {
    title: 'Luxury 3BHK in DLF Cyber City',
    location: 'Hyderabad',
    type: 'Flat',
    beds: 3,
    baths: 3,
    sqft: 1800,
    price: 120000000, // 1.2 Cr
    availability: 'Yes',
    description: 'Premium apartment with modern design and all amenities.',
    amenities: ['Gym', 'Pool', 'Parking', 'Security', 'Concierge'],
    image: ['https://via.placeholder.com/300x200?text=Hyderabad+Villa'],
    phone: '+91-9876543216'
  },
  {
    title: '2BHK Near Hitec City',
    location: 'Hyderabad',
    type: 'Flat',
    beds: 2,
    baths: 2,
    sqft: 1000,
    price: 75000000, // 75 Lakh
    availability: 'Yes',
    description: 'Good 2BHK apartment in tech corridor area.',
    amenities: ['Parking', 'Security', 'Gym'],
    image: ['https://via.placeholder.com/300x200?text=Hitec+Flat'],
    phone: '+91-9876543217'
  },
  {
    title: '2BHK in Anna Nagar',
    location: 'Chennai',
    type: 'Flat',
    beds: 2,
    baths: 1,
    sqft: 850,
    price: 60000000, // 60 Lakh
    availability: 'Yes',
    description: 'Neat 2BHK in well-established residential area.',
    amenities: ['Parking', 'Water Tank'],
    image: ['https://via.placeholder.com/300x200?text=Anna+Nagar+Flat'],
    phone: '+91-9876543218'
  },
  {
    title: 'Premium 3BHK in Nungambakkam',
    location: 'Chennai',
    type: 'Flat',
    beds: 3,
    baths: 2,
    sqft: 1400,
    price: 95000000, // 95 Lakh
    availability: 'Yes',
    description: 'Spacious 3BHK with modern interiors in upscale locality.',
    amenities: ['Gym', 'Parking', 'Security', 'Guest House'],
    image: ['https://via.placeholder.com/300x200?text=Nungambakkam+Flat'],
    phone: '+91-9876543219'
  }
];

try {
  await Property.deleteMany({});
  console.log('Cleared existing properties');
  
  const inserted = await Property.insertMany(sampleProperties);
  console.log(`Seeded ${inserted.length} sample properties`);
  
  process.exit(0);
} catch (error) {
  console.error('Seeding failed:', error);
  process.exit(1);
}
