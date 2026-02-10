function fetchWeather() {
    let searchInput = document.getElementById("search").value;
    let weatherDataSection = document.getElementById("weather-data");
    weatherDataSection.style.display = "block";
    let apiKey = "a7ab831412621a7f6d6f72b165a8ac6d";
    if (searchInput == "") {
        weatherDataSection.innerHTML = `
        <div>
            <h2>Empty Input!</h2>
            <p>Please try again with a valid <u>city name</u>.</p>
        </div>
        `;
        return;
    }
    async function  getLonAndLat(){
        const countryCode = 91;
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;
        const response = await fetch(geocodeURL);
        if(!response.ok){
            console.log("Bad response",response.status);
        }
    }
}