const spinner = document.getElementById('loading-spinner');
spinner.classList.add('hidden');

// Required: Use async/await OR .then() for API calls
// Required: Use try/catch OR .catch() for error handling

function displayCountry (country){
    document.getElementById('country-info').innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital[0]}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;
}

async function displayBorders(country){
        document.getElementById('bordering-countries').innerHTML += `
            <section>
                <p>${country.name.common}</p>
                <img src="${country.flags.svg}" alt="${country.name.common} flag">
            </section>
        `;   
}

async function searchCountry(countryName) {
    try {
        // Show loading spinner
        spinner.style.display = "block";
        //spinner.classList.remove('hidden');
        // Fetch country data // Example API call
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
        const data = await response.json();
        console.log(data);
        
        // Update DOM // Example DOM updates
        const country = data[0];
        displayCountry(country);
        
        // Fetch bordering countries
        if (country.borders) {
            document.getElementById('bordering-countries').innerHTML = ""; // Clear previous borders
            for (const code of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}?fullText=true`);
                const borderData = await borderResponse.json();
                displayBorders(borderData[0]);
            }
            
        } else {
            document.getElementById('bordering-countries').innerHTML = '<p>No bordering countries.</p>';
        }

        
        
        // Update bordering countries section
    } catch (error) {
        document.getElementById('error-message').innerHTML = `<p>Error: ${error.message}</p>`;
    } finally {
        // Hide loading spinner
        spinner.style.display = "none";
    }
}

// Event listeners
document.getElementById('search-btn').addEventListener('click', () => {
    const country = document.getElementById('country-input').value;
    searchCountry(country);
});