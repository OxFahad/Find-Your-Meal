
var allMeals = [];

function scrollToResults() {
    var results = document.querySelector(".results-section");

    if (results) {
        results.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function searchMeal() {

    var mealName = document.getElementById("searchInput").value.trim();
    var resultLimit = parseInt(document.getElementById("resultLimit").value);

    var mealResults = document.getElementById("mealResults");
    var showAllBtn = document.getElementById("showAllBtn");
    var resultCount = document.getElementById("resultCount");

    mealResults.innerHTML = "";
    showAllBtn.hidden = true;
    allMeals = [];

    if (mealName == "") {
        mealResults.innerHTML = "<div class='col-12 alert alert-warning'>Please enter a meal name.</div>";
        resultCount.innerText = "No search entered";
        scrollToResults();
        return;
    }

    if (isNaN(resultLimit) || resultLimit < 1) {
        mealResults.innerHTML = "<div class='col-12 alert alert-warning'>Please enter a valid result number.</div>";
        resultCount.innerText = "Invalid quantity";
        scrollToResults();
        return;
    }

    mealResults.innerHTML = `
        <div class="col-12 text-center py-5">
            <div class="spinner-border text-success"></div>
            <p class="mt-3">Discovering delicious meals...</p>
        </div>
    `;

    resultCount.innerText = "Searching...";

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
                mealResults.innerHTML = `
                    <div class="col-12">
                        <div class="alert alert-warning text-center">
                            <h5>No meals found!</h5>
                            <p class="mb-0">Try another meal name.</p>
                        </div>
                    </div>
                `;

                resultCount.innerText = "0 meals found";
                scrollToResults();
                return;
            }

            displayMeals(resultLimit);

        })
        .catch(error => {

            mealResults.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger text-center">
                        <h5>Something went wrong!</h5>
                        <p class="mb-0">Please check your internet connection and try again.</p>
                    </div>
                </div>
            `;

            resultCount.innerText = "Search failed";
            scrollToResults();
            console.log(error);

        });

}

function displayMeals(limit) {

    var result = "";

    for (var i = 0; i < allMeals.length && i < limit; i++) {

        var meal = allMeals[i];
        var instructions = meal.strInstructions || "No cooking instructions available.";
        var shortText = instructions.substring(0, 180);

        result += `
            <div class="col">
                <div class="card h-100">

                    <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">

                    <div class="card-body">

                        <span class="badge bg-success mb-3">
                            Recipe ID: ${meal.idMeal}
                        </span>

                        <h5 class="card-title">${meal.strMeal}</h5>

                        <h6>Cooking Instructions</h6>

                        <p class="card-text" id="instructions-${meal.idMeal}">
                            ${shortText}${instructions.length > 180 ? "..." : ""}
                        </p>

                        ${instructions.length > 180 ? `
                            <button class="btn btn-sm btn-outline-success"
                                id="instructionBtn-${meal.idMeal}"
                                onclick="toggleInstructions('${meal.idMeal}')">
                                Read More
                            </button>
                        ` : ""}

                    </div>

                </div>
            </div>
        `;

    }

    document.getElementById("mealResults").innerHTML = result;

    document.getElementById("resultCount").innerText =
        "Showing " + Math.min(limit, allMeals.length) +
        " of " + allMeals.length + " meals";

    document.getElementById("showAllBtn").hidden =
        allMeals.length <= limit;

    scrollToResults();

}

function showAllMeals() {
    displayMeals(allMeals.length);
}

function toggleInstructions(mealId) {

    var meal = allMeals.find(item => item.idMeal == mealId);

    var instructionText = document.getElementById("instructions-" + mealId);
    var instructionBtn = document.getElementById("instructionBtn-" + mealId);

    if (!meal || !instructionText || !instructionBtn) {
        return;
    }

    if (instructionBtn.innerText == "Read More") {

        instructionText.innerText = meal.strInstructions || "No cooking instructions available.";
        instructionBtn.innerText = "Read Less";

    } else {

        var instructions = meal.strInstructions || "No cooking instructions available.";

        instructionText.innerText = instructions.substring(0, 180) +
            (instructions.length > 180 ? "..." : "");

        instructionBtn.innerText = "Read More";

    }

}

document.getElementById("searchInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchMeal();
    }

});
