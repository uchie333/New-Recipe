import React from 'react';
import RecipeCard from './RecipeCard';
import './styles.css';
import spaghettiImage from './Images/spaghetti.jpg';
import chickenImage from './Images/chicken.jpg';
import chocolateImage from './Images/chocolate.jpg';

const recipes = [
  {
    title: "Spaghetti Carbonara",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "20 minutes",
    image: spaghettiImage,
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale",
      "4 large eggs",
      "100g Parmesan cheese, grated",
      "Black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente",
      "While pasta cooks, crisp pancetta in a large pan",
      "Beat eggs with Parmesan and black pepper",
      "Drain pasta, reserving 1 cup pasta water",
      "Mix hot pasta with pancetta, then add egg mixture",
      "Toss quickly, adding pasta water as needed",
      "Serve immediately with extra Parmesan"
    ]
  },
  {
    title: "Chicken Stir Fry",
    difficulty: "medium",
    prepTime: "15 minutes",
    cookTime: "15 minutes",
    image: chickenImage,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 onion, sliced",
      "3 cloves garlic, minced",
      "2 tbsp soy sauce",
      "1 tbsp oyster sauce",
      "1 tsp sesame oil",
      "Vegetable oil for cooking"
    ],
    instructions: [
      "Heat oil in a wok or large pan over high heat",
      "Cook chicken until golden and cooked through",
      "Add garlic and stir for 30 seconds",
      "Add vegetables and stir-fry for 3-4 minutes",
      "Mix soy sauce, oyster sauce, and sesame oil",
      "Pour sauce over stir fry and toss to combine",
      "Serve hot with rice or noodles"
    ]
  },
  {
    title: "Chocolate Chip Cookies",
    difficulty: "easy",
    prepTime: "15 minutes",
    cookTime: "12 minutes",
    image: chocolateImage,
    ingredients: [
      "2¼ cups all-purpose flour",
      "1 tsp baking soda",
      "1 tsp salt",
      "1 cup butter, softened",
      "¾ cup granulated sugar",
      "¾ cup brown sugar",
      "2 large eggs",
      "2 tsp vanilla extract",
      "2 cups chocolate chips"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C)",
      "Mix flour, baking soda, and salt in a bowl",
      "Cream butter and sugars until fluffy",
      "Beat in eggs and vanilla",
      "Gradually blend in flour mixture",
      "Stir in chocolate chips",
      "Drop rounded tablespoons onto baking sheets",
      "Bake for 9-11 minutes until golden brown",
      "Cool on baking sheet for 2 minutes before transferring"
    ]
  }
];

function App() {
  return (
    <div className="container">
      <h1>🍳 Recipe Collection</h1>
      <p className="subtitle">Delicious recipes for every occasion!</p>
      
      <div className="recipe-grid">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
