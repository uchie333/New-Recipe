import React, { useState, useMemo } from 'react';
import RecipeCard from './RecipeCard';
import './styles.css';
import spaghettiImage from './Images/spaghetti.jpg';
import chickenImage from './Images/chicken.jpg';
import chocolateImage from './Images/chocolate.jpg';
import saladImage from './Images/salad.jpg';
import soupImage from './Images/soup.jpg';
import tacosImage from './Images/tacos.jpg';
import curryImage from './Images/curry.jpg';
import smoothieImage from './Images/smoothie.jpg';
import jollofImage from './Images/jollof.jpg';
import egusiImage from './Images/egusi.jpg';
import suyaImage from './Images/suya.jpg';
import puffImage from './Images/puff.jpg';
import moimoiImage from './Images/moimoi.jpg';
import pizzaImage from './Images/pizza.jpg';
import lasagnaImage from './Images/lasagna.jpg';
import risottoImage from './Images/risotto.jpg';
import tiramisuImage from './Images/tiramisu.jpg';
import bruschettaImage from './Images/bruschetta.jpg';
import ramenImage from './Images/ramen.jpg';
import sushiImage from './Images/sushi.jpg';
import tempuraImage from './Images/tempura.jpg';
import teriyakiImage from './Images/teriyaki.jpg';
import gyozasImage from './Images/gyozas.jpg';
import burgerImage from './Images/burger.jpg';
import pancakesImage from './Images/pancakes.jpg';
import ribsImage from './Images/ribs.jpg';
import macaroniImage from './Images/macaroni.jpg';
import browniesImage from './Images/brownies.jpg';
import enchiladasImage from './Images/enchiladas.jpg';
import quesadillaImage from './Images/quesadilla.jpg';
import nachosImage from './Images/nachos.jpg';
import fajitasImage from './Images/fajitas.jpg';
import moussakaImage from './Images/moussaka.jpg';
import souvlakiImage from './Images/souvlaki.jpg';
import tzatzikiImage from './Images/tzatziki.jpg';
import baklavaImage from './Images/baklava.jpg';

