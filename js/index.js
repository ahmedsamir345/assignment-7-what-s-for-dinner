var meals = [
    {
        name: 'Honey Garlic Salmon',
        imgLink:"./images/photo-1467003909585-2f8a72700288.jpg",
        category: 'Seafood',
        level: 'Easy',
        description: 'Pan-seared salmon with a sweet and savory glaze',
        ratingAverage: 4.9,
        ratingNumbers: 187,
        prepTime: 10,
        cookTime: 15,
        servings: 2,
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced",
        ],
        instructions: [
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
        ],
        nutrition:{
            calories: 380 ,
            protein: 35,
            carbohydrates: 28,
            fat: 14,
            fiber: 0,
            sodium: 720,
        },
        tips:[
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal",
        ],
    },
    
{
    name: 'Chicken Shawarma Wraps',
    imgLink: "./images/images.jpg",
    category: 'Chicken',
    level: 'Easy',
    description: 'Spiced chicken wrapped in warm flatbread with garlic sauce',
    ratingAverage: 4.8,
    ratingNumbers: 243,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
        "500g boneless chicken thighs",
        "2 tablespoons yogurt",
        "2 tablespoons lemon juice",
        "2 teaspoons shawarma spice mix",
        "1 tablespoon olive oil",
        "1 teaspoon salt",
        "4 flatbreads",
        "Garlic sauce and pickles",
    ],
    instructions: [
        "Slice the chicken into thin strips.",
        "Mix with yogurt, lemon juice, spices, oil and salt. Marinate for 15 minutes.",
        "Cook in a hot skillet for 12-15 minutes until browned and cooked through.",
        "Warm the flatbreads.",
        "Fill with chicken, garlic sauce and pickles, then roll tightly.",
    ],
    nutrition: { calories: 480, protein: 32, carbohydrates: 42, fat: 19, fiber: 3, sodium: 980 },
    tips: [
        "Marinate overnight for deeper flavor",
        "Don't crowd the pan",
        "Toast the rolled wrap for a crisp finish",
    ],
},
{
    name: 'Koshari',
    imgLink: "./images/Egyptian-Koshari-square.jpg",
    category: 'Vegetarian',
    level: 'Medium',
    description: 'Egyptian rice, lentils and pasta with spiced tomato sauce',
    ratingAverage: 4.9,
    ratingNumbers: 312,
    prepTime: 15,
    cookTime: 50,
    servings: 4,
    ingredients: [
        "1 cup rice",
        "1 cup brown lentils",
        "1 cup small macaroni",
        "1 can chickpeas, drained",
        "2 cups tomato sauce",
        "3 onions, sliced",
        "4 cloves garlic, minced",
        "2 tablespoons vinegar",
        "1 teaspoon cumin",
        "1/4 cup vegetable oil",
    ],
    instructions: [
        "Boil the lentils until just tender, then drain.",
        "Fry the onions in oil until crisp and golden. Set aside.",
        "Cook the rice with the lentils in water until fluffy.",
        "Boil the macaroni and drain.",
        "Fry the garlic, add vinegar, cumin and tomato sauce, and simmer for 10 minutes.",
        "Layer rice and lentils, pasta, chickpeas, sauce and fried onions.",
    ],
    nutrition: { calories: 620, protein: 22, carbohydrates: 102, fat: 15, fiber: 16, sodium: 650 },
    tips: [
        "Fry the onions slowly so they crisp without burning",
        "Use some of the onion oil in the rice",
        "Serve extra sauce on the side",
    ],
},
{
    name: 'Beef Kofta',
    imgLink: "./images/imagesbeef.jpg",
    category: 'Beef',
    level: 'Easy',
    description: 'Juicy grilled beef skewers with parsley and onion',
    ratingAverage: 4.7,
    ratingNumbers: 198,
    prepTime: 20,
    cookTime: 12,
    servings: 4,
    ingredients: [
        "500g ground beef",
        "1 onion, grated and squeezed",
        "1/2 cup parsley, chopped",
        "1 teaspoon cumin",
        "1 teaspoon coriander",
        "1 teaspoon salt",
        "1/2 teaspoon black pepper",
    ],
    instructions: [
        "Mix all the ingredients and knead for 3 minutes.",
        "Chill for 15 minutes.",
        "Shape around skewers.",
        "Grill for 10-12 minutes, turning, until cooked through.",
        "Serve with tahini and bread.",
    ],
    nutrition: { calories: 320, protein: 24, carbohydrates: 4, fat: 23, fiber: 1, sodium: 650 },
    tips: [
        "Use beef with about 20% fat",
        "Wet your hands before shaping",
        "Soak wooden skewers first",
    ],
},
{
    name: 'Creamy Mushroom Pasta',
    imgLink: "./images/creamy-mushroom-pasta-recipe-8.jpg",
    category: 'Pasta',
    level: 'Easy',
    description: 'Silky garlic cream sauce with browned mushrooms',
    ratingAverage: 4.6,
    ratingNumbers: 154,
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    ingredients: [
        "300g fettuccine",
        "250g mushrooms, sliced",
        "1 cup cooking cream",
        "3 cloves garlic, minced",
        "1 tablespoon butter",
        "1/2 cup parmesan, grated",
        "Salt and pepper to taste",
    ],
    instructions: [
        "Boil the pasta and keep 1/2 cup of the water.",
        "Brown the mushrooms in butter.",
        "Add garlic and cook for 1 minute.",
        "Pour in the cream and simmer for 3 minutes.",
        "Stir in parmesan and pasta, loosening with pasta water.",
    ],
    nutrition: { calories: 640, protein: 21, carbohydrates: 78, fat: 28, fiber: 4, sodium: 480 },
    tips: [
        "Let the mushrooms brown before salting",
        "Salt the pasta water well",
        "Serve immediately",
    ],
},
{
    name: 'Shakshuka',
    imgLink: "./images/imagesshaks.jpg",
    category: 'Breakfast',
    level: 'Easy',
    description: 'Eggs poached in a spiced tomato and pepper sauce',
    ratingAverage: 4.8,
    ratingNumbers: 221,
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    ingredients: [
        "4 eggs",
        "3 tomatoes, chopped",
        "1 bell pepper, diced",
        "1 onion, diced",
        "2 cloves garlic, minced",
        "1 teaspoon paprika",
        "1/2 teaspoon cumin",
        "1 tablespoon olive oil",
        "Salt to taste",
    ],
    instructions: [
        "Soften the onion and pepper in oil.",
        "Add garlic and spices and cook for 1 minute.",
        "Add tomatoes and salt, then simmer for 10 minutes.",
        "Make 4 wells and crack in the eggs.",
        "Cover and cook for 5-7 minutes until the eggs are set.",
    ],
    nutrition: { calories: 290, protein: 15, carbohydrates: 18, fat: 18, fiber: 5, sodium: 520 },
    tips: [
        "Thicken the sauce before adding eggs",
        "Add feta if you like",
        "Serve with crusty bread",
    ],
},
{
    name: 'Lentil Soup',
    imgLink: "./images/imagessoup.jpg",
    category: 'Soup',
    level: 'Easy',
    description: 'Warm, smooth red lentil soup with cumin and lemon',
    ratingAverage: 4.7,
    ratingNumbers: 176,
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    ingredients: [
        "1 1/2 cups red lentils",
        "1 onion, chopped",
        "1 carrot, chopped",
        "1 tomato, chopped",
        "6 cups stock",
        "1 teaspoon cumin",
        "1 tablespoon butter",
        "Lemon wedges",
    ],
    instructions: [
        "Rinse the lentils.",
        "Soften the onion and carrot in butter.",
        "Add lentils, tomato, cumin and stock.",
        "Simmer for 25 minutes until soft.",
        "Blend until smooth and serve with lemon.",
    ],
    nutrition: { calories: 330, protein: 19, carbohydrates: 49, fat: 6, fiber: 9, sodium: 700 },
    tips: [
        "Skim off any foam while simmering",
        "Add water if it gets too thick",
        "Top with toasted bread",
    ],
},
{
    name: 'Om Ali',
    imgLink: "./images/imagesomali.jpg",
    category: 'Dessert',
    level: 'Easy',
    description: 'Baked Egyptian pastry pudding with milk and nuts',
    ratingAverage: 4.9,
    ratingNumbers: 264,
    prepTime: 10,
    cookTime: 25,
    servings: 6,
    ingredients: [
        "250g baked puff pastry",
        "4 cups milk",
        "1/2 cup sugar",
        "1 cup cream",
        "1/2 cup mixed nuts",
        "1/4 cup raisins",
        "1/4 cup shredded coconut",
    ],
    instructions: [
        "Preheat the oven to 200°C.",
        "Break the pastry into a baking dish and add nuts, raisins and coconut.",
        "Heat the milk with sugar and pour it over.",
        "Spread the cream on top.",
        "Bake for 20-25 minutes until golden.",
    ],
    nutrition: { calories: 610, protein: 12, carbohydrates: 57, fat: 38, fiber: 3, sodium: 210 },
    tips: [
        "Let the pastry soak for a few minutes before baking",
        "Broil briefly for a darker top",
        "Serve warm",
    ],
},
];
 var mealContainer = document.getElementById('mealContainer');

