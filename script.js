const recipeInput = document.getElementById("recipeInput");
const searchBtn = document.getElementById("searchBtn");
const recipes = document.querySelector(".recipes");
const loading = document.querySelector(".loading");

async function getRecipes(url) {
  try {
    loading.textContent = "Loading...";
    const response = await fetch(url);
    const data = await response.json();

    if (data.meals === null) {
      alert("Recipes not found!");
      return;
    }

    recipes.innerHTML = "";

    data.meals.forEach((meal) => {
      recipes.innerHTML += `
    <div class="recipe">
        <img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p>Category: ${meal.strCategory}</p>
        <p>Area: ${meal.strArea}</p>
        <button class="viewBtn" onclick="window.open('${meal.strYoutube}', '_blank')">
        View Recipe
        </button>
    </div>
    `;
    });
  } catch (error) {
    alert("Somthing went worng!");
  } finally {
    loading.textContent = "";
  }
}

searchBtn.addEventListener("click", () => {
  const inputValue = recipeInput.value.trim();

  if (inputValue === "") {
    alert("Enter recipe!");
    return;
  }

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`;

  getRecipes(url);
});

recipeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
