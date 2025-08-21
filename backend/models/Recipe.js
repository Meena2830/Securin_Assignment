import mongoose from "mongoose";

// Schema for recipe
const RecipeSchema = new mongoose.Schema(
  {
    cuisine: { type: String },
    title: { type: String, required: true },
    rating: { type: Number },
    prep_time: { type: Number },
    cook_time: { type: Number },
    total_time: { type: Number },
    description: { type: String },
    nutrients: { type: Object }, // JSON object
    serves: { type: String },
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", RecipeSchema);

export default Recipe;
