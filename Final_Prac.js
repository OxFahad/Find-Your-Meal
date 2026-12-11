var allMeals = [];

function searchMeal() {

    var mealName = document.getElementById("searchInput").value;
    var resultLimit = parseInt(document.getElementById("resultLimit").value);

    var apiURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + mealName;

    fetch(apiURL)
        .then(response => response.json())
        .then(data => {

            allMeals = data.meals || [];

            var result = "";

            for (var i = 0; i < allMeals.length && i < resultLimit; i++) {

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

            if (allMeals.length > resultLimit) {
                document.getElementById("showAllBtn").hidden = false;
            } else {
                document.getElementById("showAllBtn").hidden = true;
            }

        });

}

function showAllMeals() {

    var result = "";

    for (var i = 0; i < allMeals.length; i++) {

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

    document.getElementById("showAllBtn").hidden = true;

}

