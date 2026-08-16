

let allRecipes = [];

async function getallreceipes() {
    try {
        let res = await fetch("https://dummyjson.com/recipes");
        let data = await res.json();

        allRecipes = data.recipes;   // Save all recipes
        displayallrecepies(allRecipes);

    } catch (err) {
        console.log("Something went wrong", err);
    }
}

getallreceipes();
 let receipescontainerE1=document.getElementById("receipescontainer")
 function displayallrecepies(receipes){
   receipescontainerE1.innerHTML=""

if(receipes.length=== 0){
    receipescontainerE1.innerHTML ="<h2> no items found"

}

   receipes.forEach((items)=> {

receipescontainerE1.innerHTML += `
  <div>
 <br>
  <img src="${items.image}" class= "receipeimg" />
   <h3>${items.name}</h3>
  <p>cuisine:${items.cuisine}</p>
  <p>rating:${items.rating}</p>

  <button onclick="getRecipeDetails(${items.id})">
    See More Details
</button>
  </div>


`
   })
 }
 
async function getRecipeDetails(id) {
    try {
        let res = await fetch(`https://dummyjson.com/recipes/${id}`);
        let recipe = await res.json();

        // 👇 Replace this entire template
        receipescontainerE1.innerHTML = `
        <div class="recipe-details">

            <img src="${recipe.image}" class="detail-img">

            <h1>${recipe.name}</h1>

            <div class="info">
                <p>🍽️ <strong>Cuisine:</strong> ${recipe.cuisine}</p>
                <p>⭐ <strong>Rating:</strong> ${recipe.rating}</p>
                <p>🔥 <strong>Difficulty:</strong> ${recipe.difficulty}</p>
                <p>⏱️ <strong>Prep Time:</strong> ${recipe.prepTimeMinutes} mins</p>
                <p>🍳 <strong>Cook Time:</strong> ${recipe.cookTimeMinutes} mins</p>
                <p>👨‍👩‍👧‍👦 <strong>Servings:</strong> ${recipe.servings}</p>
                <p>🥗 <strong>Calories:</strong> ${recipe.caloriesPerServing}</p>
            </div>

            <h2>🥘 Ingredients</h2>

            <ul class="ingredients">
                ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
            </ul>

            <h2>👩‍🍳 Instructions</h2>

            <ol class="instructions">
                ${recipe.instructions.map(step => `<li>${step}</li>`).join("")}
            </ol>

            <button onclick="getallreceipes()">⬅ Back to Recipes</button>

        </div>
        `;

    } catch (err) {
        console.log(err);
    }
}
async function searchitem() {

    let uservalue = document.getElementById("uservalue").value.trim();

    if (uservalue === "") {
        displayallrecepies(allRecipes);
        return;
    }

    try {
        let res = await fetch(`https://dummyjson.com/recipes/search?q=${uservalue}`);
        let data = await res.json();

        displayallrecepies(data.recipes);

    } catch (err) {
        console.log("Something went wrong", err);
    }
}
function filterByMeal() {

    let selectedMeal = document.getElementById("mealFilter").value;

    if (selectedMeal === "") {
        displayallrecepies(allRecipes);
        return;
    }

    let filteredRecipes = allRecipes.filter(recipe =>
        recipe.mealType.includes(selectedMeal)
    );

    displayallrecepies(filteredRecipes);
}