function randomMeal() {
    const meal = meals[Math.floor(Math.random() * meals.length)];
    displayMeal(meal);
}
randomMeal(); 

function displayMeal(meal){
var ingredientsContent = '';
for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsContent += `
    <div class="ingredients d-flex">
      <span>${i + 1}</span>
      <p>${meal.ingredients[i]}</p>
    </div>`;
}

var instructionsContent = '';
for (var i = 0; i < meal.instructions.length; i++) {
    instructionsContent += `
    <div class="instructions d-flex">
      <span>${i + 1}</span>
      <p>${meal.instructions[i]}</p>
    </div>`;
}

var tipsContent = '';
for (var i = 0; i < meal.tips.length; i++) {
    tipsContent += `
    <div class="d-flex pt-4 pb-3 my-4 px-3 bg-main rounded-4 border-main">
      <i class="fa-solid fa-circle-check text-two"></i>
      <p class="ms-2">${meal.tips[i]}</p>
    </div>`;
}
var totalPrepTime = '';
if (meal.prepTime + meal.cookTime > 45) {
    totalPrepTime = `<div class="d-flex pt-4 pb-3 my-4 px-3 bg-red text-red rounded-4 border-red">
      <i class="fa-solid fa-triangle-exclamation mt-3"></i>
      <div class="ms-3">
      <h4 class="fs-6 ms-1">Extended Preparation Time</h4>
      <p class="ms-2">This recipe requires more than 45 minutes to prepare. Plan accordingly! </p>
      </div>
    </div>`;
}


    mealContainer.innerHTML = `
    <div class="container rounded-4 d-flex shadow px-0 overflow-hidden">
    <div class="hero-img-con w-30 position-relative">
      <img src="${meal.imgLink}" alt="Recipe image" class="w-100 h-100">
      <div class="bg-white position-absolute py-2 px-3 rounded-5 img-abs-top">
        <i class="fa-solid fa-star text-two"></i>
        <span class="fs-14 fw-bold"> ${meal.ratingAverage}</span>
        <span class="fs-14 text-gray">(${meal.ratingNumbers} reviews)</span>
      </div>
      <div class="d-flex justify-content-between bg-white position-absolute img-abs-bottom rounded-3 py-4 px-5 text-center">
        <div>
          <i class="fa-solid fa-clock text-two fs-4"></i>
          <p class="fs-14 text-light-gray my-0">Prep Time</p>
          <p class="fs-14 fw-bold mb-0">${meal.prepTime} min</p>
        </div>
        <div>
          <i class="fa-solid fa-fire-burner fs-4 text-three"></i>
          <p class="fs-14 text-light-gray my-0">Cook Time</p>
          <p class="fs-14 fw-bold mb-0">${meal.cookTime} min</p>
        </div>
        <div>
          <i class="fa-solid fa-users fs-4 text-blue"></i>
          <p class="fs-14 text-light-gray my-0">Servings</p>
          <p class="fs-14 fw-bold mb-0">${meal.servings} people</p>
        </div>
      </div>
    </div>
    <div class="hero-description w-70 bg-white px-4 pt-4 overflow-scroll">
      <div class="d-flex justify-content-between hero-des-top">
        <div class="">
          <div class="mb-2">
            <span class="fs-14 text-green bg-green px-3 py-2 rounded-5">${meal.level}</span>
            <span class="fs-14 text-blue bg-blue px-3 py-2 rounded-5">${meal.category}</span>
          </div>
          <h2 class="fw-bolder fs-1">${meal.name}</h2>
          <p class="text-gray">${meal.description}</p>
        </div>
        <div class=" pe-4 pt-4 ">
          <i class="fa-solid fa-bookmark text-two bg-main pt-3 rounded-3 me-2"></i>
          <i class="fa-solid fa-share-nodes text-two bg-main pt-3 rounded-3"></i>
        </div>
      </div>
      ${totalPrepTime}
      <div class="hero-des-bottom">

       <ul class="nav nav-tabs justify-content-around pb-3" id="myTab" role="tablist">
  <li class="nav-item" role="presentation">
    <button class="nav-link active border-0 text-light-gray" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients-tab-pane" type="button" role="tab" aria-controls="ingredients-tab-pane" aria-selected="true"><i class="fa-solid fa-list-check"></i>Ingredients</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link border-0 text-light-gray" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions-tab-pane" type="button" role="tab" aria-controls="instructions-tab-pane" aria-selected="false"><i class="fa-solid fa-book-open"></i>Instructions</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link border-0 text-light-gray" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition-tab-pane" type="button" role="tab" aria-controls="nutrition-tab-pane" aria-selected="false"><i class="fa-solid fa-chart-pie"></i>Nutrition</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link border-0 text-light-gray" id="chef-tab" data-bs-toggle="tab" data-bs-target="#chef-tab-pane" type="button" role="tab" aria-controls="chef-tab-pane" aria-selected="false"><i class="fa-solid fa-lightbulb"></i>Chef's Tips</button>
  </li>
</ul>
<div class="tab-content border-bottom" id="myTabContent">
  <div class="tab-pane fade show active  my-4 rounded-4 p-4 overflow-scroll bg-main" id="ingredients-tab-pane" role="tabpanel" aria-labelledby="ingredients-tab" tabindex="0">
    ${ingredientsContent}
  </div>
  <div class="tab-pane fade p-4 overflow-scroll  my-4" id="instructions-tab-pane" role="tabpanel" aria-labelledby="instructions-tab" tabindex="0">
    ${instructionsContent}
  </div>
  <div class="tab-pane fade " id="nutrition-tab-pane" role="tabpanel" aria-labelledby="nutrition-tab" tabindex="0">
    <div class="d-flex justify-content-between flex-wrap">
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-fire rounded-3 d-flex justify-content-center align-items-center bg-main text-two"></i>
        <span class="ms-3 mt-2">Calories</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.calories} kcal</span>
    </div>
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-dumbbell rounded-3 d-flex justify-content-center align-items-center bg-blue text-blue"></i>
        <span class="ms-3 mt-2">Protein</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.protein} g</span>
    </div>
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-wheat-awn rounded-3 d-flex justify-content-center align-items-center bg-main text-two"></i>
        <span class="ms-3 mt-2">Carbohydrates</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.carbohydrates} g</span>
    </div>
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-droplet rounded-3 d-flex justify-content-center align-items-center bg-red text-red"></i>
        <span class="ms-3 mt-2">Fat</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.fat} g</span>
    </div>
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-seedling rounded-3 d-flex justify-content-center align-items-center bg-green text-green"></i>
        <span class="ms-3 mt-2">Fiber</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.fiber} g</span>
    </div>
    <div class="d-flex justify-content-between flex-nowrap w-48 nutrition rounded-4 p-3 mt-4">
      <div class="d-flex">
        <i class="fa-solid fa-cube rounded-3 d-flex justify-content-center align-items-center bg-red text-three"></i>
        <span class="ms-3 mt-2">Sodium</span>
      </div>
      <span class="fw-bolder mt-2 fs-5">${meal.nutrition.sodium} mg</span>
    </div>
    </div>
  </div>
  <div class="tab-pane fade" id="chef-tab-pane" role="tabpanel" aria-labelledby="chef-tab" tabindex="0">
    ${tipsContent}
  </div>
</div>  
      </div>
      <div class="btn-holder">
        <button type="button" class="btn  btn-lg text-white fs-6 " onclick="randomMeal()">
          <i class="fa-solid fa-arrows-rotate"></i>
          <span>Try Another Recipe</span>
        </button>
      </div>
    </div>
  </div>
  `
};
