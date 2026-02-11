const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Product = require('./src/models/Product');
const connectDB = require('./src/config/db');

dotenv.config();

const users = [
    {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'user123',
        role: 'user',
    },
];

const products = [
    {
        name: 'Wireless Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        description: 'Premium wireless headphones with noise cancellation and superior sound quality.',
        brand: 'AudioTech',
        category: 'Electronics',
        price: 199.99,
        countInStock: 15,
    },
    {
        name: 'Smart Watch',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        description: 'Feature-rich smartwatch with fitness tracking and notifications.',
        brand: 'TechWear',
        category: 'Electronics',
        price: 299.99,
        countInStock: 10,
    },
    {
        name: 'Laptop Backpack',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        description: 'Durable and stylish laptop backpack with multiple compartments.',
        brand: 'TravelPro',
        category: 'Accessories',
        price: 79.99,
        countInStock: 25,
    },
    {
        name: 'Bluetooth Speaker',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
        brand: 'SoundWave',
        category: 'Electronics',
        price: 89.99,
        countInStock: 20,
    },
    {
        name: 'Running Shoes',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        description: 'Lightweight running shoes with excellent cushioning and support.',
        brand: 'SportFit',
        category: 'Sports',
        price: 129.99,
        countInStock: 30,
    },
    {
        name: 'Coffee Maker',
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
        description: 'Programmable coffee maker with thermal carafe and auto-brew feature.',
        brand: 'BrewMaster',
        category: 'Home',
        price: 149.99,
        countInStock: 12,
    },
];

const importData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        // Hash passwords and create users
        const hashedUsers = await Promise.all(
            users.map(async (user) => {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(user.password, salt);
                return { ...user, password: hashedPassword };
            })
        );

        const createdUsers = await User.insertMany(hashedUsers);
        const adminUser = createdUsers[0]._id;

        // Add admin user reference to products
        const sampleProducts = products.map((product) => {
            return { ...product, user: adminUser };
        });

        await Product.insertMany(sampleProducts);

        console.log('Data Imported Successfully!');
        console.log('\nTest Credentials:');
        console.log('Admin - Email: admin@example.com, Password: admin123');
        console.log('User  - Email: john@example.com, Password: user123');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();

        await User.deleteMany();
        await Product.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
