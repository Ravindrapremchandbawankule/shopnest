const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
  {
    name: 'Premium Wireless Headphones',
    description: 'Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 40-hour battery life, and ultra-comfortable memory foam ear cushions. Perfect for music lovers and professionals alike.',
    price: 2999,
    originalPrice: 5999,
    discount: 50,
    category: 'Electronics',
    brand: 'SoundWave',
    images: [
      { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', alt: 'Headphones front' },
      { url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600', alt: 'Headphones side' },
    ],
    stock: 50,
    ratings: 4.5,
    numReviews: 128,
    isFeatured: true,
    tags: ['wireless', 'bluetooth', 'noise-cancelling'],
  },
  {
    name: 'Smart Fitness Watch Pro',
    description: 'Track your health and fitness with this advanced smartwatch. Features include heart rate monitoring, GPS tracking, sleep analysis, and 100+ workout modes. Water-resistant up to 50 meters.',
    price: 4499,
    originalPrice: 8999,
    discount: 50,
    category: 'Electronics',
    brand: 'FitTech',
    images: [
      { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', alt: 'Smart watch' },
      { url: 'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600', alt: 'Smart watch on wrist' },
    ],
    stock: 35,
    ratings: 4.7,
    numReviews: 256,
    isFeatured: true,
    isFlashSale: true,
    flashSalePrice: 3499,
    tags: ['smartwatch', 'fitness', 'health'],
  },
  {
    name: 'Designer Leather Backpack',
    description: 'Crafted from genuine full-grain leather, this designer backpack combines style with functionality. Features padded laptop compartment, anti-theft zippers, and adjustable straps for maximum comfort.',
    price: 3499,
    originalPrice: 6999,
    discount: 50,
    category: 'Fashion',
    brand: 'UrbanCraft',
    images: [
      { url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600', alt: 'Leather backpack' },
      { url: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600', alt: 'Backpack detail' },
    ],
    stock: 25,
    ratings: 4.3,
    numReviews: 89,
    isFeatured: true,
    tags: ['leather', 'backpack', 'premium'],
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'Dominate your gaming sessions with this RGB mechanical keyboard. Cherry MX switches, per-key RGB lighting, aircraft-grade aluminum frame, and programmable macro keys for the ultimate gaming experience.',
    price: 5999,
    originalPrice: 9999,
    discount: 40,
    category: 'Electronics',
    brand: 'GameForce',
    images: [
      { url: 'https://images.unsplash.com/photo-1541140532154-b024d1b23725?w=600', alt: 'Gaming keyboard' },
      { url: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600', alt: 'Keyboard RGB' },
    ],
    stock: 40,
    ratings: 4.8,
    numReviews: 312,
    isFeatured: true,
    isFlashSale: true,
    flashSalePrice: 4999,
    tags: ['gaming', 'mechanical', 'rgb'],
  },
  {
    name: 'Minimalist Running Shoes',
    description: 'Engineered for performance with ultra-lightweight breathable mesh, responsive foam cushioning, and superior grip. Perfect for daily runs and competitive racing.',
    price: 2799,
    originalPrice: 4999,
    discount: 44,
    category: 'Sports',
    brand: 'SwiftRun',
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', alt: 'Running shoes' },
      { url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600', alt: 'Shoes detail' },
    ],
    stock: 60,
    ratings: 4.6,
    numReviews: 204,
    isFeatured: true,
    tags: ['running', 'shoes', 'lightweight'],
  },
  {
    name: 'Organic Skincare Set',
    description: 'Pamper your skin with our 5-piece organic skincare collection. Includes cleanser, toner, serum, moisturizer, and sunscreen. Made with 100% natural ingredients, cruelty-free, and suitable for all skin types.',
    price: 1999,
    originalPrice: 3999,
    discount: 50,
    category: 'Beauty',
    brand: 'PureGlow',
    images: [
      { url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600', alt: 'Skincare set' },
      { url: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=600', alt: 'Skincare products' },
    ],
    stock: 45,
    ratings: 4.4,
    numReviews: 167,
    tags: ['organic', 'skincare', 'natural'],
  },
  {
    name: 'Smart Home Speaker',
    description: 'Transform your home with this AI-powered smart speaker. Crystal-clear 360° sound, voice assistant integration, multi-room audio support, and sleek minimalist design that complements any decor.',
    price: 3999,
    originalPrice: 7499,
    discount: 47,
    category: 'Electronics',
    brand: 'EchoVibe',
    images: [
      { url: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600', alt: 'Smart speaker' },
      { url: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=600', alt: 'Speaker in room' },
    ],
    stock: 30,
    ratings: 4.2,
    numReviews: 95,
    isFlashSale: true,
    flashSalePrice: 2999,
    tags: ['smart-home', 'speaker', 'ai'],
  },
  {
    name: 'Classic Denim Jacket',
    description: 'Timeless style meets modern comfort. This premium denim jacket features a relaxed fit, durable cotton construction, vintage wash finish, and adjustable cuffs for the perfect look.',
    price: 2499,
    originalPrice: 4499,
    discount: 44,
    category: 'Fashion',
    brand: 'DenimCo',
    images: [
      { url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600', alt: 'Denim jacket' },
      { url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600', alt: 'Jacket detail' },
    ],
    stock: 35,
    ratings: 4.1,
    numReviews: 73,
    tags: ['denim', 'jacket', 'casual'],
  },
  {
    name: 'Professional Camera Lens',
    description: 'Capture stunning photos with this professional-grade 50mm f/1.4 prime lens. Ultra-sharp optics, beautiful bokeh, fast autofocus, and weather-sealed construction for any shooting condition.',
    price: 12999,
    originalPrice: 19999,
    discount: 35,
    category: 'Electronics',
    brand: 'OptiPro',
    images: [
      { url: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=600', alt: 'Camera lens' },
      { url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600', alt: 'Lens on camera' },
    ],
    stock: 15,
    ratings: 4.9,
    numReviews: 67,
    isFeatured: true,
    tags: ['camera', 'lens', 'photography'],
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Elevate your practice with this eco-friendly premium yoga mat. Non-slip surface, optimal thickness for joint support, antimicrobial coating, and includes a carry strap.',
    price: 1499,
    originalPrice: 2999,
    discount: 50,
    category: 'Sports',
    brand: 'ZenFlow',
    images: [
      { url: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600', alt: 'Yoga mat' },
      { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600', alt: 'Yoga session' },
    ],
    stock: 80,
    ratings: 4.5,
    numReviews: 189,
    tags: ['yoga', 'fitness', 'eco-friendly'],
  },
  {
    name: 'Luxury Scented Candle Set',
    description: 'Create the perfect ambiance with our hand-poured soy wax candle collection. Set of 4 with scents of French Vanilla, Ocean Breeze, Lavender Fields, and Cedar Wood. 60+ hours burn time each.',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    category: 'Home & Living',
    brand: 'AuraLux',
    images: [
      { url: 'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600', alt: 'Candle set' },
      { url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600', alt: 'Candle lit' },
    ],
    stock: 100,
    ratings: 4.6,
    numReviews: 234,
    isFeatured: true,
    isFlashSale: true,
    flashSalePrice: 699,
    tags: ['candle', 'home-decor', 'luxury'],
  },
  {
    name: 'Bestselling Novel Collection',
    description: 'A curated collection of 5 award-winning novels from contemporary literature. Beautifully bound hardcover editions, perfect for avid readers and book collectors.',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    category: 'Books',
    brand: 'LitPress',
    images: [
      { url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600', alt: 'Book collection' },
      { url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600', alt: 'Books stacked' },
    ],
    stock: 55,
    ratings: 4.7,
    numReviews: 145,
    tags: ['books', 'novel', 'bestseller'],
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create test user
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'user',
    });

    console.log('👤 Created users');

    // Insert products with generated slugs
    const productsWithSlugs = products.map(p => ({
      ...p,
      slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    }));
    await Product.insertMany(productsWithSlugs);
    console.log(`📦 Inserted ${products.length} products`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('📧 Admin: admin@shopnest.com / admin123');
    console.log('📧 User:  john@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
