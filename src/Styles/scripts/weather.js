
function LoadWeatherData(cityName){

    var API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=e96221c0f34fe6cc6d10adaaabf6f404&units=metric`;



     fetch(API_URL)

     .then(function(response){

         return response.json();

     })

     .then(function(weatherObject){

         document.getElementById("lblCity").textContent = weatherObject.name;

         document.getElementById("lblTemp").innerHTML = `${weatherObject.main.temp}<sup>&deg;</sup> C`;

         document.getElementById("lblDescription").innerHTML = `${weatherObject.weather[0].description.toUpperCase()} <br> Feels Like ${weatherObject.main.feels_like}&deg;`

         document.getElementById("lblHumidity").innerHTML= weatherObject.main.humidity + "%";

         document.getElementById("progressbar").style.width = `${weatherObject.main.humidity}%`;

     })

}



function SearchClick(){



     var cityName = document.getElementById("txtCity").value;

     LoadWeatherData(cityName);

     



}
