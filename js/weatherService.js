class WeatherService {
async fetchJSON(url){
const res = await fetch(url);
if(!res.ok) throw new Error('API Error');
return res.json();
}
getCurrentWeather(city){
return this.fetchJSON(`${CONFIG.BASE_URL}/weather?q=${city}&units=metric&appid=${CONFIG.API_KEY}`);
}
getForecast(city){
return this.fetchJSON(`${CONFIG.BASE_URL}/forecast?q=${city}&units=metric&appid=${CONFIG.API_KEY}`);
}
}