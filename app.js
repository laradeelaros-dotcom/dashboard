const inputUser = document.getElementById("userName");
const fetchData = document.getElementById("searchButton");
const resultsArea = document.getElementById("result");

fetchData.addEventListener("click", async function(){
    const typedText = inputUser.value;


    if (typedText === "") {
        resultsArea.innerHTML = "<p style='color: red;'> Error: You need to enter a name! </p>";
        return; //o return serve para que a função seja parada aqui se estiver vazio
    } 

    resultsArea.innerHTML = "<p style='color: green;'>retrieving data from the server</p>";

    try {
        const response = await fetch(`https://api.github.com/users/${typedText}`);

        if (!response.ok) {
            throw new Error("User not found in the database");
        }


        const data = await response.json();

    //Renderização de dados de sucesso.
        resultsArea.innerHTML = `
            <div style="border: 1px solid #ccc; padding: 15px; margin-top: 10px; border-radius: 5px;">
                <h2>${data.name || data.login}</h2>
                <p><strong>Bibliography:</strong> ${data.bio || "This user does not have a biography."}</p>
                <p><strong>Public repositories</strong> ${data.public_respos}</p>
                <p><strong>followers</strong> ${data.followers}</p>
            </div>
        `;

    } catch (error) {
        resultsArea.innerHTML = `<p style="color: red;"> An error occurred: ${error.message}</p>`;
    }

});