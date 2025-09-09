import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Background from "../Background/Background";
import { useSearch } from "../../contexts/SearchContext";
import "./DishesPage.css";
import carbonaraImg from "../../assets/carbonara.jpg";
import soupImg from "../../assets/vegetable-soup.jpg";
import avocadoPestoImg from "../../assets/Avocado_Pesto.jpg";
import sweetPotatoCurryImg from "../../assets/sweetpotato-chickpeacurry.jpg";
import mushroomRisottoImg from "../../assets/mushroom-risotto.jpg";
import falafelPitaImg from "../../assets/Falafel.jpg";
import koreanBBQTacosImg from "../../assets/KoreanBBQ-Tacos.jpg";
import thaiCoconutSoupImg from "../../assets/Tom-kha-gai.jpg";

const dishes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    image: carbonaraImg,
    ingredients: [
      "200g (7 oz) spaghetti (or rigatoni)",
      "100g (3.5 oz) guanciale (Italian cured pork cheek) → if not available, pancetta (last resort: good quality bacon)",
      "2 large egg yolks + 1 whole egg",
      "50g (1.7 oz) Pecorino Romano cheese (grated) → if not available, Parmigiano Reggiano",
      "Salt (for pasta water only)",
      "Black pepper (freshly ground, lots of it)"
    ],
    instructions: [
      "Boil the Pasta Water: Bring a large pot of water to boil. Add a generous handful of salt (like sea-salty). Keep it boiling while preparing other steps.",
      "Prepare the Guanciale: Cut guanciale into small strips or cubes. Put it in a cold pan (no oil needed, it will release fat). Heat slowly over medium-low until it becomes golden, crispy, and the fat renders out. Turn off heat, but keep the fat in the pan (liquid gold!).",
      "Cook the Pasta: Add spaghetti to the boiling salted water. Cook until just al dente (slightly firm, not mushy). Before draining, save 1 cup of pasta water.",
      "Make the Egg-Cheese Cream: In a bowl, whisk together: 2 egg yolks + 1 whole egg, grated Pecorino Romano, generous freshly ground black pepper. It should look like a thick, creamy paste.",
      "Combine Everything: Drain pasta (don't rinse). Add pasta to the pan with guanciale + fat (heat off or very low — eggs must not scramble). Toss well so spaghetti is coated in the fat.",
      "Add Egg Mixture: Remove pan from heat completely. Pour in the egg-cheese mixture. Quickly toss/stir pasta continuously → the heat from pasta + fat will gently cook the eggs into a silky sauce. If too thick, add little splashes of reserved pasta water until creamy.",
      "Serve Immediately: Plate the pasta. Sprinkle extra Pecorino Romano. Add lots of black pepper on top."
    ]
  },
  {
    id: 2,
    title: "Vegetable Soup",
    image: soupImg,
    ingredients: [
      "2 tbsp olive oil",
      "1 medium onion, chopped",
      "2 garlic cloves, minced",
      "2 medium carrots, diced",
      "2 celery stalks, diced",
      "1 medium potato, peeled & diced",
      "1 zucchini, diced",
      "1 cup green beans, trimmed & chopped",
      "1 can (400g / 14 oz) diced tomatoes (or 3 fresh tomatoes, peeled & chopped)",
      "5 cups (1.2 L) vegetable broth (or water + bouillon)",
      "1 tsp dried thyme (or oregano / mixed herbs)",
      "1 bay leaf",
      "Salt & black pepper (to taste)",
      "Fresh parsley (for garnish)",
      "(Optional: 1 cup shredded cabbage, spinach, or peas for extra greens)"
    ],
    instructions: [
      "Prepare Vegetables: Wash and chop all vegetables into bite-sized pieces.",
      "Sauté the Base (Flavor Foundation): Heat olive oil in a large pot over medium heat. Add onion, carrot, and celery → cook ~5 min until softened. Add garlic → cook 1 more minute (don't burn it).",
      "Add Remaining Vegetables: Stir in potato, zucchini, and green beans. Cook for 2–3 minutes, letting them absorb flavor.",
      "Add Tomatoes & Broth: Pour in canned tomatoes with juice. Add vegetable broth. Stir in thyme + bay leaf. Season lightly with salt & pepper.",
      "Simmer: Bring to a boil, then reduce to low heat. Cover and simmer 20–25 minutes, until potatoes and carrots are tender.",
      "Finish & Adjust: Taste and adjust seasoning (more salt, pepper, herbs if needed). If using spinach, peas, or cabbage, add in last 5 minutes so they stay fresh.",
      "Serve: Ladle into bowls. Garnish with fresh parsley and (optional) a squeeze of lemon. Serve with crusty bread."
    ]
  },
  {
    id: 3,
    title: "🥑 Avocado Pesto Pasta",
    image: avocadoPestoImg,
    ingredients: [
      "200g spaghetti",
      "1 ripe avocado",
      "1 cup fresh basil leaves",
      "2 cloves garlic",
      "2 tbsp pine nuts (or walnuts/almonds)",
      "Juice of ½ lemon",
      "2–3 tbsp olive oil",
      "2 tbsp Parmesan (optional)",
      "Salt & pepper (to taste)"
    ],
    instructions: [
      "Cook spaghetti in salted water until al dente. Save ½ cup pasta water before draining.",
      "In a blender: avocado + basil + garlic + lemon juice + nuts + olive oil + Parmesan. Blend until smooth.",
      "Add a splash of pasta water to loosen the sauce.",
      "Toss spaghetti with avocado pesto.",
      "Serve immediately, topped with extra Parmesan & black pepper."
    ]
  },
  {
    id: 4,
    title: "🍠 Sweet Potato & Chickpea Curry",
    image: sweetPotatoCurryImg,
    ingredients: [
      "2 medium sweet potatoes, diced",
      "1 can chickpeas, drained",
      "1 onion, chopped",
      "2 garlic cloves, minced",
      "1 tbsp curry powder (or paste)",
      "1 tsp turmeric",
      "1 tsp cumin",
      "1 can (400ml) coconut milk",
      "1 cup vegetable broth",
      "2 tbsp olive oil",
      "Salt & pepper",
      "Fresh cilantro (for garnish)"
    ],
    instructions: [
      "Roast sweet potato cubes with olive oil, salt, and pepper for 20 min at 200°C (optional, adds flavor).",
      "In a pot, sauté onion & garlic until golden.",
      "Stir in curry powder, turmeric, and cumin. Cook 1 min.",
      "Add roasted sweet potatoes + chickpeas.",
      "Pour in coconut milk + vegetable broth.",
      "Simmer for 15–20 min until thick and creamy.",
      "Garnish with cilantro, serve with rice or naan."
    ]
  },
  {
    id: 5,
    title: "🍄 Mushroom Risotto with Truffle Oil",
    image: mushroomRisottoImg,
    ingredients: [
      "1 cup Arborio rice",
      "200g mushrooms (mixed if possible), sliced",
      "1 onion, finely chopped",
      "2 garlic cloves, minced",
      "4 cups vegetable or chicken broth (warm)",
      "½ cup white wine (optional)",
      "2 tbsp olive oil",
      "2 tbsp butter",
      "½ cup grated Parmesan",
      "Drizzle of truffle oil",
      "Salt & pepper"
    ],
    instructions: [
      "Heat olive oil + 1 tbsp butter in pan. Add onion & garlic → cook until soft.",
      "Add mushrooms, cook until browned. Remove half for garnish.",
      "Stir in rice, cook 1 min (until slightly translucent).",
      "Add wine (if using), stir until absorbed.",
      "Add 1 ladle of warm broth, stir until absorbed. Repeat (ladle by ladle) until rice is creamy and al dente (18–20 min).",
      "Stir in remaining butter + Parmesan. Adjust seasoning.",
      "Serve topped with reserved mushrooms + drizzle of truffle oil."
    ]
  },
  {
    id: 6,
    title: "🥙 Falafel-Stuffed Pita Pockets",
    image: falafelPitaImg,
    ingredients: [
      "1 can chickpeas, drained & rinsed",
      "½ onion, chopped",
      "3 garlic cloves",
      "½ cup fresh parsley or cilantro",
      "1 tsp cumin",
      "1 tsp coriander powder",
      "2 tbsp flour (or chickpea flour)",
      "Salt & pepper",
      "Oil (for frying)",
      "Pita bread",
      "Toppings: tahini sauce, cucumber, tomato, lettuce"
    ],
    instructions: [
      "In blender: chickpeas + onion + garlic + parsley + spices + flour. Blend until coarse paste.",
      "Form small balls/patties.",
      "Fry in oil until golden & crispy (or bake at 200°C for 20–25 min).",
      "Warm pita bread, cut open.",
      "Stuff with falafel + fresh veggies + drizzle of tahini sauce."
    ]
  },
  {
    id: 7,
    title: "🌮 Korean BBQ Tacos",
    image: koreanBBQTacosImg,
    ingredients: [
      "300g beef or chicken (thinly sliced)",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tbsp gochujang (Korean chili paste)",
      "1 tbsp honey or sugar",
      "2 garlic cloves, minced",
      "1 tsp ginger, grated",
      "6 small tortillas",
      "Kimchi (for topping)",
      "Sesame seeds + green onion (garnish)"
    ],
    instructions: [
      "Mix soy sauce, sesame oil, gochujang, honey, garlic, ginger → marinade.",
      "Add beef/chicken, marinate 30 min.",
      "Stir-fry meat on high heat until cooked.",
      "Warm tortillas.",
      "Assemble: tortilla + meat + kimchi.",
      "Sprinkle sesame seeds & green onion."
    ]
  },
  {
    id: 8,
    title: "🍵 Thai Coconut Soup (Tom Kha Gai)",
    image: thaiCoconutSoupImg,
    ingredients: [
      "1 can (400ml) coconut milk",
      "2 cups chicken broth (or veg broth for vegetarian)",
      "200g chicken breast (thinly sliced) or tofu",
      "4–5 slices galangal (or ginger)",
      "2 stalks lemongrass (cut & smashed)",
      "4 kaffir lime leaves (or lime zest if unavailable)",
      "150g mushrooms, sliced",
      "2 tbsp fish sauce (or soy sauce for veg)",
      "Juice of 1 lime",
      "1–2 Thai chilies (or red chili)",
      "Fresh cilantro (for garnish)"
    ],
    instructions: [
      "In pot: simmer chicken broth + coconut milk.",
      "Add galangal, lemongrass, lime leaves. Simmer 10 min for flavor.",
      "Add chicken/tofu + mushrooms. Cook until chicken done (~7–10 min).",
      "Stir in fish sauce + lime juice.",
      "Add chili for spice.",
      "Serve hot, garnished with cilantro."
    ]
  }
];

