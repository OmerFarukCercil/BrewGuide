const searchInput = document.getElementById("search-input");
const methodFilter = document.getElementById("method-filter");
const resultCount = document.getElementById("result-count");
const statusText = document.getElementById("status");
const grid = document.getElementById("recipe-grid");
let allRecipes = [];

function createRecipeCard(recipe)
{
    const card = document.createElement("article");
    card.className = "card";
    const image = document.createElement("img");
    image.className = "card-image";
    image.src = recipe.image;
    image.alt = recipe.alt;
    const body = document.createElement("div");
    body.className = "card-body";
    const method = document.createElement("p");
    method.className = "card-method";
    method.textContent = recipe.method;
    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = recipe.name;
    const author = document.createElement("p");
    author.className = "card-author";
    author.textContent = "By " + recipe.author;
    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = recipe.description;
    body.append(method, title, author, description);
    card.append(image,body);
    return card;
}
function showRecipes(recipes)
{
    grid.replaceChildren();
    for (let i = 0; i < recipes.length; i++) {
        grid.append(createRecipeCard(recipes[i]));
    }
    resultCount.textContent = "Showing " + recipes.length + " of " + allRecipes.length + " recipes";
}

async function loadRecipes() {
    statusText.textContent = "Loading recipes...";    
    statusText.classList.add("is-loading");
    statusText.hidden = false;
    try {
        const response = await fetch("data/recipes.json");
        if (!response.ok) {
            throw new Error("Recipes couldn't be fetched");
        }
        allRecipes = await(response.json());
        statusText.hidden = true;
        statusText.classList.remove("is-loading");
        showRecipes(allRecipes);
    } catch (error) {
        statusText.classList.remove("is-loading");
        statusText.classList.add("is-error");
        statusText.textContent = "Could not load the recipes. Please try again later.";
    }
    
}
loadRecipes();

function applyFilters() 
{
    const searchText = searchInput.value.trim().toLowerCase();
    const chosenMethod = methodFilter.value;
   const filtered = allRecipes.filter((recipe) => {
    if (chosenMethod === "all" || recipe.method === chosenMethod) {
        const recipeText = (recipe.name + " " + recipe.method + " " + recipe.author + " " + recipe.description + " " + recipe.tags.join(" ")).toLowerCase();
        if(recipeText.includes(searchText))
        {
            return true;
        };
    }
    return false;
});
showRecipes(filtered);
}
searchInput.addEventListener("input",applyFilters);
methodFilter.addEventListener("change", applyFilters);
