import React from "react";
import { X } from "lucide-react"; // clean icon for close button

const RecipeDrawer = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 flex justify-end bg-black/40 z-50">
      {/* Drawer */}
      <div className="w-full max-w-md h-full bg-white shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-bold text-gray-800">{recipe.title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Cuisine & Description */}
        <div className="mb-4">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full">
            {recipe.cuisine}
          </span>
          <p className="mt-3 text-gray-700 leading-relaxed">
            {recipe.description}
          </p>
        </div>

        {/* Time Info */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 p-3 rounded-xl text-center shadow-sm">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-lg font-semibold text-gray-800">
              {recipe.total_time} mins
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl text-center shadow-sm">
            <p className="text-sm text-gray-500">Prep</p>
            <p className="text-lg font-semibold text-gray-800">
              {recipe.prep_time} mins
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl text-center shadow-sm">
            <p className="text-sm text-gray-500">Cook</p>
            <p className="text-lg font-semibold text-gray-800">
              {recipe.cook_time} mins
            </p>
          </div>
        </div>

        {/* Nutrition Table */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Nutrition</h3>
        <div className="overflow-hidden rounded-xl border shadow-sm">
          <table className="w-full text-sm">
            <tbody>
              {Object.entries(recipe.nutrients || {}).map(([key, val]) => (
                <tr key={key} className="even:bg-gray-50">
                  <td className="px-4 py-2 font-medium text-gray-600 capitalize">
                    {key}
                  </td>
                  <td className="px-4 py-2 text-gray-800">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecipeDrawer;