function DishesPage() {
  const { searchTerm, isSearchActive, setIsSearchActive } = useSearch();
  const [filteredDishes, setFilteredDishes] = useState(dishes);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter dishes based on search term
  useEffect(() => {
    if (isSearchActive && searchTerm) {
      const filtered = dishes.filter(dish =>
        dish.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredDishes(filtered);
    } else {
      setFilteredDishes(dishes);
    }
  }, [searchTerm, isSearchActive]);

  const clearSearch = () => {
    setIsSearchActive(false);
    setFilteredDishes(dishes);
  };

  return (
    <>
      <Background />
      <div className="dishes-page">
        {isSearchActive && searchTerm && (
          <div className="search-results-header">
            <h1>Search Results for "{searchTerm}"</h1>
            <p>Found {filteredDishes.length} recipe(s)</p>
            <button onClick={clearSearch} className="clear-search-btn">
              Show All Recipes
            </button>
          </div>
        )}
        
        {!isSearchActive && (
          <>
            <h1>Our Delicious Dishes</h1>
            <p>Explore our collection of amazing recipes</p>
          </>
        )}
        
        <div className="dish-list">
          {filteredDishes.length > 0 ? (
            filteredDishes.map(dish => (
              <div key={dish.id} className="dish-card">
                <img src={dish.image} alt={dish.title} />
                <h2>{dish.title}</h2>
                <Link to={`/recipe/${dish.id}`}>View Recipe</Link>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>No recipes found for "{searchTerm}"</h3>
              <p>Try searching for something else or browse all our recipes.</p>
              <button onClick={clearSearch} className="clear-search-btn">
                Show All Recipes
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default DishesPage;
export { dishes };
