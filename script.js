/*Create a Recipe App by integrating the "TheMealDB" API's random recipe endpoint. 
When the page first loads, it should display a random recipe, complete with a picture of the meal, name of the meal, a button to watch the YouTube video, and the instructions of how to make the meal, along with the list of ingredients.
-When a user clicks a button called "new recipe", it should show a new random and update the content on the page using JavaScript.
-Use the Axios API.*/

/*upgraded version of the app with:
• 	✔ Loading spinner
• 	✔ Error UI
• 	✔ Animations
• 	✔ Dark mode toggle
• 	✔ Save favorite recipes to localStorage
• 	✔ Grid layout for multiple random recipes (optional “Show More Recipes” button)
*/

//DOM/UI Elements
const mealImg = document.getElementById("meal-img");
const mealName = document.getElementById("meal-name");
const ingredientsList = document.getElementById("ingredients");
const instructions = document.getElementById("instructions");
const youtubeBtn = document.getElementById("youTube");
const favoriteBtn = document.getElementById("favorite-btn");
const newRecipeBtn = document.getElementById("new-btn");
const spinner = document.getElementById("spinner");
const errorBox = document.getElementById("error");
const recipeGrid = document.getElementById("recipe-grid");


//Show/Hide spinner
function showSpinner() {
    spinner.classList.remove("hidden");
}
function hideSpinner() {
    spinner.classList.add("hidden");
}

//Show error
function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove("hidden");
}

//Function for fetching random recipe using Axios
async function fetchRandomRecipe() {
    showSpinner();
    errorBox.classList.add("hidden");

    try {
        const response = await axios.get("https://www.themealdb.com/api/json/v1/1/random.php");
        const meal = response.data.meals[0];

        //Update UI
        mealImg.src = meal.strMealThumb;
        mealName.textContent = meal.strMeal;
        youtubeBtn.onclick = () => window.open(meal.strYoutube, "_blank");
        instructions.textContent = meal.strInstructions;
        const steps = meal.strInstructions
            .split(".")
            .map(s => s.trim())
            .filter(s => s !== "");
        favoriteBtn.onclick = () => saveFavorite(meal);

        document.getElementById("instructions").innerHTML = steps.join("<br><br>");
        //instructions.steps.style.textDecoration = 'underline'


        // Build ingredients list
        ingredientsList.innerHTML = "";
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim() !== "") {
                const li = document.createElement("li");
                li.textContent = `${ingredient} - ${measure}`;
                ingredientsList.appendChild(li);
            }
        }

        /*Build instruction in a list format
        instructionsList.innerHTML = "";
        const steps = formatInstructions(meal.strInstructions);

        steps.forEach(step => {
            const li = document.createElement("li");
            li.textContent = `${index + 1}. ${step}`;
            instructionsList.appendChild(li);
        });*/

        //Save favorite recipe
        function saveFavorite(meal) {
            const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
            favorites.push(meal);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            alert("Recipe added to favorites!");
        }
    } catch (error) {
        showError("Failed to load recipe. Try again.");
        console.error("Error fetching recipe:", error);
    } finally {
        hideSpinner();
    }
} 


//Load multiple random recipes for grid
async function loadMoreRecipes() {
    showSpinner();
    try {
        const response = await axios.get("https://www.themealdb.com/api/json/v1/1/random.php");
        const meal = response.data.meals[0];

        const card = document.createElement("div");
        card.classList.add("grid-card", "fade-in");

        card.innerHTML = `
          <img src="${meal.strMealThumb}">
          <h4>${meal.strMeal}</h4>
        `;

        recipeGrid.appendChild(card);
    } catch (err) {
        showError("Could not load more recipes.");
    } finally {
        hideSpinner();
    }
}

//Dark mode toggle
document.getElementById("dark-mode-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

//Event Listeners

// Load recipe on page load
document.addEventListener("DOMContentLoaded", fetchRandomRecipe);

// New recipe button
document.getElementById("new-btn").addEventListener("click", fetchRandomRecipe);

//Load more recipe button
document.getElementById("load-more-btn").addEventListener("click", loadMoreRecipes);
