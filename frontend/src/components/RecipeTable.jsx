import React, { useState, useEffect } from "react";
import { Search } from "lucide-react"; // ✅ install lucide-react for icons
import api from "../api/api";
import RatingStars from "./RatingStars";
import RecipeDrawer from "./RecipeDrawer";

const RecipeTable = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    api.get(`?page=${page}&limit=${limit}&search=${debouncedSearch}`).then((res) => {
      setRecipes(res.data.data);
      setTotal(res.data.total);
      setLoading(false);
    });
  }, [page, limit, debouncedSearch]);

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-1/3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <select
            value={limit}
            onChange={(e) => setLimit(parseInt(e.target.value))}
            className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400"
          >
            {[15, 20, 30, 50].map((val) => (
              <option key={val} value={val}>
                {val} per page
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full border-collapse">
            <thead className="bg-gradient-to-r from-blue-100 to-blue-200">
              <tr>
                <th className="border px-4 py-3 text-left font-semibold text-gray-700">
                  Title
                </th>
                <th className="border px-4 py-3">Cuisine</th>
                <th className="border px-4 py-3">Rating</th>
                <th className="border px-4 py-3">Total Time</th>
                <th className="border px-4 py-3">Serves</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan="5" className="p-4 text-center text-gray-400">
                      Loading recipes...
                    </td>
                  </tr>
                ))
              ) : recipes.length > 0 ? (
                recipes.map((r) =>{
    console.log("Recipe rating:", r.rating); // ✅ Add here, before returning <tr>

    return (
                  <tr
                    key={r._id}
                    className={`cursor-pointer transition ${
                      selectedRecipe?._id === r._id
                        ? "bg-blue-100"
                        : "hover:bg-blue-50"
                    }`}
                    onClick={() => setSelectedRecipe(r)}
                  >
                    <td className="border px-4 py-3 font-medium">{r.title}</td>
                    <td className="border px-4 py-3">{r.cuisine}</td>
                    <td className="border px-4 py-3">
                    
   <RatingStars rating={parseFloat(r.rating) || 0} />

                    </td>
                    <td className="border px-4 py-3">{r.total_time} mins</td>
                    <td className="border px-4 py-3">{r.serves}</td>
                  </tr>
                );
              })
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    🍽️ No recipes found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <button
            className="px-5 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ⬅ Prev
          </button>
          <span className="text-gray-600">
            Page <b>{page}</b> of {Math.ceil(total / limit)}
          </span>
          <button
            className="px-5 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 disabled:opacity-50"
            disabled={page * limit >= total}
            onClick={() => setPage(page + 1)}
          >
            Next ➡
          </button>
        </div>
      </div>

      {/* Drawer */}
      <RecipeDrawer
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
};

export default RecipeTable;
