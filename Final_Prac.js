function searchMeal() {

    var mealName = document.getElementById("searchInput").value;

    var apiURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + mealName;

    fetch(apiURL)
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });

}
