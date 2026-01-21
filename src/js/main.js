let containerArea = document.querySelector(".container-area");
let categoriesGrid = document.querySelector("#categories-grid");
let recipesGrid = document.querySelector("#recipes-grid");
let recipesCount = document.querySelector("#recipes-count");
let mealDetails = document.querySelector("#meal-details");
let ingredientsNum = document.querySelector(".ingredients-num");
let ingredientCount = document.querySelector(".ingredient-count");
let instructionCount = document.querySelector(".instruction-count");
let videoYoutupe = document.querySelector(".video-youtupe");
let mainImage = document.querySelector(".main-image");
let mealName = document.querySelector(".meal-name");
let tagsMeals = document.querySelector(".tags-meals");
let headText = document.querySelector(".head-text");
let headDec = document.querySelector(".head-dec");
let backToMealsBtn = document.querySelector("#back-to-meals-btn");
let listSelect = document.querySelectorAll(".list-select");
let sideLink = document.querySelectorAll(".side-link");
let productsSection = document.querySelector("#products-section");
let productCat = document.querySelectorAll(".product-cat");
let productsGrid = document.querySelector("#products-grid");
let searchProductBtn = document.querySelector("#search-product-btn");
let searchInput = document.getElementById("product-search-input");
let barcodeInput = document.getElementById("barcode-input");
let lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
let productInfo = document.querySelector(".product-info");
let imgProduct = document.querySelector(".img-product");
let pargraphProduct = document.querySelector(".pargraph-product");
let headerProduct = document.querySelector(".header-product");
let closeProductModal = document.querySelectorAll(".close-product-modal");
let nutriScoreProduct = document.querySelector(".nutri-score-product");
let nutriDec = document.querySelector(".nutri-dec");
let nutriScoreStyle = document.querySelector(".nutri-score-style");
let nutriBg = document.querySelector(".nutri-bg");
let novaGroup = document.querySelector(".nova-group");
let novaStyle = document.querySelector(".nova-style");
let calaories = document.querySelector(".calaories");
let protein = document.querySelector(".protein");
let carbs = document.querySelector(".carbs");
let fat = document.querySelector(".fat");
let sugar = document.querySelector(".sugar");
let sodium = document.querySelector(".sodium");
let fiber = document.querySelector(".fiber");
let salt = document.querySelector(".salt");
let foodlogSection = document.querySelector("#foodlog-section");
let loggedItemsList = document.querySelector("#logged-items-list");
let clearFoodlogBtn = document.querySelector("#clear-foodlog");
let heroCalories = document.querySelector("#hero-calories");
let rightColumnNutrition = document.querySelector(".right-column-nutrition");
let logMealBtn = document.getElementById("log-meal-btn");
let logMealModal = document.querySelector("#log-meal-modal");
let imgModal = document.querySelector(".img-modal");
let imageNameModal = document.querySelector(".image-name-modal");
let faMinus = document.querySelector(".fa-minus");
let faPlus = document.querySelector(".fa-plus");
let mealServings = document.querySelector("#meal-servings");
let modalCalories = document.getElementById("modal-calories");
let modalProtein = document.getElementById("modal-protein");
let modalCarbs = document.getElementById("modal-carbs");
let modalFat = document.getElementById("modal-fat");
let cancellogmeal = document.querySelector("#cancel-log-meal");
let confirmLogMeal = document.querySelector("#confirm-log-meal");
let logthismeal = document.querySelector(".log-this-meal");
let spanCalorie = document.querySelector(".span-calorie");
let amountCal = document.querySelector(".amount-cal");
let spanProtein = document.querySelector(".span-protein");
let amountProtein = document.querySelector(".amount-protein");
let spanCarp = document.querySelector(".span-carp");
let amountCarbs = document.querySelector(".amount-carbs");
let spanFat = document.querySelector(".span-fat");
let amountFat = document.querySelector(".amount-fat");
let currentRecipes = [];
let currentRecipeData = null;
let currentNutritionData = null;
let foodLog = JSON.parse(localStorage.getItem("foodlog")) || [];

