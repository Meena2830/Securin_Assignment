// import fs from "fs";
// import dotenv from "dotenv";
// import connectDB from "../config/db.js";
// import Recipe from "../models/Recipe.js";

// dotenv.config();

// const seedData = async () => {
//   try {
//     await connectDB();

//     const rawData = fs.readFileSync("./data/US_recipes.json");
//     const recipes = JSON.parse(rawData);

//     // Clear DB
//     await Recipe.deleteMany();

//     // Insert with NaN handling
//     const formatted = recipes.map((r) => ({
//       cuisine: r.cuisine || null,
//       title: r.title,
//       rating: isNaN(r.rating) ? null : r.rating,
//       prep_time: isNaN(r.prep_time) ? null : r.prep_time,
//       cook_time: isNaN(r.cook_time) ? null : r.cook_time,
//       total_time: isNaN(r.total_time) ? null : r.total_time,
//       description: r.description || "",
//       nutrients: r.nutrients || {},
//       serves: r.serves || "",
//     }));

//     await Recipe.insertMany(formatted);
//     console.log("✅ Data Seeded!");
//     process.exit();
//   } catch (error) {
//     console.error(error);
//     process.exit(1);
//   }
// };

// seedData();
import fs from "fs";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Recipe from "../models/Recipe.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Read + fix NaN in JSON
   // Parse JSON
const rawData = fs.readFileSync("./data/US_recipes.json", "utf-8");
const cleaned = rawData.replace(/\bNaN\b/g, "null");
const parsed = JSON.parse(cleaned);

// Convert object with numeric keys -> array
const recipes = Array.isArray(parsed) ? parsed : Object.values(parsed);

if (!Array.isArray(recipes)) {
  throw new Error("❌ JSON does not contain an array of recipes");
}



    // Clear DB
    await Recipe.deleteMany();

    // Format data
    // Format data
const formatted = recipes
  .filter((r) => r.title && r.title.trim() !== "") // only keep recipes with titles
  .map((r) => ({
    cuisine: r.cuisine || null,
    title: r.title,
    rating: isNaN(r.rating) ? null : r.rating,
    prep_time: isNaN(r.prep_time) ? null : r.prep_time,
    cook_time: isNaN(r.cook_time) ? null : r.cook_time,
    total_time: isNaN(r.total_time) ? null : r.total_time,
    description: r.description || "",
    nutrients: r.nutrients || {},
    serves: r.serves || "",
  }));

console.log(`📊 Ready to insert ${formatted.length} recipes`);


    await Recipe.insertMany(formatted);
    console.log("✅ Data Seeded!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
