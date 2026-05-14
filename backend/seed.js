const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env'), override: true });

const { sequelize, Product, User, Order } = require('./models');

const products = [
  { name: 'AirPods Pro', description: 'Active noise cancellation for immersive sound.', price: 249, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80', stock: 10, rating: 4.5 },
  { name: 'iPhone 13', description: 'A15 Bionic chip for lightning-fast performance.', price: 799, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80', stock: 5, rating: 4.8 },
  { name: 'Sony WH-1000XM4', description: 'Industry-leading noise canceling overhead headphones.', price: 348, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80', stock: 15, rating: 4.7 },
  { name: 'Logitech G Pro X Superlight', description: 'Ultra-lightweight wireless gaming mouse.', price: 149, category: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1527814050087-379381547969?w=500&q=80', stock: 20, rating: 4.6 },
  { name: 'Samsung Galaxy S22 Ultra', description: 'Epic standard for smartphone experiences.', price: 1199, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80', stock: 8, rating: 4.5 },
  { name: 'Nintendo Switch OLED', description: 'Play at home or on the go with a vibrant OLED screen.', price: 349, category: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&q=80', stock: 12, rating: 4.8 },
  { name: 'MacBook Air M2', description: 'Supercharged by M2, remarkably thin and fast.', price: 1199, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80', stock: 6, rating: 4.9 },
  { name: 'Kindle Paperwhite', description: 'Now with a 6.8" display and adjustable warm light.', price: 139, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=500&q=80', stock: 25, rating: 4.7 },
  { name: 'Echo Dot (4th Gen)', description: 'Smart speaker with Alexa and premium sound.', price: 49, category: 'Smart Home', imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&q=80', stock: 50, rating: 4.4 },
  { name: 'Dyson V15 Detect', description: 'Laser reveals microscopic dust on hard floors.', price: 699, category: 'Home', imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&q=80', stock: 4, rating: 4.8 }
];

const seedData = async () => {
  try {
    await sequelize.sync({ force: true });
    await Product.bulkCreate(products);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
