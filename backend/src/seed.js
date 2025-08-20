import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import Product from './models/Product.js';

const sample = [
  {
    title: 'Aurora Wireless Headphones',
    description: 'Premium over-ear wireless headphones with active noise cancellation and 40h battery life.',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1715617133977-aeda55fa2930?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEF1cm9yYSUyMFdpcmVsZXNzJTIwSGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Audio',
    rating: 4.7,
    stock: 50
  },
  {
    title: 'Nova Smartwatch',
    description: 'AMOLED display, GPS, heart-rate & SpO2 monitoring, 7-day battery, 5 ATM water resistance.',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1662220727289-27d6b2f10a82?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Tm92YSUyMFNtYXJ0d2F0Y2h8ZW58MHx8MHx8fDA%3D',
    category: 'Wearables',
    rating: 4.6,
    stock: 75
  },
  {
    title: 'Lumen Desk Lamp',
    description: 'Minimal LED desk lamp with adjustable color temperature and touch dimming.',
    price: 2599,
    image: 'https://images.unsplash.com/photo-1571406487954-dc11b0c0767d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8THVtZW4lMjBEZXNrJTIwTGFtcHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Home',
    rating: 4.4,
    stock: 120
  },
  {
    title: 'Axis Mechanical Keyboard',
    description: 'Hot-swappable 75% mechanical keyboard with PBT keycaps and RGB.',
    price: 6999,
    image: 'https://images.unsplash.com/photo-1626958390943-a70309376444?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fE1lY2hhbmljYWwlMjBLZXlib2FyZHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Accessories',
    rating: 4.8,
    stock: 40
  },
  {
    title: 'Nike Running Shoes',
    description: 'Lightweight running shoes with breathable knit upper and responsive cushioning.',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    category: 'Fashion',
    rating: 4.5,
    stock: 80
  },
  {
    title: 'Summit Backpack 28L',
    description: 'Sleek everyday backpack with padded laptop sleeve and waterproof fabric.',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFja3BhY2t8ZW58MHx8MHx8fDA%3D',
    category: 'Bags',
    rating: 4.6,
    stock: 65
  },
  {
    title: 'JBL Bluetooth Speaker',
    description: 'Compact waterproof speaker with 360° sound and 15h battery life.',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1589001181560-a8df1800e501?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Qmx1ZXRvb3RoJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3Dp',
    category: 'Audio',
    rating: 4.5,
    stock: 100
  },
  {
    title: 'Pulse Fitness Tracker',
    description: 'Lightweight fitness tracker with sleep monitoring, step counter, and 10-day battery.',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    category: 'Wearables',
    rating: 4.3,
    stock: 150
  },
  {
    title: 'Aero Gaming Mouse',
    description: 'High precision wired gaming mouse with 16,000 DPI sensor and RGB lighting.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1694175640153-00c83f4a36ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWVybyUyMEdhbWluZyUyME1vdXNlfGVufDB8fDB8fHww',
    category: 'Accessories',
    rating: 4.7,
    stock: 85
  },
  {
    title: 'Terra Yoga Mat',
    description: 'Eco-friendly yoga mat with non-slip grip and extra cushioning.',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1630225758612-8c511aad6c00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VGVycmElMjBZb2dhJTIwTWF0fGVufDB8fDB8fHww',
    category: 'Fitness',
    rating: 4.6,
    stock: 200
  },
  {
    title: 'Echo Smart Glasses',
    description: 'Sunglasses with built-in Bluetooth speakers and voice assistant.',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1722842529114-f2d851f91597?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RWNobyUyMFNtYXJ0JTIwR2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Wearables',
    rating: 4.4,
    stock: 35
  },
  {
    title: 'Frost Mini Fridge',
    description: 'Portable mini fridge with cooling and warming modes, 10L capacity.',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1540961403310-79825242906e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWluaSUyMGZyaWRnZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Home',
    rating: 4.5,
    stock: 60
  },
  {
    title: 'Bolt Power Bank 20000mAh',
    description: 'Fast-charging power bank with dual USB-C ports and LED indicator.',
    price: 2599,
    image: 'https://images.unsplash.com/photo-1614399113305-a127bb2ca893?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UG93ZXIlMjBCYW5rfGVufDB8fDB8fHww',
    category: 'Accessories',
    rating: 4.7,
    stock: 130
  },
  {
    title: 'Zen Wireless Charger',
    description: 'Sleek Qi-enabled wireless charging pad with 15W fast charging.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1615526675221-e763c4ec84f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFdpcmVsZXNzJTIwQ2hhcmdlcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Accessories',
    rating: 4.6,
    stock: 90
  },
  {
    title: 'Nimbus Drone X',
    description: 'Compact drone with 4K camera, GPS, and 25-min flight time.',
    price: 29999,
    image: 'https://images.unsplash.com/photo-1662348316911-d6aef85f8560?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TmltYnVzJTIwRHJvbmUlMjBYfGVufDB8fDB8fHww',
    category: 'Gadgets',
    rating: 4.8,
    stock: 20
  }
];

(async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(sample);
    console.log('✅ Seeded products:', sample.length);
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
