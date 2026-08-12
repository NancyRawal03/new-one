
async function getWeather(){
    const weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,weather_code`);
    const result = await weather.json();
console.log(result);
}
getWeather();
 