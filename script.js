const apiKey = "884522c55c4f2682985d578d31bfe6d6"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q="

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (!response.ok) {
        document.querySelector(".error").style.display = "block"
        document.querySelector(".weather").style.display = "none"
    }

    else {
        var Wdata = await response.json();


        console.log(Wdata)

        document.querySelector(".city").innerHTML = Wdata.name;
        document.querySelector(".temp").innerHTML = Math.round(Wdata.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = Wdata.main.humidity + "%";
        document.querySelector(".wind").innerHTML = Wdata.wind.speed + " km/hr";


        if (Wdata.weather[0].main == "Clouds") {
            document.querySelector(".weathericon").src = "assets/images/clouds.png"
        }
        else if (Wdata.weather[0].main == "Clear") {
            document.querySelector(".weathericon").src = "assets/images/clear.png"
        }
        else if (Wdata.weather[0].main == "Rain") {
            document.querySelector(".weathericon").src = "assets/images/rain.png"
        }
        else if (Wdata.weather[0].main == "Mist") {
            document.querySelector(".weathericon").src = "assets/images/mist.png"
        }
        else if (Wdata.weather[0].main == "Drizzle") {
            document.querySelector(".weathericon").src = "assets/images/drizzle.png"
        }

        document.querySelector(".error").style.display = "none"
        document.querySelector(".weather").style.display = "block"
    }

}


// checkWeather()


document.querySelector("button").addEventListener("click", (() => {
    
    let cityname = document.getElementById("entercityname")
    let city = cityname.value.trim()
    if(city){

        checkWeather(city)

    }

}))