// ==============================================
// API FUNCTIONS - Fetch Data from Server
// ==============================================

// Load area buttons (cuisines)
async function loadAreas() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
  );
  let result = await response.json();

  let html =
    '<button class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all">All Recipes</button>';

  for (let i = 0; i < 10; i++) {
    html += `<button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all">${result.results[i].name}</button>`;
  }

  containerArea.innerHTML = html;
}

// Load meal categories
async function loadCategories() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
  );
  let result = await response.json();
  let html = "";

  for (let i = 0; i < result.results.length - 2; i++) {
    let category = result.results[i];
    html += `<div class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group" data-category="${category.name}">
      <div class="flex items-center gap-2.5">
        <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
          <i class="fa-solid fa-drumstick-bite"></i>
        </div>
        <div><h3 class="text-sm font-bold text-gray-900">${category.name}</h3></div>
      </div>
    </div>`;
  }

  categoriesGrid.innerHTML = html;
}

// Load recipes by category
async function loadRecipes(category) {
  if (!category) category = "chicken";

  recipesGrid.innerHTML =
    '<div class="flex items-center justify-center py-12"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div></div>';

  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=25`,
  );
  let result = await response.json();
  currentRecipes = result.results;
  let html = "";

  for (let i = 0; i < result.results.length; i++) {
    let recipe = result.results[i];
    html += `<div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${recipe.id}">
      <div class="relative h-48 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${recipe.thumbnail}" alt="${recipe.name}" loading="lazy" />
        <div class="absolute bottom-3 left-3 flex gap-2">
          <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">${recipe.category}</span>
          <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">${recipe.area}</span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">${recipe.name}</h3>
        <p class="text-xs text-gray-600 mb-3 line-clamp-2">${recipe.instructions}</p>
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-gray-900"><i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>${recipe.category}</span>
          <span class="font-semibold text-gray-500"><i class="fa-solid fa-globe text-blue-500 mr-1"></i>${recipe.area}</span>
        </div>
      </div>
    </div>`;
  }

  recipesCount.innerHTML = `Showing ${result.results.length} recipes`;
  recipesGrid.innerHTML = html;
}

// Search meals by name
async function searchMeals(query) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=${query.value}&page=1&limit=25`,
  );
  let result = await response.json();
  currentRecipes = result.results;
  let html = "";

  for (let i = 0; i < result.results.length; i++) {
    let recipe = result.results[i];
    html += `<div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${recipe.id}">
      <div class="relative h-48 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${recipe.thumbnail}" alt="${recipe.name}" loading="lazy" />
        <div class="absolute bottom-3 left-3 flex gap-2">
          <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">${recipe.category}</span>
          <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">${recipe.area}</span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">${recipe.name}</h3>
        <p class="text-xs text-gray-600 mb-3 line-clamp-2">${recipe.instructions}</p>
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-gray-900"><i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>${recipe.category}</span>
          <span class="font-semibold text-gray-500"><i class="fa-solid fa-globe text-blue-500 mr-1"></i>${recipe.area}</span>
        </div>
      </div>
    </div>`;
  }

  recipesCount.innerHTML = `Showing ${result.results.length} recipes`;
  recipesGrid.innerHTML = html;
}

