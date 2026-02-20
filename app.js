const RecipeApp = (() => {
  // Private recipe data (nested steps for recursion)
  const recipes = [
    {
      name: "Pasta",
      ingredients: ["Pasta", "Salt", "Water", "Sauce"],
      steps: [
        "Boil water",
        {
          text: "Prepare sauce",
          substeps: [
            "Heat oil",
            "Add garlic",
            "Add tomato sauce"
          ]
        },
        "Mix pasta with sauce"
      ]
    },
    {
      name: "Sandwich",
      ingredients: ["Bread", "Butter", "Vegetables"],
      steps: [
        "Spread butter",
        {
          text: "Add fillings",
          substeps: [
            "Add tomato",
            "Add cucumber",
            "Add cheese"
          ]
        },
        "Close and serve"
      ]
    }
  ];

  // Render all recipes
  const renderRecipes = () => {
    const container = document.getElementById("recipeContainer");
    container.innerHTML = "";

    recipes.forEach((recipe, index) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h2>${recipe.name}</h2>
        <button data-type="ingredients" data-index="${index}">
          Show Ingredients
        </button>
        <button data-type="steps" data-index="${index}">
          Show Steps
        </button>
        <div id="content-${index}" class="content"></div>
      `;

      container.appendChild(card);
    });
  };

  // Recursive function to render nested steps
  const renderSteps = (steps) => {
    let html = "<ul>";

    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li>${step}</li>`;
      } else {
        html += `<li>${step.text}`;
        html += renderSteps(step.substeps); // recursion
        html += `</li>`;
      }
    });

    html += "</ul>";
    return html;
  };

  // Event Delegation
  const setupEventListeners = () => {
    document
      .getElementById("recipeContainer")
      .addEventListener("click", (e) => {
        const type = e.target.getAttribute("data-type");
        const index = e.target.getAttribute("data-index");

        if (!type) return;

        const contentDiv = document.getElementById(`content-${index}`);

        if (type === "ingredients") {
          contentDiv.innerHTML = `
            <ul>
              ${recipes[index].ingredients
                .map(item => `<li>${item}</li>`)
                .join("")}
            </ul>
          `;
        }

        if (type === "steps") {
          contentDiv.innerHTML = renderSteps(recipes[index].steps);
        }
      });
  };

  // Init app
  const init = () => {
    renderRecipes();
    setupEventListeners();
  };

  return { init };
})();

// Start the app
RecipeApp.init();