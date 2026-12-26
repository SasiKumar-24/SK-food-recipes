const recipeContainer = document.getElementById("popularRecipes");
const searchInput = document.getElementById("recipeSearch");
const categoryFilter = document.getElementById("categoryFilter");
const recipeModal = document.getElementById("recipeModal");
const closeModal = document.getElementById("closeModal");
const favCountBadge = document.getElementById("favCountBadge");

const FAVORITES_STORAGE_KEY = "sk_food_recipes_favorites_v1";
let showFavoritesOnly = false;
let currentModalRecipeId = null;

const categoryImages = {
    "Veg": "images/veg/veg-category.jpeg",
    "Non-Veg": "images/nonveg/non-veg-category.jpeg",
    "Sweets": "images/sweets/sweets-category.jpeg",
    "Beverages": "images/beverages/beverages-category.jpeg"
};

// FAVOURITES STORAGE HELPERS
function getFavorites() {
    try {
        const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
        return [];
    }
}

function saveFavorites(ids) {
    try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...new Set(ids.map(String))]));
    } catch {
        // Ignore storage errors in restricted browsing modes
    }
}

function isFavorite(id) {
    return getFavorites().includes(String(id));
}

function updateFavoriteBadge() {
    if (favCountBadge) {
        favCountBadge.textContent = String(getFavorites().length);
    }
}

function syncModalFavoriteButton(recipeId) {
    const modalFavBtn = document.getElementById("modalFavBtn");
    if (!modalFavBtn || recipeId == null) return;

    const saved = isFavorite(recipeId);
    modalFavBtn.classList.toggle("is-favorite", saved);
    modalFavBtn.setAttribute("aria-pressed", String(saved));
    modalFavBtn.textContent = saved ? "♥ Saved in Favourites" : "♡ Save to Favourites";
}

function toggleFavorite(id) {
    const key = String(id);
    const current = new Set(getFavorites());

    if (current.has(key)) {
        current.delete(key);
    } else {
        current.add(key);
    }

    saveFavorites(Array.from(current));
    updateFavoriteBadge();

    document.querySelectorAll(`.fav-btn[data-recipe-id="${key}"]`).forEach(btn => {
        const saved = current.has(key);
        btn.classList.toggle("is-favorite", saved);
        btn.setAttribute("aria-pressed", String(saved));
        btn.textContent = saved ? "♥" : "♡";
        btn.title = saved ? "Remove from favourites" : "Save to favourites";
    });

    if (String(currentModalRecipeId) === key) {
        syncModalFavoriteButton(key);
    }

    if (showFavoritesOnly) {
        filterRecipes();
    }
}

// DISPLAY RECIPES
function displayRecipes(list) {
    recipeContainer.innerHTML = "";

    if (list.length === 0) {
        recipeContainer.innerHTML = showFavoritesOnly
            ? `<div class="favorites-empty-state"><h3>No saved favourites yet</h3><p>Tap the heart icon on any recipe card to save it here.</p></div>`
            : `<p class="no-results">No recipes found.</p>`;
        return;
    }

    list.forEach(recipe => {
        const card = document.createElement("article");
        card.className = "recipe-card";
        card.dataset.recipeId = String(recipe.id);

        const saved = isFavorite(recipe.id);
        const favButton = document.createElement("button");
        favButton.type = "button";
        favButton.className = `fav-btn${saved ? " is-favorite" : ""}`;
        favButton.dataset.recipeId = String(recipe.id);
        favButton.setAttribute("aria-label", `Toggle favourite for ${recipe.name}`);
        favButton.setAttribute("aria-pressed", String(saved));
        favButton.title = saved ? "Remove from favourites" : "Save to favourites";
        favButton.textContent = saved ? "♥" : "♡";
        favButton.addEventListener("click", event => {
            event.stopPropagation();
            toggleFavorite(recipe.id);
        });

        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = recipe.name;

        image.onerror = function () {
            this.onerror = null;
            this.src = categoryImages[recipe.category];
        };

        const info = document.createElement("div");
        info.className = "recipe-card-info";

        const category = document.createElement("span");
        category.className = "recipe-category";
        category.textContent = recipe.category;

        const title = document.createElement("h3");
        title.textContent = recipe.name;

        const button = document.createElement("button");
        button.className = "view-recipe-btn";
        button.textContent = "View Recipe →";

        button.addEventListener("click", () => {
            openRecipe(recipe.id);
        });

        info.append(category, title, button);
        card.append(favButton, image, info);

        recipeContainer.appendChild(card);
    });
}

