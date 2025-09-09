import Background from "../Background/Background";
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { dishes } from "../DishesPage/DishesPage";
import "./RecipePage.css";

function RecipePage() {
  const { id } = useParams();
  const dish = dishes.find(d => d.id === parseInt(id));

  // Scroll to top when component mounts or when recipe changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!dish) return <h2>Recipe not found</h2>;

  return (
    <>
      <Background />
      <div className="recipe">
        <h1>{dish.title}</h1>
        <img src={dish.image} alt={dish.title} />
        <div className="recipe-content">
          <h2>Ingredients (for {
            dish.id === 1 ? '2' : 
            dish.id === 2 ? '4' :
            dish.id === 3 ? '2' :
            dish.id === 4 ? '2-3' :
            dish.id === 5 ? '2' :
            dish.id === 6 ? '10 falafels' :
            dish.id === 7 ? '6 small tacos' :
            dish.id === 8 ? '2-3' : '2'
          } servings)</h2>
          <ul className="ingredients-list">
            {dish.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {dish.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
        <Link to="/">⬅ Back to Home</Link>
      </div>
    </>
  );
}

export default RecipePage;
