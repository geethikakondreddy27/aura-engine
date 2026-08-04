import mongoose from "mongoose";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";

import connectDB from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();

const TOTAL_PRODUCTS = 50000;
const BATCH_SIZE = 5000;

const categories = [
    "Electronics",
    "Furniture",
    "Groceries",
    "Books",
    "Clothing",
    "Sports",
    "Automotive",
    "Health",
    "Office",
    "Home Appliances"
];

/* ---------------------------------------
   Generate One Product
---------------------------------------- */

const generateProduct = (index) => {

    const cost = Number(
        faker.commerce.price({
            min: 10,
            max: 800,
            dec: 2
        })
    );

    const price = Number(
        (cost + faker.number.float({
            min: 5,
            max: 300,
            fractionDigits: 2
        })).toFixed(2)
    );

    const stockQuantity = faker.number.int({
        min: 0,
        max: 1000
    });

    const reorderLevel = faker.number.int({
        min: 5,
        max: 100
    });

    return {

        productName: faker.commerce.productName(),

        sku: `SKU-${String(index + 1).padStart(6, "0")}`,

        category: faker.helpers.arrayElement(categories),

        price,

        cost,

        stockQuantity,

        reorderLevel,

        lastUpdated: faker.date.recent({
            days: 90
        })
    };
};

/* ---------------------------------------
   Seed Database
---------------------------------------- */

const seedProducts = async () => {

    try {

        await connectDB();

        console.log("🗑 Clearing existing products...");

        await Product.deleteMany({});

        console.log("✅ Existing products removed.");

        const products = [];

        for (let i = 0; i < TOTAL_PRODUCTS; i++) {

            products.push(generateProduct(i));

            if (
                products.length === BATCH_SIZE ||
                i === TOTAL_PRODUCTS - 1
            ) {

                await Product.insertMany(products, {
    ordered: false
});

                console.log(
                    `✅ Inserted ${i + 1} / ${TOTAL_PRODUCTS} products`
                );

                products.length = 0;
            }
        }
        console.log("\n🎉 Database seeding completed successfully.");
        console.log(`📦 Total Products Inserted: ${TOTAL_PRODUCTS}`);

        process.exit(0);

    } catch (error) {

        console.error("\n❌ Database seeding failed.");
        console.error(error);

        process.exit(1);

    } finally {

        await mongoose.connection.close();

        console.log("🔌 MongoDB connection closed.");

    }
};

seedProducts();
