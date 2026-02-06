/*Create a Recipe App by integrating the "TheMealDB" API's random recipe endpoint. 
When the page first loads, it should display a random recipe, complete with a picture of the meal, name of the meal, a button to watch the YouTube video, and the instructions of how to make the meal, along with the list of ingredients.
-When a user clicks a button called "new recipe", it should show a new random and update the content on the page using JavaScript.
-Use the Axios API.*/

//DOM Elements
const mealImg = document.getElementById("meal-img");
const mealName = document.getElementById("meal-name");
const ingredientsList = document.getElementById("ingredients");
const instructions = document.getElementById("instructions");
const youtubeBtn = document.getElementById("youTube");
const newRecipeBtn = document.getElementById("new-btn");

//Function for fetching recipe using Axios
async function fetchRandomRecipe() {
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
    } catch (error) {
        console.error("Error fetching recipe:", error);
    }
} 


// Load recipe on page load
document.addEventListener("DOMContentLoaded", fetchRandomRecipe);

// New recipe button
document.getElementById("new-btn").addEventListener("click", fetchRandomRecipe);
