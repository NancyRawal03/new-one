async function getWeather(){
    let city = document.getElementById("search").value;

    if(city==""){
        city="Delhi";
    }
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geo.json();
}
const lat = geoData.results[0].latitude;
const lon = geoData.results[0].longitude;

    const weather = await fetch
    (`https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,weather_code`);

const data = await weather.json();
document.getElementById("city").innerHTML = geoData.results[0].name;
document.getElementById("city").innerHTML = Math.round(data.current.temperaure_2m) + "C";




getWeather();