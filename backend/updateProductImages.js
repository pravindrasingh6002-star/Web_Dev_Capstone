
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const images = {
    "Wireless Headphones":
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85",
    
    
    "Running Shoes":
    "https://images.unsplash.com/photo-1637437757614-6491c8e915b5?auto=format&fit=crop&w=800&q=85",

    "Smart Watch":
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
    
    "Travel Backpack":
    "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=800&q=85",

    "Laptop":
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85",

    "Smartphone":
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85",

    "Digital Camera":
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85",

    "Mechanical Keyboard":
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85",

    "Gaming Mouse":
        "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=85",

    "Classic White T-Shirt":
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",

    "Casual Hoodie":
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",

    "Denim Jeans":
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85",

    "Running Sneakers":
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",

    "Classic Casual Shoes":
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85",

    "Leather Backpack":
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",

    "Classic Sunglasses":
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85",

    "Analog Wrist Watch":
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=85",

    "Desk Lamp":
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",

    "Water Bottle":
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",

    "Coffee Mug":
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85",

    "Wireless Earbuds":
        "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85",

    "Travel Duffel Bag":
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",

    "Bluetooth Speaker":
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85"
};

async function updateImages() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");
        console.log("Database:", mongoose.connection.name);

        let updatedCount = 0;
        let notFoundCount = 0;

        // Update images for existing products
        for (const [name, imageUrl] of Object.entries(images)) {
            const result = await Product.updateOne(
                { name: name },
                { $set: { image: imageUrl } }
            );

            if (result.matchedCount > 0) {
                console.log(`Image updated: ${name}`);
                updatedCount++;
            } else {
                console.log(`Product not found: ${name}`);
                notFoundCount++;
            }
        }

        // Find Bluetooth Speaker
        const speaker = await Product.findOne({
            name: /bluetooth speaker/i
        });

        // Update speaker or add it if missing
        if (speaker) {
            speaker.image = images["Bluetooth Speaker"];
            await speaker.save();

            console.log("Bluetooth Speaker image updated!");
        } else {
            await Product.create({
                name: "Bluetooth Speaker",
                description: "Portable wireless speaker with clear audio and rich sound.",
                price: 1999,
                category: "Electronics",
                image: images["Bluetooth Speaker"],
                stock: 10,
                brand: "SoundMax"
            });

            console.log("Bluetooth Speaker added successfully!");
        }

        console.log("\n=================================");
        console.log("PRODUCT IMAGE UPDATE COMPLETED");
        console.log("=================================");
        console.log("Images updated:", updatedCount);
        console.log("Products not found:", notFoundCount);

        const totalProducts = await Product.countDocuments();

        console.log("Total products in database:", totalProducts);

    } catch (error) {
        console.error("Update Failed:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("MongoDB Disconnected.");
    }
}

updateImages();
