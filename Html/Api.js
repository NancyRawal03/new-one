async function getWeather(){
    let city = document.getElementById("search").value;

    if(city==""){
        city="";
    }
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geo.json();

const lat = geoData.results[0].latitude;
const lon = geoData.results[0].longitude;

    const weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,wind_speed_10m,relative_humidity_2m`);

const data = await weather.json();
document.getElementById("city").innerHTML = geoData.results[0].name;
document.getElementById("temp").innerHTML = Math.round(data.current.temperature_2m) + "C";
document.getElementById("wind").innerHTML = "Wind :" + data.current.wind_speed_10m + "km/h";
document.getElementById("humidity").innerHTML = "Humidity :" + data.current.relative_humidity_2m +  "%";

}



getWeather();