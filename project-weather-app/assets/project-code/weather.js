const cityInput=  document.querySelector(".city-input")
const searchBtn=  document.querySelector(".search-btn")
const apiKey= "8384265e06626ce43800c071a1db9823"
const notFound =document.querySelector(".not-found")
const searchCity =document.querySelector(".search-city")
const weatherInfo = document.querySelector(".weather-info")
const countryTxt= document.querySelector(".country-txt")
const tempTxt=document.querySelector(".temperature")
const conditionTxt=document.querySelector(".weather-condition")
const humidityTxt = document.querySelector(".humidity-value-txt")
const windTxt = document.querySelector(".winds-value-txt")
const weatherSummaryImg =document.querySelector(".weather-summary-img")
const currentDateTxt = document.querySelector(".current-date-txt")
const forecastItemsContainer = document.querySelector(".forecast-item-container")



searchBtn.addEventListener('click',() =>
{ if (cityInput.value.trim() != "") {
    
}

    updateWeatherInfo(cityInput.value)
    cityInput.value =""
    cityInput.blur()
})

cityInput.addEventListener("keydown" , (event)=>{
   if (event.key == "Enter" &&
    cityInput.value.trim() != ""
   ) {
        updateWeatherInfo(cityInput.value)
         cityInput.value =""
         cityInput.blur()
   }
})

async function getFetchData(endPoint,city){  
     const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`
     const response = await fetch(apiUrl);
     return response.json()
}
function getWeatherIcon(id){
 if(id <= 232) return "thunderstorm.svg"
 if(id <= 321) return "drizzle.svg"
 if(id <= 531) return "rain.svg"
 if(id <= 622) return "snow.svg"
 if(id <= 800) return "clear.svg"
 if(id <= 781) return "atmosphere.svg"
  else return "clouds.svg"

 }

  function getCurrentDate(){
    const currentDate = new Date()
    const opt ={
        weekday : "short",
        day :"2-digit",
        month:"short"
    }
    return currentDate.toLocaleDateString("en-GB", opt );
  }
  
    

 async function updateWeatherInfo(city) {
    const weatherData =await getFetchData("weather",city)
    console.log(weatherData);
    if(weatherData.cod != 200){
        showDisplaySection(notFound)
        return;
    }
    console.log(weatherData);
    const{
        name: country,
        main: {temp ,humidity},
        weather :[{id, main}],
        wind:{speed}
    }=weatherData
  
  
    countryTxt.textContent= country
    conditionTxt.textContent=main
    tempTxt.textContent=  Math.round(temp) + "°C" 
    humidityTxt.textContent=humidity + '%'
    windTxt.textContent= speed + 'm/s'



   currentDateTxt.textContent=getCurrentDate() 
//    console.log(currentDateTxt)

    weatherSummaryImg.src=`../weather/${getWeatherIcon(id)}`
    await updateForecastInfo(city)
    showDisplaySection(weatherInfo)
 }async function updateForecastInfo(city) {

    const forecastData = await getFetchData('forecast', city);

    const timeTaken = "12:00:00";

    const todayDate =
        new Date().toISOString().split("T")[0];

    // CLEAR OLD FORECASTS
    forecastItemsContainer.innerHTML = "";

    forecastData.list.forEach(forecastWeather => {

        if (
            forecastWeather.dt_txt.includes(timeTaken) &&
            !forecastWeather.dt_txt.includes(todayDate)
        ) {

            updateForecastItems(forecastWeather);
        }
    });
}


function updateForecastItems(weatherData) {

    const {
        dt_txt: date,
        weather: [{ id }],
        main: { temp }
    } = weatherData;

    const dateTaken = new Date(date);

    const dateOpt = {
        day: '2-digit',
        month: 'short'
    };

    const dateResult =
        dateTaken.toLocaleDateString('en-US', dateOpt);

    const forecastItem = `
    
        <div class="forecast-item">
            <h4 class="forecast-item-date">${dateResult}</h4>

            <img src="../weather/${getWeatherIcon(id)}"
                 class="forecast-item-img">

            <h4 class="forecast-item-temp">
                ${Math.round(temp)}°C
            </h4>
        </div>
    `;

    forecastItemsContainer.insertAdjacentHTML(
        'beforeend',
        forecastItem
    );
}

 function showDisplaySection(section){
    [searchCity, weatherInfo , notFound ]
    .forEach(section => section.style.display ='none')
     section.style.display=`flex`;
 }
