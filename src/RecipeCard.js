import React from 'react';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <img 
        src={recipe.image} 
        alt={recipe.title} 
        className="recipe-image" 
      />
      <div className="recipe-title">{recipe.title}</div>
      <div className={`difficulty ${recipe.difficulty}`}>
        {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
      </div>
      <div className="recipe-time">
        ⏱️ Prep time: {recipe.prepTime} | Cook time: {recipe.cookTime}
      </div>
      
      <div className="recipe-ingredients">
        <h3>Ingredients:</h3>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>
      
      <div className="recipe-instructions">
        <h3>Instructions:</h3>
        <ol>
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeCard;