// Analyze recipe nutrition
async function analyzeRecipe(recipe) {
  rightColumnNutrition.innerHTML = `<div class="flex flex-col items-center justify-center py-12">
    <div class="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center mb-8 animate-pulse">
      <svg class="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    </div>
    <h2 class="text-xl font-semibold text-gray-900 mb-2">Calculating Nutrition</h2>
    <p class="text-gray-500 mb-8">Analyzing ingredients...</p>
    <div class="flex gap-2">
      <div class="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 0ms; animation-duration: 0.6s"></div>
      <div class="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 150ms; animation-duration: 0.6s"></div>
      <div class="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 300ms; animation-duration: 0.6s"></div>
    </div>
  </div>`;

  let ingredients = [];
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredients.push(
      `${recipe.ingredients[i].measure} ${recipe.ingredients[i].ingredient}`,
    );
  }

  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "x-api-key": "03uoWAQodk6HaQG5iKAMTgq4C59KFomieE1akCxe",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: recipe.name, ingredients: ingredients }),
    },
  );

  let data = await response.json();
  currentNutritionData = data.data;
  let nutrition = data.data.perServing;

  heroCalories.innerHTML = `${nutrition.calories} cal/serving`;

  rightColumnNutrition.innerHTML = `<h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
    <i class="fa-solid fa-chart-pie text-emerald-600"></i>Nutrition Facts
  </h2>
  <div id="nutrition-facts-container">
    <p class="text-sm text-gray-500 mb-4">Per serving</p>
    <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
      <p class="text-sm text-gray-600">Calories per serving</p>
      <p class="text-4xl font-bold text-emerald-600">${nutrition.calories}</p>
      <p class="text-xs text-gray-500 mt-1">Total: ${data.data.totals.calories} cal</p>
    </div>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-emerald-500"></div><span class="text-gray-700">Protein</span></div>
        <span class="font-bold text-gray-900">${nutrition.protein}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div></div>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-blue-500"></div><span class="text-gray-700">Carbs</span></div>
        <span class="font-bold text-gray-900">${nutrition.carbs}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div></div>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-purple-500"></div><span class="text-gray-700">Fat</span></div>
        <span class="font-bold text-gray-900">${nutrition.fat}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div></div>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-orange-500"></div><span class="text-gray-700">Fiber</span></div>
        <span class="font-bold text-gray-900">${nutrition.fiber}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div></div>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded-full bg-pink-500"></div><span class="text-gray-700">Sugar</span></div>
        <span class="font-bold text-gray-900">${nutrition.sugar}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2"><div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div></div>
    </div>
    <div class="mt-6 pt-6 border-t border-gray-100">
      <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
      <div class="grid grid-cols-2 gap-3 text-sm">
        <div class="flex justify-between"><span class="text-gray-600">Cholesterol</span><span class="font-medium">${nutrition.cholesterol}mg</span></div>
        <div class="flex justify-between"><span class="text-gray-600">Sodium</span><span class="font-medium">${nutrition.sodium}mg</span></div>
      </div>
    </div>
  </div>`;

  logMealBtn.disabled = false;
  logthismeal.innerHTML = "Log This Meal";
  modalCalories.innerHTML = nutrition.calories;
  modalProtein.innerHTML = nutrition.protein;
  modalCarbs.innerHTML = nutrition.carbs;
  modalFat.innerHTML = nutrition.fat;
}

// Load products by category
async function loadProductsByCategory(category) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/products/category/${category}`,
  );
  let result = await response.json();
  displayProducts(result.results);
}

// Search products by name or barcode
async function searchProducts(searchType, value) {
  value = value.trim();
  if (!value) return;

  productsGrid.innerHTML =
    '<div class="col-span-full flex items-center justify-center py-12"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div></div>';

  try {
    let url =
      searchType === "barcode"
        ? `https://nutriplan-api.vercel.app/api/products/barcode/${value}`
        : `https://nutriplan-api.vercel.app/api/products/search?q=${value}&page=1&limit=24`;

    let response = await fetch(url, {
      headers: { "x-api-key": "03uoWAQodk6HaQG5iKAMTgq4C59KFomieE1akCxe" },
    });
    let result = await response.json();

    if (searchType === "barcode") {
      if (result && result.result && result.result.barcode) {
        displayProducts([result.result]);
        showProductDetails(result.result);
      } else {
        productsGrid.innerHTML = `<div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
          <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-barcode text-gray-400 text-2xl"></i>
          </div>
          <p class="text-gray-500 text-lg">Barcode not found</p>
          <p class="text-gray-400 text-sm mt-2">Check the barcode and try again</p>
        </div>`;
      }
    } else {
      if (result.results && result.results.length > 0) {
        displayProducts(result.results);
      } else {
        productsGrid.innerHTML = `<div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
          <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-box-open text-gray-400 text-2xl"></i>
          </div>
          <p class="text-gray-500 text-lg">No products found</p>
          <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
        </div>`;
      }
    }
  } catch (err) {
    productsGrid.innerHTML = `<div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
      <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-exclamation-triangle text-red-500 text-2xl"></i>
      </div>
      <p class="text-red-500 text-lg">Error loading products</p>
      <p class="text-gray-400 text-sm mt-2">Please check your connection and try again</p>
    </div>`;
  }
}

