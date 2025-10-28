import React, { useState } from "react";

const vegetarianRecipes = [
  {
    id: 1,
    name: "Tomato Paneer Curry",
    image:
      "https://www.vegrecipesofindia.com/wp-content/uploads/2018/10/paneer-masala-recipe-1.jpg",
    ingredients: ["Paneer", "Tomato", "Onion", "Spices"],
    instructions:
      "Sauté onion, tomato, and spices. Add paneer cubes and simmer until gravy thickens.",
  },
  {
    id: 2,
    name: "Vegetable Pulao",
    image:
      "https://www.vegrecipesofindia.com/wp-content/uploads/2013/02/vegetable-pulao-1a.jpg",
    ingredients: ["Rice", "Mixed Vegetables", "Ghee", "Spices"],
    instructions:
      "Cook basmati rice with sautéed vegetables, ghee, and garam masala until fragrant.",
  },
  {
    id: 3,
    name: "Masala Dosa",
    image:
      "https://www.vegrecipesofindia.com/wp-content/uploads/2018/11/masala-dosa-recipe-1.jpg",
    ingredients: ["Rice", "Urad dal", "Potato", "Onion", "Chutney"],
    instructions:
      "Make dosa batter with rice and dal. Spread on tawa, stuff with spiced potato masala, and serve with chutney.",
  },
  {
    id: 4,
    name: "Aloo Gobi",
    image:
      "https://www.vegrecipesofindia.com/wp-content/uploads/2021/07/aloo-gobi-recipe-1.jpg",
    ingredients: ["Potato", "Cauliflower", "Spices"],
    instructions:
      "Sauté cauliflower and potatoes with onion, tomato, and spices until soft and aromatic.",
  },
  {
    id: 5,
    name: "Veg Upma",
    image:
      "https://www.vegrecipesofindia.com/wp-content/uploads/2022/06/upma-recipe-1.jpg",
    ingredients: ["Rava", "Vegetables", "Ghee", "Mustard Seeds"],
    instructions:
      "Roast rava, sauté veggies in ghee, add water, and mix until thick. Garnish with coriander.",
  },
];

function App() {
  const [ingredient, setIngredient] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleSearch = () => {
    const results = vegetarianRecipes.filter((recipe) =>
      recipe.ingredients.some((ing) =>
        ing.toLowerCase().includes(ingredient.toLowerCase())
      )
    );
    setFilteredRecipes(results);
  };

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-orange-600 mb-6">
        🍲 Recipe Ideas Finder
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter an ingredient..."
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          className="px-3 py-2 border rounded-lg w-60"
        />
        <button
          onClick={handleSearch}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
        >
          Find Recipes
        </button>
      </div>

      {filteredRecipes.length === 0 ? (
        <p className="text-gray-500">
          No recipes found. Try “paneer” or “rice”.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white p-4 rounded-xl shadow-md text-center"
            >
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h2 className="font-semibold text-lg text-orange-700">
                {recipe.name}
              </h2>
              <button
                onClick={() => setSelectedRecipe(recipe)}
                className="mt-3 text-orange-600 hover:underline"
              >
                View Recipe →
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h2 className="text-2xl font-bold text-orange-600 mb-2">
              {selectedRecipe.name}
            </h2>
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold">Ingredients:</h3>
            <ul className="list-disc list-inside mb-3 text-gray-700">
              {selectedRecipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
            <h3 className="font-semibold">Instructions:</h3>
            <p className="text-gray-700 mb-4">{selectedRecipe.instructions}</p>
            <button
              onClick={() => setSelectedRecipe(null)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
