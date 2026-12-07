import "../config/loadEnv.js";
import mongoose from "mongoose";
import { CATEGORIES, FOODS, foodImageUrl } from "../../../shared/catalog.js";
import { connectToDatabase } from "../config/db.js";
import { loadConfig } from "../config/env.js";
import { Category } from "../models/Category.js";
import { Product } from "../models/Product.js";

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function seedCatalog() {
  const config = loadConfig();
  await connectToDatabase(config.mongoUri);

  const categoryByName = new Map();
  for (const name of CATEGORIES) {
    const firstFood = FOODS.find((food) => food.category === name);
    const category = await Category.findOneAndUpdate(
      { slug: slugify(name) },
      {
        $setOnInsert: {
          name,
          slug: slugify(name),
          description: `${name} favorites made with love.`,
          imageUrl: foodImageUrl(firstFood.image, 720),
        },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
    categoryByName.set(name, category);
  }

  let insertedProducts = 0;
  for (const food of FOODS) {
    const category = categoryByName.get(food.category);
    const result = await Product.updateOne(
      { category: category._id, name: food.name },
      {
        $setOnInsert: {
          name: food.name,
          description: food.description,
          price: food.price,
          imageUrl: foodImageUrl(food.image, 1200),
          category: category._id,
          isAvailable: true,
          tags: food.tag ? [food.tag] : [],
          tag: food.tag,
          rating: Number(food.rating),
          preparationTimeMinutes: Number.parseInt(food.time, 10),
        },
      },
      { upsert: true },
    );
    insertedProducts += result.upsertedCount;
  }

  console.info(`Catalog seed complete: ${categoryByName.size} categories, ${insertedProducts} new food items.`);
}

seedCatalog()
  .catch((error) => {
    console.error("Could not seed the catalog.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