// Show recipe details page
function showRecipeDetails(recipe) {
  currentRecipeData = recipe;

  // Hide all sections
  for (let i = 0; i < listSelect.length; i++) {
    listSelect[i].classList.add("hidden");
  }

  // Show recipe details
  mealDetails.classList.remove("hidden");
  headText.innerHTML = "Recipe Details";
  headDec.innerHTML = "View full recipe information and nutrition facts";

  // Display ingredients
  let ingredientsHtml = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHtml += `<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
      <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
      <span class="text-gray-700"><span class="font-medium text-gray-900">${recipe.ingredients[i].measure} cup</span> ${recipe.ingredients[i].ingredient}</span>
    </div>`;
  }
  ingredientsNum.innerHTML = ingredientsHtml;
  ingredientCount.innerHTML = `${recipe.ingredients.length} items`;

  // Display instructions
  let instructionsHtml = "";
  for (let i = 0; i < recipe.instructions.length; i++) {
    instructionsHtml += `<div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
      <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">${i + 1}</div>
      <p class="text-gray-700 leading-relaxed pt-2">${recipe.instructions[i]}</p>
    </div>`;
  }
  instructionCount.innerHTML = instructionsHtml;

  // Display video and image
  videoYoutupe.setAttribute(
    "src",
    recipe.youtube.replace("watch?v=", "embed/"),
  );
  mainImage.setAttribute("src", recipe.thumbnail);
  mealName.innerHTML = recipe.name;

  // Display tags
  let tagsHtml = `<span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${recipe.category}</span>
    <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${recipe.area}</span>`;

  for (let i = 0; i < recipe.tags.length; i++) {
    tagsHtml += `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${recipe.tags[i]}</span>`;
  }
  tagsMeals.innerHTML = tagsHtml;

  // Start nutrition analysis
  analyzeRecipe(recipe);
}

// Display products grid
function displayProducts(products) {
  let html = "";

  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    let gradeHtml = product.nutritionGrade
      ? `<div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">Nutri-Score ${product.nutritionGrade}</div>`
      : "";
    let novaHtml = product.novaGroup
      ? `<div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${product.novaGroup}">${product.novaGroup}</div>`
      : "";

    html += `<div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${product.barcode}">
      <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${product.image}" alt="${product.name}" loading="lazy" />
        ${gradeHtml}${novaHtml}
      </div>
      <div class="p-4">
        <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${product.brand || "Unknown"}</p>
        <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">${product.name}</h3>
        <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span><i class="fa-solid fa-weight-scale mr-1"></i>N/A</span>
          <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients?.calories || "N/A"} kcal</span>
        </div>
        <div class="grid grid-cols-4 gap-1 text-center">
          <div class="bg-emerald-50 rounded p-1.5">
            <p class="text-xs font-bold text-emerald-700">${product.nutrients?.protein || "0"}g</p>
            <p class="text-[10px] text-gray-500">Protein</p>
          </div>
          <div class="bg-blue-50 rounded p-1.5">
            <p class="text-xs font-bold text-blue-700">${product.nutrients?.carbs || "0"}g</p>
            <p class="text-[10px] text-gray-500">Carbs</p>
          </div>
          <div class="bg-purple-50 rounded p-1.5">
            <p class="text-xs font-bold text-purple-700">${product.nutrients?.fat || "0"}g</p>
            <p class="text-[10px] text-gray-500">Fat</p>
          </div>
          <div class="bg-orange-50 rounded p-1.5">
            <p class="text-xs font-bold text-orange-700">${product.nutrients?.sugar || "0"}g</p>
            <p class="text-[10px] text-gray-500">Sugar</p>
          </div>
        </div>
      </div>
    </div>`;
  }

  productsGrid.innerHTML = html;
}

