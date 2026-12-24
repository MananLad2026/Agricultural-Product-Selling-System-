const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Product = require("./models/Product");
const User = require("./models/User");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected...");

    // Clear existing collections
    await Product.deleteMany({});
    await User.deleteMany({});

    console.log("🧹 Old data removed");

    // Insert products
    const products = [
      {
        name: "Pineapple",
        category: "Fruit",
        description: "Fresh and juicy pineapples, perfect for juices and desserts.",
        price: 60,
        stock: 50,
        image: "/uploads/pineapple.jpg",
      },
      {
        name: "Rice",
        category: "Grain",
        description: "High-quality long-grain rice, ideal for daily cooking.",
        price: 45,
        stock: 100,
        image: "/uploads/rice.jpg",
      },
      {
        name: "Tomatoes",
        category: "Vegetable",
        description: "Fresh red tomatoes, rich in flavor and nutrients.",
        price: 30,
        stock: 80,
        image: "/uploads/tomatoes.jpg",
      },
      {
        name: "Urea Fertilizer",
        category: "Fertilizer",
        description: "Neem coated urea fertilizer for better crop yield.",
        price: 500,
        stock: 40,
        image: "/uploads/Urea.jpg",
      },
      {
        name: "Watermelon",
        category: "Fruit",
        description: "Sweet and refreshing watermelons for hot summer days.",
        price: 35,
        stock: 60,
        image: "/uploads/watermelon.jpg",
      },
      {
        name: "Wheat Flour",
        category: "Grain",
        description: "Stone-ground wheat flour for soft rotis and breads.",
        price: 55,
        stock: 70,
        image: "/uploads/wheatflour.jpg",
      },
      {
        name: "Mangoes",
        category: "Fruit",
        description: "Juicy and sweet mangoes, the king of fruits.",
        price: 80,
        stock: 90,
        image: "/uploads/mangoes.jpg",
      },
      {
        name: "Organic Seeds",
        category: "Agri Products",
        description: "High-quality organic seeds for sustainable farming.",
        price: 200,
        stock: 30,
        image: "/uploads/seeds.jpg",
      },
    ];

    await Product.insertMany(products);
    console.log("✅ Products seeded");

    // Insert admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin@123", salt);

    const admin = new User({
      name: "Admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      isAdmin: true,
    });

    await admin.save();
    console.log("✅ Admin user created: admin@gmail.com / admin@123");

    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();
