var allMeals = [];

function searchMeal() {

    var mealName = document.getElementById("searchInput").value.trim();
    var resultLimit = parseInt(document.getElementById("resultLimit").value);

    var mealResults = document.getElementById("mealResults");
    var showAllBtn = document.getElementById("showAllBtn");

    mealResults.innerHTML = "";
    showAllBtn.hidden = true;
    allMeals = [];

    if (mealName == "") {
        mealResults.innerHTML = "<p>Please enter a meal name.</p>";
        return;
    }

    if (isNaN(resultLimit) || resultLimit < 1) {
        mealResults.innerHTML = "<p>Please enter a valid result number.</p>";
        return;
    }

    mealResults.innerHTML = "<p>Loading meals...</p>";

    var apiURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(mealName);

    fetch(apiURL)
        .then(response => {
            if (!response.ok) {
                throw new Error("API request failed");
            }
            return response.json();
        })
        .then(data => {

            allMeals = data.meals || [];

            if (allMeals.length == 0) {
                mealResults.innerHTML = "<p>No meals found. Try another search.</p>";
                return;
            }

            displayMeals(resultLimit);

        })
        .catch(error => {
            mealResults.innerHTML = "<p>Something went wrong. Please try again.</p>";
            console.log(error);
        });

}

function displayMeals(limit) {

    var result = "";

    for (var i = 0; i < allMeals.length && i < limit; i++) {

        result += `
            <div class="meal-card">
                <img src="${allMeals[i].strMealThumb}" width="200">
                <h3>${allMeals[i].strMeal}</h3>
                <p>Meal ID: ${allMeals[i].idMeal}</p>
                <h4>${allMeals[i].strMeal}</h4>
                <p>${allMeals[i].strInstructions}</p>
            </div>
        `;

    }

    document.getElementById("mealResults").innerHTML = result;

    document.getElementById("showAllBtn").hidden = allMeals.length <= limit;

}

function showAllMeals() {
    displayMeals(allMeals.length);
}

document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchMeal();
    }
});