// Show product details modal
function showProductDetails(product) {
  productInfo.classList.remove("hidden");
  imgProduct.setAttribute("src", product.image || "");
  imgProduct.setAttribute("alt", product.name || "");
  pargraphProduct.innerHTML = product.brand || "Unknown";
  headerProduct.innerHTML = product.name || "Unknown Product";
  nutriScoreProduct.innerHTML = product.nutritionGrade || "N/A";

  // Set nutrition grade colors
  let grade = product.nutritionGrade || "E";
  if (grade == "A") {
    nutriDec.innerHTML = "Excellent";
    nutriScoreStyle.style.color = "#038141";
    nutriScoreProduct.style.backgroundColor = "#038141";
    nutriBg.style.backgroundColor = "#03814120";
  } else if (grade == "B") {
    nutriDec.innerHTML = "Good";
    nutriScoreStyle.style.color = "#85BB2F";
    nutriScoreProduct.style.backgroundColor = "#85BB2F";
    nutriBg.style.backgroundColor = "#f0f7e1";
  } else if (grade == "C") {
    nutriDec.innerHTML = "Average";
    nutriScoreStyle.style.color = "#FECB02";
    nutriScoreProduct.style.backgroundColor = "#FECB02";
    nutriBg.style.backgroundColor = "#FFF8DF";
  } else if (grade == "D") {
    nutriDec.innerHTML = "Poor";
    nutriScoreStyle.style.color = "#ee8100";
    nutriScoreProduct.style.backgroundColor = "#ee8100";
    nutriBg.style.backgroundColor = "#FDEFDF";
  } else {
    nutriDec.innerHTML = "Bad";
    nutriScoreStyle.style.color = "#E63E11";
    nutriScoreProduct.style.backgroundColor = "#E63E11";
    nutriBg.style.backgroundColor = "#FCE7E1";
  }

  // Set NOVA group colors
  novaGroup.innerHTML = product.novaGroup || "N/A";
  let nova = product.novaGroup;
  if (nova == 1) {
    novaStyle.style.color = "#038141";
    novaGroup.style.backgroundColor = "#03814120";
  } else if (nova == 2) {
    novaStyle.style.color = "#85BB2F";
    novaGroup.style.backgroundColor = "#f0f7e1";
  } else if (nova == 3) {
    novaStyle.style.color = "#ee8100";
    novaGroup.style.backgroundColor = "#FDEFDF";
  } else if (nova == 4) {
    novaStyle.style.color = "#E63E11";
    novaGroup.style.backgroundColor = "#FCE7E1";
  }

  // Set nutrient values
  let nutrients = product.nutrients || {};
  calaories.innerHTML = nutrients.calories || "N/A";
  protein.innerHTML = (nutrients.protein || "0") + "g";
  carbs.innerHTML = (nutrients.carbs || "0") + "g";
  fat.innerHTML = (nutrients.fat || "0") + "g";
  sugar.innerHTML = (nutrients.sugar || "0") + "g";
  sodium.innerHTML = (nutrients.sodium || "0") + "g";
  fiber.innerHTML = (nutrients.fiber || "0") + "g";
  salt.innerHTML = (nutrients.salt || "0") + "g";
}

// Save food log to localStorage
function saveFoodLog() {
  localStorage.setItem("foodlog", JSON.stringify(foodLog));
}

// Add meal to food log
function addToFoodLog(meal) {
  foodLog.push({
    id: Date.now(),
    name: meal.name,
    image: meal.image,
    servings: meal.servings,
    calories: meal.calories,
    protein: meal.protein,
    carbs: meal.carbs,
    fat: meal.fat,
    type: meal.type,
    time: new Date().toISOString(),
    date: new Date().toDateString(),
  });
  saveFoodLog();
  updateFoodLogDisplay();
}

// Remove item from food log
function removeFoodLog(id) {
  foodLog = foodLog.filter((item) => item.id !== id);
  saveFoodLog();
  updateFoodLogDisplay();
}

