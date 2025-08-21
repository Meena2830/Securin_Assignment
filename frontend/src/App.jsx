import React from "react";
import RecipeTable from "./components/RecipeTable";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 p-6">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-orange-600 drop-shadow-md">
          🍲 Recipe Explorer
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Discover, search, and explore delicious recipes
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <RecipeTable />
      </main>

      {/* Footer */}
      <footer className="text-center mt-10 text-gray-500 text-sm">
        Made with ❤️ by Meena
      </footer>
    </div>
  );
}

export default App;
