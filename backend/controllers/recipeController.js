import Recipe from "../models/Recipe.js";

// ✅ GET /api/recipes (Paginated & Sorted)
export const getRecipes = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";

    let filter = {};
    if (search) {
      filter.title = { $regex: search, $options: "i" }; // case-insensitive match
    }

    const total = await Recipe.countDocuments(filter);
    const recipes = await Recipe.find(filter)
      .sort({ rating: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ page, limit, total, data: recipes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET /api/recipes/search
export const searchRecipes = async (req, res) => {
  try {
    const { calories, title, cuisine, total_time, rating } = req.query;
    let filter = {};

    // title partial match
    if (title) filter.title = { $regex: title, $options: "i" };
    if (cuisine) filter.cuisine = cuisine;

    // rating comparison
    if (rating) {
      const operator = rating.slice(0, 2).match(/>=|<=|=|>|</);
      const value = parseFloat(rating.replace(/[<>=]/g, ""));
      if (operator) {
        if (operator.includes(">")) filter.rating = { $gte: value };
        if (operator.includes("<")) filter.rating = { $lte: value };
      } else filter.rating = value;
    }

    // total_time comparison
    if (total_time) {
      const operator = total_time.slice(0, 2).match(/>=|<=|=|>|</);
      const value = parseFloat(total_time.replace(/[<>=]/g, ""));
      if (operator) {
        if (operator.includes(">")) filter.total_time = { $gte: value };
        if (operator.includes("<")) filter.total_time = { $lte: value };
      } else filter.total_time = value;
    }

    // calories filter inside nutrients
    if (calories) {
      const operator = calories.slice(0, 2).match(/>=|<=|=|>|</);
      const value = parseFloat(calories.replace(/[<>=]/g, ""));
      if (operator) {
        if (operator.includes(">"))
          filter["nutrients.calories"] = { $gte: value };
        if (operator.includes("<"))
          filter["nutrients.calories"] = { $lte: value };
      } else filter["nutrients.calories"] = value;
    }

    const recipes = await Recipe.find(filter);
    res.json({ data: recipes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