// Update food log display
function updateFoodLogDisplay() {
  let today = new Date().toDateString();
  let todayMeals = foodLog.filter((item) => item.date === today);

  // Show empty state if no meals
  if (todayMeals.length === 0) {
    loggedItemsList.innerHTML = `<div class="text-center py-8 text-gray-500">
      <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
      <p class="font-medium">No food logged today</p>
      <p class="text-sm">Start tracking your nutrition by logging meals or scanning products</p>
      <div class="flex justify-center gap-3 mt-4">
        <button class="browse-recipe inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all">
          <i class="fa-solid fa-plus"></i>Browse Recipes
        </button>
        <button class="scan-product-food-log inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
          <i class="fa-solid fa-barcode"></i>Scan Product
        </button>
      </div>
    </div>`;
    clearFoodlogBtn.style.display = "none";
    updateProgress(0, 0, 0, 0);
    return;
  }

  // Show clear button
  clearFoodlogBtn.style.display = "block";

  // Calculate totals
  let totalCal = 0;
  let totalPro = 0;
  let totalCarb = 0;
  let totalFat = 0;
  let html = '<div class="space-y-3 max-h-96 overflow-y-auto">';

  // Build food log HTML
  for (let i = 0; i < todayMeals.length; i++) {
    let meal = todayMeals[i];
    let time = new Date(meal.time).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
    totalCal += meal.calories * meal.servings;
    totalPro += meal.protein * meal.servings;
    totalCarb += meal.carbs * meal.servings;
    totalFat += meal.fat * meal.servings;

    html += `<div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
      <div class="flex items-center gap-4">
        <img src="${meal.image}" alt="${meal.name}" class="w-14 h-14 rounded-xl object-cover" />
        <div>
          <p class="font-semibold text-gray-900">${meal.name}</p>
          <p class="text-sm text-gray-500">${meal.servings} serving <span class="mx-1">•</span><span class="text-emerald-600">${meal.type}</span></p>
          <p class="text-xs text-gray-400 mt-1">${time}</p>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="text-right">
          <p class="text-lg font-bold text-emerald-600">${Math.round(meal.calories * meal.servings)}</p>
          <p class="text-xs text-gray-500">kcal</p>
        </div>
        <div class="hidden md:flex gap-2 text-xs text-gray-500">
          <span class="px-2 py-1 bg-blue-50 rounded">${Math.round(meal.protein * meal.servings)}g P</span>
          <span class="px-2 py-1 bg-amber-50 rounded">${Math.round(meal.carbs * meal.servings)}g C</span>
          <span class="px-2 py-1 bg-purple-50 rounded">${Math.round(meal.fat * meal.servings)}g F</span>
        </div>
        <button class="remove-item text-gray-400 hover:text-red-500 transition-all p-2" data-id="${meal.id}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>`;
  }

  html += "</div>";
  loggedItemsList.innerHTML = html;
  updateProgress(totalCal, totalPro, totalCarb, totalFat);
  updateWeeklyStats();

  // Add event listeners to remove buttons
  let removeButtons = document.querySelectorAll(".remove-item");
  for (let i = 0; i < removeButtons.length; i++) {
    removeButtons[i].addEventListener("click", function (e) {
      removeFoodLog(parseInt(e.currentTarget.dataset.id));
    });
  }
}

// Update progress bars
function updateProgress(cal, pro, carb, fat) {
  let calPercent = Math.round((cal / 2000) * 100);
  let proPercent = Math.round((pro / 50) * 100);
  let carbPercent = Math.round((carb / 250) * 100);
  let fatPercent = Math.round((fat / 60) * 100);

  spanCalorie.innerHTML = calPercent + "%";
  amountCal.innerHTML = Math.round(cal) + " kcal";
  spanProtein.innerHTML = proPercent + "%";
  amountProtein.innerHTML = Math.round(pro) + " g";
  spanCarp.innerHTML = carbPercent + "%";
  amountCarbs.innerHTML = Math.round(carb) + " g";
  spanFat.innerHTML = fatPercent + "%";
  amountFat.innerHTML = Math.round(fat) + " g";
}