// SEARCH, CATEGORY, AND FAVOURITES FILTER
function filterRecipes() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const favSet = new Set(getFavorites());

    const filtered = recipes.filter(recipe => {
        const matchesSearch =
            recipe.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            recipe.category === selectedCategory;

        const matchesFavorites =
            !showFavoritesOnly ||
            favSet.has(String(recipe.id));

        return matchesSearch && matchesCategory && matchesFavorites;
    });

    displayRecipes(filtered);
}

// SAFE TEXT UPDATE
function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// DISPLAY ARRAY CONTENT
function displayList(id, items, emptyMessage, listTag = "ul") {
    const element = document.getElementById(id);

    if (!element) return;

    element.innerHTML = "";

    if (!items || items.length === 0) {
        element.textContent = emptyMessage;
        return;
    }

    const list = document.createElement(listTag === "ol" ? "ol" : "ul");

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    element.appendChild(list);
}
// OPEN RECIPE DETAILS
function openRecipe(id) {
    const recipe = recipes.find(item => item.id === id);

    if (!recipe) return;
    currentModalRecipeId = recipe.id;

    const modalImage = document.getElementById("modalImage");

    if (modalImage) {
        modalImage.src = recipe.image;
        modalImage.alt = recipe.name;

        modalImage.onerror = function () {
            this.onerror = null;
            this.src = categoryImages[recipe.category];
        };
    }

    setText("modalCategory", recipe.category);
    setText("modalTitle", recipe.name);

    setText(
        "modalDescription",
        `Discover how to prepare delicious ${recipe.name}.`
    );

    // RECIPE TIME AND SERVINGS
    setText("modalPrepTime", recipe.prepTime || "Not available");
    setText("modalCookTime", recipe.cookTime || "Not available");
    setText("modalServings", recipe.servings || "Not available");

    // INGREDIENTS
    displayList(
        "modalIngredients",
        recipe.ingredients,
        "Ingredients not available."
    );

   // COOKING STEPS
    displayList(
        "modalSteps",
        recipe.steps,
        "Cooking instructions not available.",
        "ol"
    );

    // COOKING TIPS
    setText(
        "modalTips",
        recipe.tips || "No cooking tips available."
    );

    // SERVING SUGGESTIONS
    setText(
        "modalServing",
        recipe.serving || "Serve hot and enjoy!"
    );

    syncModalFavoriteButton(recipe.id);

    recipeModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

// CLOSE RECIPE MODAL
function closeRecipe() {
    recipeModal.classList.remove("active");
    document.body.style.overflow = "";
    currentModalRecipeId = null;
}

closeModal.addEventListener("click", closeRecipe);

recipeModal.addEventListener("click", event => {
    if (event.target === recipeModal) {
        closeRecipe();
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        recipeModal.classList.contains("active")
    ) {
        closeRecipe();
    }
});

// OPTIONAL MODAL FAVOURITE BUTTON
const modalFavBtn = document.getElementById("modalFavBtn");
if (modalFavBtn) {
    modalFavBtn.addEventListener("click", () => {
        if (currentModalRecipeId != null) {
            toggleFavorite(currentModalRecipeId);
        }
    });
}

// PRINT RECIPE BUTTON
const printRecipeBtn = document.getElementById("printRecipeBtn");
if (printRecipeBtn) {
    printRecipeBtn.addEventListener("click", () => {
        window.print();
    });
}

// FAVOURITE FILTER TABS
document.querySelectorAll(".filter-tab-btn[data-filter-mode]").forEach(tab => {
    tab.addEventListener("click", () => {
        showFavoritesOnly = tab.dataset.filterMode === "favorites";
        document.querySelectorAll(".filter-tab-btn[data-filter-mode]").forEach(btn => {
            btn.classList.toggle("active", btn === tab);
        });
        filterRecipes();
    });
});

// CATEGORY LINKS
document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", () => {
        categoryFilter.value = link.dataset.category;
        searchInput.value = "";
        filterRecipes();
    });
});

// SEARCH AND FILTER EVENTS
searchInput.addEventListener("input", filterRecipes);
categoryFilter.addEventListener("change", filterRecipes);

// INITIAL DISPLAY
updateFavoriteBadge();
displayRecipes(recipes);