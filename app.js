const inputUser = document.getElementById("userName");
const fetchData = document.getElementById("searchButton");
const resultsArea = document.getElementById("result");

fetchData.addEventListener("click", function(){
    const typedText = inputUser.value;

    if (typedText === "") {
        resultsArea.innerHTML = "<p style='color: red;'> Error: You need to enter a name! </p>";

    } else {
        resultsArea.innerHTML = "<p style='color: green;'>Retrieving data from</p>";
    }

});