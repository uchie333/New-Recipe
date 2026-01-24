import React from 'react';

const RecipeCard = ({ recipe, onClick, style }) => {
  return (
    <div className="recipe-card" onClick={onClick} style={style}>
      <img 
        src={recipe.image} 
        alt={recipe.title} 
        className="recipe-image" 
      />
      <div className="recipe-title">{recipe.title}</div>
      <div className="recipe-meta">
        <div className={`difficulty ${recipe.difficulty}`}>
          {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
        </div>
        <div className="recipe-time">
          ⏱️ {recipe.prepTime} | {recipe.cookTime}
        </div>
        <div className="recipe-cuisine">
          🌍 {recipe.cuisine.charAt(0).toUpperCase() + recipe.cuisine.slice(1)}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