const recipes = [
  {
    title: "Spaghetti Carbonara",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "20 minutes",
    image: spaghettiImage,
    cuisine: "italian",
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
    title: "Margherita Pizza",
    difficulty: "medium",
    prepTime: "2 hours",
    cookTime: "15 minutes",
    image: pizzaImage,
    cuisine: "italian",
    ingredients: [
      "500g pizza dough",
      "200ml tomato sauce",
      "250g mozzarella cheese",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "1 tsp salt",
      "½ tsp black pepper"
    ],
    instructions: [
      "Let pizza dough rise for 1-2 hours",
      "Preheat oven to 475°F (245°C)",
      "Roll out dough to desired thickness",
      "Spread tomato sauce evenly",
      "Add torn mozzarella pieces",
      "Drizzle with olive oil",
      "Bake for 12-15 minutes until crust is golden",
      "Top with fresh basil before serving"
    ]
  },
  {
    title: "Classic Lasagna",
    difficulty: "hard",
    prepTime: "30 minutes",
    cookTime: "1 hour",
    image: lasagnaImage,
    cuisine: "italian",
    ingredients: [
      "12 lasagna noodles",
      "500g ground beef",
      "1 onion, diced",
      "3 cloves garlic",
      "800g tomato sauce",
      "500g ricotta cheese",
      "300g mozzarella",
      "100g Parmesan",
      "2 eggs",
      "Italian herbs"
    ],
    instructions: [
      "Cook lasagna noodles according to package",
      "Brown ground beef with onion and garlic",
      "Add tomato sauce and simmer for 20 minutes",
      "Mix ricotta, eggs, and half the Parmesan",
      "Layer noodles, meat sauce, ricotta mixture, and mozzarella",
      "Repeat layers, ending with mozzarella",
      "Bake at 375°F for 45 minutes",
      "Let rest 10 minutes before serving"
    ]
  },
  {
    title: "Mushroom Risotto",
    difficulty: "medium",
    prepTime: "10 minutes",
    cookTime: "30 minutes",
    image: risottoImage,
    cuisine: "italian",
    ingredients: [
      "300g Arborio rice",
      "500g mixed mushrooms",
      "1 onion, finely chopped",
      "2 cloves garlic",
      "1L vegetable stock",
      "½ cup white wine",
      "½ cup Parmesan",
      "3 tbsp butter",
      "Fresh thyme"
    ],
    instructions: [
      "Heat stock and keep warm",
      "Sauté mushrooms until golden, set aside",
      "Cook onion and garlic until soft",
      "Add rice and toast for 2 minutes",
      "Add wine and stir until absorbed",
      "Add stock one ladle at a time, stirring constantly",
      "Continue for 20 minutes until creamy",
      "Stir in mushrooms, butter, and Parmesan",
      "Season and serve immediately"
    ]
  },
  {
    title: "Tiramisu",
    difficulty: "easy",
    prepTime: "30 minutes",
    cookTime: "0 minutes",
    image: tiramisuImage,
    cuisine: "italian",
    ingredients: [
      "6 egg yolks",
      "¾ cup sugar",
      "1⅓ cups mascarpone",
      "1¾ cups heavy cream",
      "2 cups strong espresso",
      "30 ladyfinger cookies",
      "Cocoa powder",
      "Dark chocolate shavings"
    ],
    instructions: [
      "Whisk egg yolks and sugar until thick",
      "Add mascarpone to yolk mixture",
      "Whip cream to stiff peaks and fold in",
      "Combine espresso and rum in shallow dish",
      "Dip ladyfingers in espresso mixture",
      "Layer in dish with mascarpone mixture",
      "Repeat layers and refrigerate 4 hours",
      "Dust with cocoa before serving"
    ]
  },
  {
    title: "Chicken Stir Fry",
    difficulty: "medium",
    prepTime: "15 minutes",
    cookTime: "15 minutes",
    image: chickenImage,
    cuisine: "japanese",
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
    title: "Tonkotsu Ramen",
    difficulty: "hard",
    prepTime: "8 hours",
    cookTime: "4 hours",
    image: ramenImage,
    cuisine: "japanese",
    ingredients: [
      "1kg pork bones",
      "500g pork belly",
      "4 ramen noodles",
      "2 eggs",
      "4 green onions",
      "2 sheets nori",
      "Bamboo shoots",
      "Corn kernels",
      "Soy sauce",
      "Miso paste"
    ],
    instructions: [
      "Boil pork bones for 8 hours to make broth",
      "Cook pork belly until tender",
      "Prepare soft-boiled eggs (6 minutes)",
      "Cook ramen noodles according to package",
      "Slice pork belly and eggs in half",
      "Assemble bowls with noodles and hot broth",
      "Top with pork, egg, green onions, nori",
      "Add bamboo shoots and corn",
      "Serve immediately while hot"
    ]
  },
  {
    title: "Salmon Sushi Roll",
    difficulty: "medium",
    prepTime: "45 minutes",
    cookTime: "0 minutes",
    image: sushiImage,
    cuisine: "japanese",
    ingredients: [
      "2 cups sushi rice",
      "4 nori sheets",
      "300g fresh salmon",
      "1 cucumber",
      "1 avocado",
      "Rice vinegar",
      "Sugar",
      "Salt",
      "Wasabi",
      "Pickled ginger"
    ],
    instructions: [
      "Cook sushi rice and season with vinegar mixture",
      "Cut salmon into long strips",
      "Slice cucumber and avocado into thin strips",
      "Place nori on bamboo mat",
      "Spread rice evenly over nori",
      "Add salmon, cucumber, and avocado",
      "Roll tightly using bamboo mat",
      "Cut into 8 pieces with wet knife",
      "Serve with wasabi and pickled ginger"
    ]
  },
  {
    title: "Vegetable Tempura",
    difficulty: "medium",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    image: tempuraImage,
    cuisine: "japanese",
    ingredients: [
      "1 cup all-purpose flour",
      "1 cup ice water",
      "1 egg yolk",
      "Sweet potato",
      "Eggplant",
      "Bell peppers",
      "Broccoli florets",
      "Shrimp",
      "Vegetable oil for frying",
      "Tempura dipping sauce"
    ],
    instructions: [
      "Cut vegetables into bite-sized pieces",
      "Heat oil to 350°F (175°C)",
      "Mix flour, ice water, and egg yolk (don't overmix)",
      "Dip vegetables and shrimp in batter",
      "Fry in batches until golden and crispy",
      "Drain on paper towels",
      "Keep warm in oven",
      "Serve immediately with dipping sauce",
      "Best eaten while hot and crispy"
    ]
  },
  {
    title: "Chicken Teriyaki",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "20 minutes",
    image: teriyakiImage,
    cuisine: "japanese",
    ingredients: [
      "4 chicken thighs",
      "¼ cup soy sauce",
      "¼ cup mirin",
      "2 tbsp sugar",
      "1 tbsp sake",
      "1 tsp ginger",
      "2 cloves garlic",
      "Sesame seeds",
      "Green onions",
      "Vegetable oil"
    ],
    instructions: [
      "Score chicken thighs and season with salt",
      "Mix soy sauce, mirin, sugar, and sake for sauce",
      "Heat oil in pan over medium-high heat",
      "Cook chicken skin-side down for 5 minutes",
      "Flip and cook for 5 more minutes",
      "Pour sauce over chicken",
      "Simmer until sauce thickens and glazes chicken",
      "Garnish with sesame seeds and green onions",
      "Serve with steamed rice"
    ]
  },
  {
    title: "Pork Gyoza",
    difficulty: "medium",
    prepTime: "30 minutes",
    cookTime: "10 minutes",
    image: gyozasImage,
    cuisine: "japanese",
    ingredients: [
      "30 gyoza wrappers",
      "300g ground pork",
      "1 cabbage",
      "3 green onions",
      "2 cloves garlic",
      "1 tsp ginger",
      "Soy sauce",
      "Sesame oil",
      "Cornstarch",
      "Water for steaming"
    ],
    instructions: [
      "Finely chop cabbage and salt, let drain",
      "Mix pork with green onions, garlic, ginger",
      "Add drained cabbage and season",
      "Place filling in gyoza wrappers",
      "Pleat edges to seal",
      "Fry bottom until golden",
      "Add water and steam until cooked",
      "Serve with dipping sauce",
      "Best eaten hot and crispy"
    ]
  },
  {
    title: "Chocolate Chip Cookies",
    difficulty: "easy",
    prepTime: "15 minutes",
    cookTime: "12 minutes",
    image: chocolateImage,
    cuisine: "american",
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
  },
  {
    title: "Classic Cheeseburger",
    difficulty: "easy",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    image: burgerImage,
    cuisine: "american",
    ingredients: [
      "1lb ground beef",
      "4 hamburger buns",
      "4 slices cheese",
      "Lettuce leaves",
      "2 tomatoes, sliced",
      "1 onion, sliced",
      "Pickles",
      "Ketchup",
      "Mustard",
      "Salt and pepper"
    ],
    instructions: [
      "Form ground beef into 4 patties",
      "Season with salt and pepper",
      "Heat grill or pan to medium-high heat",
      "Cook patties for 4-5 minutes per side",
      "Add cheese in last minute of cooking",
      "Toast buns on grill",
      "Assemble burgers with desired toppings",
      "Serve immediately with fries"
    ]
  },
  {
    title: "Fluffy Pancakes",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    image: pancakesImage,
    cuisine: "american",
    ingredients: [
      "2 cups all-purpose flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1 tsp salt",
      "2 eggs",
      "1¾ cups milk",
      "¼ cup melted butter",
      "Maple syrup",
      "Butter for serving"
    ],
    instructions: [
      "Mix flour, sugar, baking powder, and salt",
      "Whisk eggs, milk, and melted butter",
      "Combine wet and dry ingredients",
      "Heat griddle to 375°F",
      "Pour ¼ cup batter for each pancake",
      "Cook until bubbles form, then flip",
      "Cook until golden brown",
      "Serve hot with butter and maple syrup"
    ]
  },
  {
    title: "BBQ Pork Ribs",
    difficulty: "medium",
    prepTime: "4 hours",
    cookTime: "3 hours",
    image: ribsImage,
    cuisine: "american",
    ingredients: [
      "2 racks pork ribs",
      "2 cups BBQ sauce",
      "¼ cup brown sugar",
      "2 tbsp paprika",
      "1 tbsp chili powder",
      "1 tsp cumin",
      "Salt and pepper",
      "Apple cider vinegar"
    ],
    instructions: [
      "Remove membrane from ribs",
      "Mix dry rub spices",
      "Coat ribs with spice rub",
      "Refrigerate for 2 hours",
      "Preheat oven to 275°F",
      "Wrap ribs in foil and bake for 2.5 hours",
      "Unwrap and brush with BBQ sauce",
      "Bake for 30 more minutes",
      "Rest 10 minutes before serving"
    ]
  },
  {
    title: "Macaroni and Cheese",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "25 minutes",
    image: macaroniImage,
    cuisine: "american",
    ingredients: [
      "1lb elbow macaroni",
      "4 cups shredded cheddar cheese",
      "2 cups milk",
      "4 tbsp butter",
      "4 tbsp flour",
      "1 tsp mustard powder",
      "½ tsp paprika",
      "Salt and pepper",
      "Breadcrumbs for topping"
    ],
    instructions: [
      "Cook macaroni according to package",
      "Melt butter and whisk in flour",
      "Gradually add milk, whisking constantly",
      "Add cheese and stir until melted",
      "Season with mustard powder and paprika",
      "Combine cheese sauce with macaroni",
      "Top with breadcrumbs",
      "Bake at 350°F for 20 minutes until bubbly"
    ]
  },
  {
    title: "Fudgy Brownies",
    difficulty: "easy",
    prepTime: "15 minutes",
    cookTime: "30 minutes",
    image: browniesImage,
    cuisine: "american",
    ingredients: [
      "1 cup butter",
      "2 cups sugar",
      "4 eggs",
      "¾ cup cocoa powder",
      "1 cup flour",
      "1 tsp baking powder",
      "½ tsp salt",
      "1 tsp vanilla",
      "Chocolate chips (optional)"
    ],
    instructions: [
      "Preheat oven to 350°F",
      "Melt butter and mix with sugar",
      "Beat in eggs one at a time",
      "Add vanilla and mix well",
      "Combine dry ingredients",
      "Gradually add dry to wet mixture",
      "Fold in chocolate chips if using",
      "Pour into greased 9x13 pan",
      "Bake for 25-30 minutes",
      "Cool before cutting"
    ]
  },
  {
    title: "Jollof Rice",
    difficulty: "medium",
    prepTime: "15 minutes",
    cookTime: "45 minutes",
    image: jollofImage,
    cuisine: "nigerian",
    ingredients: [
      "2 cups long-grain parboiled rice",
      "400g tomato paste",
      "400g canned crushed tomatoes",
      "2 red bell peppers, blended",
      "1 onion, blended",
      "3 tbsp vegetable oil",
      "2 cloves garlic, minced",
      "1 tsp thyme",
      "2 bay leaves",
      "1 tbsp curry powder",
      "4 cups chicken stock",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil in a large pot and sauté blended peppers and onions",
      "Add tomato paste and cook for 5 minutes",
      "Add garlic, thyme, bay leaves, and curry powder",
      "Pour in crushed tomatoes and cook for 10 minutes",
      "Add chicken stock and bring to a boil",
      "Rinse rice and add to the pot",
      "Cover and cook on medium heat for 20 minutes",
      "Reduce heat to low and cook for 15 more minutes",
      "Fluff rice with a fork and serve hot"
    ]
  },
  {
    title: "Egusi Soup",
    difficulty: "hard",
    prepTime: "20 minutes",
    cookTime: "40 minutes",
    image: egusiImage,
    cuisine: "nigerian",
    ingredients: [
      "2 cups ground egusi seeds",
      "500g beef or goat meat",
      "200g dried fish",
      "100g crayfish",
      "3 cups pumpkin leaves or spinach",
      "2 onions, chopped",
      "3 tbsp palm oil",
      "2 tbsp ground crayfish",
      "1 tsp scotch bonnet pepper",
      "4 cups stock"
    ],
    instructions: [
      "Boil meat and dried fish until tender",
      "Mix egusi seeds with water to form a paste",
      "Heat palm oil and fry onions until soft",
      "Add egusi paste and fry until it forms curds",
      "Add stock and bring to a boil",
      "Add cooked meat, fish, and crayfish",
      "Simmer for 20 minutes",
      "Add pumpkin leaves and cook for 5 more minutes",
      "Season with salt and pepper",
      "Serve hot with fufu or pounded yam"
    ]
  },
  {
    title: "Suya",
    difficulty: "medium",
    prepTime: "30 minutes",
    cookTime: "15 minutes",
    image: suyaImage,
    cuisine: "nigerian",
    ingredients: [
      "1kg beef or chicken, cut into strips",
      "½ cup suya spice (kuli kuli)",
      "2 tbsp ground ginger",
      "1 tbsp garlic powder",
      "1 tbsp onion powder",
      "1 tsp cayenne pepper",
      "2 tbsp vegetable oil",
      "Salt to taste",
      "Wooden skewers"
    ],
    instructions: [
      "Mix suya spice, ginger, garlic powder, onion powder, and cayenne",
      "Rub spice mixture all over meat strips",
      "Let meat marinate for at least 2 hours",
      "Thread meat onto skewers",
      "Brush with vegetable oil",
      "Grill over medium heat for 10-15 minutes",
      "Turn frequently and brush with more oil",
      "Serve hot with sliced onions and tomatoes"
    ]
  },
  {
    title: "Puff Puff",
    difficulty: "easy",
    prepTime: "2 hours",
    cookTime: "10 minutes",
    image: puffImage,
    cuisine: "nigerian",
    ingredients: [
      "2 cups all-purpose flour",
      "2 tsp active dry yeast",
      "½ cup sugar",
      "1 tsp nutmeg",
      "1 cup warm water",
      "Vegetable oil for frying",
      "Pinch of salt"
    ],
    instructions: [
      "Mix yeast with warm water and let foam for 5 minutes",
      "Combine flour, sugar, nutmeg, and salt in a bowl",
      "Add yeast mixture and mix until smooth",
      "Cover and let rise for 1-2 hours until doubled",
      "Heat oil to 350°F (175°C)",
      "Drop spoonfuls of batter into hot oil",
      "Fry until golden brown on all sides",
      "Drain on paper towels and serve warm"
    ]
  },
  {
    title: "Moi Moi",
    difficulty: "medium",
    prepTime: "4 hours",
    cookTime: "1 hour",
    image: moimoiImage,
    cuisine: "nigerian",
    ingredients: [
      "2 cups black-eyed peas, peeled",
      "1 onion",
      "2 red bell peppers",
      "2 scotch bonnet peppers",
      "100ml vegetable oil",
      "2 bouillon cubes",
      "2 hard-boiled eggs",
      "1 cup warm water",
      "Salt to taste"
    ],
    instructions: [
      "Soak and peel black-eyed peas",
      "Blend peas with onion, peppers, and water until smooth",
      "Add oil, bouillon cubes, and salt",
      "Pour into moi moi containers or banana leaves",
      "Add sliced hard-boiled eggs if desired",
      "Steam for 45-60 minutes until set",
      "Let cool slightly before serving",
      "Serve with jollof rice or garri"
    ]
  },
  {
    title: "Beef Tacos",
    difficulty: "medium",
    prepTime: "15 minutes",
    cookTime: "20 minutes",
    image: tacosImage,
    cuisine: "mexican",
    ingredients: [
      "1 lb ground beef",
      "1 packet taco seasoning",
      "12 taco shells",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1 cup shredded cheese",
      "½ cup sour cream",
      "½ cup salsa",
      "1 avocado, sliced"
    ],
    instructions: [
      "Brown ground beef in a large skillet over medium-high heat",
      "Drain excess fat from the beef",
      "Add taco seasoning and ¾ cup water",
      "Simmer for 5 minutes until thickened",
      "Warm taco shells according to package directions",
      "Fill each shell with seasoned beef",
      "Top with lettuce, tomatoes, and cheese",
      "Add sour cream, salsa, and avocado as desired",
      "Serve immediately with lime wedges"
    ]
  },
  {
    title: "Chicken Enchiladas",
    difficulty: "medium",
    prepTime: "25 minutes",
    cookTime: "30 minutes",
    image: enchiladasImage,
    cuisine: "mexican",
    ingredients: [
      "12 corn tortillas",
      "3 cups shredded chicken",
      "2 cups enchilada sauce",
      "2 cups cheese",
      "1 onion, diced",
      "2 cloves garlic",
      "1 tsp cumin",
      "½ tsp chili powder",
      "Sour cream",
      "Cilantro"
    ],
    instructions: [
      "Cook onion and garlic until soft",
      "Add chicken, cumin, and chili powder",
      "Warm tortillas to make pliable",
      "Fill each tortilla with chicken mixture",
      "Roll up and place in baking dish",
      "Pour enchilada sauce over top",
      "Sprinkle with cheese",
      "Bake at 350°F for 25 minutes",
      "Garnish with sour cream and cilantro"
    ]
  },
  {
    title: "Cheese Quesadilla",
    difficulty: "easy",
    prepTime: "5 minutes",
    cookTime: "10 minutes",
    image: quesadillaImage,
    cuisine: "mexican",
    ingredients: [
      "4 flour tortillas",
      "2 cups shredded cheese",
      "1 bell pepper, sliced",
      "1 onion, sliced",
      "1 jalapeño, sliced",
      "Sour cream",
      "Salsa",
      "Guacamole",
      "Butter or oil"
    ],
    instructions: [
      "Heat butter in large pan over medium heat",
      "Sauté vegetables until soft",
      "Place tortilla in pan",
      "Sprinkle cheese and vegetables on half",
      "Fold tortilla in half",
      "Cook 2-3 minutes per side until golden",
      "Cut into wedges",
      "Serve with sour cream, salsa, and guacamole"
    ]
  },
  {
    title: "Loaded Nachos",
    difficulty: "easy",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    image: nachosImage,
    cuisine: "mexican",
    ingredients: [
      "1 bag tortilla chips",
      "2 cups cheese",
      "1 lb ground beef",
      "1 can black beans",
      "1 jalapeño, sliced",
      "1 tomato, diced",
      "Sour cream",
      "Guacamole",
      "Salsa",
      "Taco seasoning"
    ],
    instructions: [
      "Brown ground beef with taco seasoning",
      "Layer chips on baking sheet",
      "Top with cheese and beef",
      "Bake at 350°F for 10 minutes",
      "Add black beans and jalapeños",
      "Bake 5 more minutes",
      "Top with tomatoes, sour cream, guacamole",
      "Serve immediately while chips are crispy"
    ]
  },
  {
    title: "Chicken Fajitas",
    difficulty: "medium",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    image: fajitasImage,
    cuisine: "mexican",
    ingredients: [
      "2 chicken breasts",
      "2 bell peppers",
      "1 onion",
      "2 tbsp fajita seasoning",
      "3 tbsp olive oil",
      "8 flour tortillas",
      "Sour cream",
      "Guacamole",
      "Salsa",
      "Lime wedges"
    ],
    instructions: [
      "Slice chicken and vegetables into strips",
      "Toss with fajita seasoning and oil",
      "Heat large skillet over high heat",
      "Cook chicken until golden and cooked through",
      "Add vegetables and stir-fry for 5 minutes",
      "Warm tortillas",
      "Serve chicken and vegetables with tortillas",
      "Include toppings on the side"
    ]
  },
  {
    title: "Greek Salad",
    difficulty: "easy",
    prepTime: "20 minutes",
    cookTime: "0 minutes",
    image: saladImage,
    cuisine: "greek",
    ingredients: [
      "2 large tomatoes, cut into wedges",
      "1 cucumber, sliced",
      "1 red onion, thinly sliced",
      "1 green bell pepper, sliced",
      "200g feta cheese, cubed",
      "½ cup Kalamata olives",
      "3 tbsp olive oil",
      "2 tbsp lemon juice",
      "1 tsp dried oregano",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cut tomatoes into wedges and place in a large bowl",
      "Add sliced cucumber, red onion, and bell pepper",
      "Add feta cheese cubes and olives",
      "Whisk together olive oil, lemon juice, and oregano",
      "Pour dressing over salad and toss gently",
      "Season with salt and pepper to taste",
      "Let salad rest for 10 minutes before serving",
      "Serve chilled or at room temperature"
    ]
  },
  {
    title: "Moussaka",
    difficulty: "hard",
    prepTime: "45 minutes",
    cookTime: "1.5 hours",
    image: moussakaImage,
    cuisine: "greek",
    ingredients: [
      "2 eggplants, sliced",
      "500g ground lamb",
      "1 onion, diced",
      "2 cloves garlic",
      "400g tomato sauce",
      "½ cup red wine",
      "1 tsp cinnamon",
      "2 potatoes, sliced",
      "Béchamel sauce",
      "Parmesan cheese"
    ],
    instructions: [
      "Salt eggplant slices and let drain 30 minutes",
      "Brown lamb with onion and garlic",
      "Add tomato sauce, wine, and cinnamon",
      "Simmer for 30 minutes",
      "Layer potatoes, eggplant, and meat sauce",
      "Top with béchamel sauce",
      "Bake at 350°F for 45 minutes",
      "Let rest 15 minutes before serving"
    ]
  },
  {
    title: "Chicken Souvlaki",
    difficulty: "medium",
    prepTime: "2 hours",
    cookTime: "15 minutes",
    image: souvlakiImage,
    cuisine: "greek",
    ingredients: [
      "500g chicken thighs",
      "¼ cup olive oil",
      "3 tbsp lemon juice",
      "3 cloves garlic",
      "2 tsp oregano",
      "1 tsp paprika",
      "Pita bread",
      "Tzatziki sauce",
      "Tomatoes",
      "Red onion"
    ],
    instructions: [
      "Cut chicken into cubes",
      "Mix olive oil, lemon juice, garlic, oregano, paprika",
      "Marinate chicken for 2 hours",
      "Thread onto skewers",
      "Grill for 10-12 minutes",
      "Warm pita bread",
      "Serve chicken in pita with tzatziki",
      "Add tomatoes and onion"
    ]
  },
  {
    title: "Tzatziki Sauce",
    difficulty: "easy",
    prepTime: "15 minutes",
    cookTime: "0 minutes",
    image: tzatzikiImage,
    cuisine: "greek",
    ingredients: [
      "2 cups Greek yogurt",
      "1 cucumber, grated",
      "3 cloves garlic",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "1 tbsp dill",
      "Salt and pepper",
      "Mint leaves"
    ],
    instructions: [
      "Grate cucumber and squeeze out excess water",
      "Mix yogurt with grated cucumber",
      "Add minced garlic, olive oil, lemon juice",
      "Stir in chopped dill and mint",
      "Season with salt and pepper",
      "Refrigerate for 1 hour",
      "Serve with pita or grilled meats"
    ]
  },
  {
    title: "Baklava",
    difficulty: "hard",
    prepTime: "45 minutes",
    cookTime: "45 minutes",
    image: baklavaImage,
    cuisine: "greek",
    ingredients: [
      "1 package phyllo dough",
      "2 cups chopped nuts",
      "1 cup butter, melted",
      "1 cup sugar",
      "1 cup water",
      "1 cup honey",
      "1 tsp cinnamon",
      "1 tsp vanilla",
      "Lemon juice"
    ],
    instructions: [
      "Mix nuts with cinnamon",
      "Brush pan with butter",
      "Layer phyllo sheets with butter between each",
      "Add nut mixture every few layers",
      "Cut into diamond shapes before baking",
      "Bake at 350°F for 45 minutes",
      "Make syrup with sugar, water, honey",
      "Pour hot syrup over hot baklava",
      "Let cool completely before serving"
    ]
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const cuisines = [...new Set(recipes.map(recipe => recipe.cuisine))];

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesDifficulty = selectedDifficulty === 'all' || recipe.difficulty === selectedDifficulty;
      const matchesCuisine = selectedCuisine === 'all' || recipe.cuisine === selectedCuisine;
      return matchesSearch && matchesDifficulty && matchesCuisine;
    });
  }, [searchTerm, selectedDifficulty, selectedCuisine]);

  const openRecipeModal = (recipe) => {
    setSelectedRecipe(recipe);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="container">
      <h1>🍳 Recipe Collection</h1>
      <p className="subtitle">Delicious recipes for every occasion!</p>
      
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search recipes or ingredients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-buttons">
        <div className="filter-group">
          <h4>Cuisine:</h4>
          <div className="filter-btns cuisine-row">
            <button
              className={`filter-btn ${selectedCuisine === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCuisine('all')}
            >
              All Cuisines
            </button>
            {cuisines.map(cuisine => (
              <button
                key={cuisine}
                className={`filter-btn ${selectedCuisine === cuisine ? 'active' : ''}`}
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="filter-group">
          <h4>Difficulty:</h4>
          <div className="filter-btns difficulty-row">
            <button
              className={`filter-btn ${selectedDifficulty === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('all')}
            >
              All Levels
            </button>
            <button
              className={`filter-btn ${selectedDifficulty === 'easy' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('easy')}
            >
              Easy
            </button>
            <button
              className={`filter-btn ${selectedDifficulty === 'medium' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('medium')}
            >
              Medium
            </button>
            <button
              className={`filter-btn ${selectedDifficulty === 'hard' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('hard')}
            >
              Hard
            </button>
          </div>
        </div>
      </div>
      
      <div className="recipe-grid">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe, index) => (
            <RecipeCard 
              key={index} 
              recipe={recipe} 
              onClick={() => openRecipeModal(recipe)}
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '40px' }}>
            <h3>No recipes found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {modalOpen && selectedRecipe && (
        <div className="modal active" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            
            <div className="recipe-header">
              <img 
                src={selectedRecipe.image} 
                alt={selectedRecipe.title}
                className="modal-recipe-image"
              />
              <div className="recipe-title-section">
                <h2>{selectedRecipe.title}</h2>
                <div className="recipe-badges">
                  <span className={`difficulty ${selectedRecipe.difficulty}`}>
                    {selectedRecipe.difficulty.charAt(0).toUpperCase() + selectedRecipe.difficulty.slice(1)}
                  </span>
                  <span className="cuisine-badge">
                    🌍 {selectedRecipe.cuisine.charAt(0).toUpperCase() + selectedRecipe.cuisine.slice(1)}
                  </span>
                </div>
                <div className="recipe-time-info">
                  <div className="time-block">
                    <span className="time-label">Prep:</span>
                    <span className="time-value">{selectedRecipe.prepTime}</span>
                  </div>
                  <div className="time-block">
                    <span className="time-label">Cook:</span>
                    <span className="time-value">{selectedRecipe.cookTime}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="recipe-content">
              <div className="recipe-section">
                <h3>🥘 Ingredients</h3>
                <div className="ingredients-grid">
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <div key={index} className="ingredient-item">
                      {ingredient}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="recipe-section">
                <h3>📝 Instructions</h3>
                <div className="instructions-list">
                  {selectedRecipe.instructions.map((instruction, index) => (
                    <div key={index} className="instruction-step">
                      <span className="step-number">{index + 1}</span>
                      <span className="step-text">{instruction}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