// Update weekly statistics
function updateWeeklyStats() {
  let weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  let weekMeals = foodLog.filter((meal) => new Date(meal.time) >= weekAgo);

  let totalCal = 0;
  let dailyCal = {};

  // Calculate total calories and group by date
  for (let i = 0; i < weekMeals.length; i++) {
    totalCal += weekMeals[i].calories * weekMeals[i].servings;
    if (!dailyCal[weekMeals[i].date]) {
      dailyCal[weekMeals[i].date] = 0;
    }
    dailyCal[weekMeals[i].date] +=
      weekMeals[i].calories * weekMeals[i].servings;
  }

  // Count days on goal (1800-2200 calories)
  let daysOnGoal = 0;
  for (let day in dailyCal) {
    if (dailyCal[day] >= 1800 && dailyCal[day] <= 2200) {
      daysOnGoal++;
    }
  }

  // Update HTML elements
  let quickLogButtons = document.querySelectorAll(".quick-log-btn");
  if (quickLogButtons[0]) {
    quickLogButtons[0].querySelector(".text-lg").innerHTML =
      Math.round(totalCal / 7) + " kcal";
  }
  if (quickLogButtons[1]) {
    quickLogButtons[1].querySelector(".text-lg").innerHTML =
      weekMeals.length + " items";
  }
  if (quickLogButtons[2]) {
    quickLogButtons[2].querySelector(".text-lg").innerHTML =
      daysOnGoal + " / 7";
  }
}

// Category card click - Load recipes by category
categoriesGrid.addEventListener("click", function (e) {
  if (e.target.closest(".category-card")) {
    loadRecipes(e.target.closest(".category-card").dataset.category);
  }
});

// Recipe card click - Show recipe details
recipesGrid.addEventListener("click", function (e) {
  let card = e.target.closest(".recipe-card");
  if (card) {
    let recipe = currentRecipes.find((r) => r.id === card.dataset.mealId);
    if (recipe) showRecipeDetails(recipe);
  }
});

// Back to meals button - Return to recipe list
backToMealsBtn.addEventListener("click", function () {
  for (let i = 0; i < listSelect.length; i++) {
    listSelect[i].classList.remove("hidden");
  }
  mealDetails.classList.add("hidden");
  headText.innerHTML = "Meals & Recipes";
  headDec.innerHTML =
    "Discover delicious and nutritious recipes tailored for you";
});

// Sidebar navigation links
for (let i = 0; i < sideLink.length; i++) {
  sideLink[i].addEventListener("click", function (e) {
    e.preventDefault();

    // Remove active state from all links
    for (let j = 0; j < sideLink.length; j++) {
      sideLink[j].classList.remove("bg-emerald-50", "text-emerald-700");
      sideLink[j].classList.add("text-gray-600", "hover:bg-gray-50");
    }

    // Add active state to clicked link
    e.currentTarget.classList.remove("text-gray-600", "hover:bg-gray-50");
    e.currentTarget.classList.add("bg-emerald-50", "text-emerald-700");

    // Hide all sections
    for (let j = 0; j < listSelect.length; j++) {
      listSelect[j].classList.add("hidden");
    }
    productsSection.classList.add("hidden");
    foodlogSection.classList.add("hidden");

    // Show appropriate section
    if (e.currentTarget.classList.contains("product-scanner")) {
      productsSection.classList.remove("hidden");
    } else if (e.currentTarget.classList.contains("Food-Log")) {
      foodlogSection.classList.remove("hidden");
      updateFoodLogDisplay();
    } else {
      for (let j = 0; j < listSelect.length; j++) {
        listSelect[j].classList.remove("hidden");
      }
      mealDetails.classList.add("hidden");
    }
  });
}

// Product category click - Load products by category
for (let i = 0; i < productCat.length; i++) {
  productCat[i].addEventListener("click", function (e) {
    if (e.target.closest(".product-cat")) {
      productsGrid.innerHTML =
        '<div class="flex items-center justify-center py-12"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div></div>';
      loadProductsByCategory(e.target.closest(".product-cat").dataset.category);
    }
  });
}

// Product card click - Show product details
document.addEventListener("click", async function (e) {
  let card = e.target.closest(".product-card");
  if (card) {
    let barcode = card.dataset.barcode;
    if (barcode) {
      try {
        let response = await fetch(
          `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`,
          {
            headers: {
              "x-api-key": "03uoWAQodk6HaQG5iKAMTgq4C59KFomieE1akCxe",
            },
          },
        );
        let result = await response.json();
        if (result && result.result && result.result.barcode) {
          showProductDetails(result.result);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    }
  }

  // Add product to log button
  if (e.target.closest(".add-product-to-log")) {
    addToFoodLog({
      name: headerProduct.innerHTML,
      image: imgProduct.src,
      servings: 1,
      calories: parseFloat(calaories.innerHTML) || 0,
      protein: parseFloat(protein.innerHTML) || 0,
      carbs: parseFloat(carbs.innerHTML) || 0,
      fat: parseFloat(fat.innerHTML) || 0,
      type: "Product",
    });
    productInfo.classList.add("hidden");
  }
});

// Search product button - Search by name
searchProductBtn.addEventListener("click", function () {
  searchProducts("name", searchInput.value);
});

// Search input enter key - Search by name
searchInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") searchProducts("name", searchInput.value);
});

// Lookup barcode button - Search by barcode
lookupBarcodeBtn.addEventListener("click", function () {
  searchProducts("barcode", barcodeInput.value);
});

// Barcode input enter key - Search by barcode
barcodeInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") searchProducts("barcode", barcodeInput.value);
});

// Close product modal buttons
for (let i = 0; i < closeProductModal.length; i++) {
  closeProductModal[i].addEventListener("click", function () {
    productInfo.classList.add("hidden");
  });
}

// Log meal modal - Open modal
logMealBtn.addEventListener("click", function () {
  if (!currentRecipeData) return;

  logMealModal.classList.remove("hidden");
  imgModal.setAttribute("src", currentRecipeData.thumbnail || "");
  imgModal.setAttribute("alt", currentRecipeData.name || "");
  imageNameModal.innerHTML = currentRecipeData.name;
});

// Decrease servings button
faMinus.addEventListener("click", function () {
  let currentValue = parseFloat(mealServings.value) || 1;
  if (currentValue > 0.5) {
    mealServings.value = currentValue - 0.5;
  }
});

// Increase servings button
faPlus.addEventListener("click", function () {
  let currentValue = parseFloat(mealServings.value) || 1;
  if (currentValue < 10) {
    mealServings.value = currentValue + 0.5;
  }
});

// Cancel log meal button
cancellogmeal.addEventListener("click", function () {
  logMealModal.classList.add("hidden");
});

// Confirm log meal button
confirmLogMeal.addEventListener("click", function () {
  if (!currentRecipeData || !currentNutritionData) return;
  addToFoodLog({
    name: currentRecipeData.name,
    image: currentRecipeData.thumbnail,
    servings: parseFloat(mealServings.value),
    calories: currentNutritionData.perServing.calories,
    protein: currentNutritionData.perServing.protein,
    carbs: currentNutritionData.perServing.carbs,
    fat: currentNutritionData.perServing.fat,
    type: "Recipe",
  });
  logMealModal.classList.add("hidden");
});

// Clear food log button
clearFoodlogBtn.addEventListener("click", function () {
  if (confirm("Clear all logged items for today?")) {
    let today = new Date().toDateString();
    foodLog = foodLog.filter((item) => item.date !== today);
    saveFoodLog();
    updateFoodLogDisplay();
  }
});

// browse recipe  & scan product food log
document.addEventListener("click", function (e) {
  if (e.target.closest(".browse-recipe")) {
    for (let i = 0; i < listSelect.length; i++) {
      listSelect[i].classList.remove("hidden");
    }
    foodlogSection.classList.add("hidden");
    productsSection.classList.add("hidden");
  } else if (e.target.closest(".scan-product-food-log")) {
    foodlogSection.classList.add("hidden");
    productsSection.classList.remove("hidden");
    for (let i = 0; i < listSelect.length; i++) {
      listSelect[i].classList.add("hidden");
    }
  }
});
// initalize
loadAreas();
loadCategories();
loadRecipes();
updateFoodLogDisplay();
updateWeeklyStats();
