class WeatherUI{
constructor(){
this.current=document.getElementById('currentWeather');
this.forecast=document.getElementById('forecast');
this.unit='C';
}
showLoading(){
this.current.innerHTML='<p class="loading">Loading...</p>';
this.forecast.innerHTML='';
}
showError(msg){
this.current.innerHTML=`<p class="error">${msg}</p>`;
}
displayCurrent(d){
this.current.innerHTML=`
<div class="card">
<h2>${d.name}, ${d.sys.country}</h2>
<h3>${Math.round(d.main.temp)}°${this.unit}</h3>
<p>${d.weather[0].description}</p>
<p>Humidity: ${d.main.humidity}%</p>
<p>Wind: ${d.wind.speed} m/s</p>
</div>`;
}
displayForecast(d){
const days=d.list.filter(i=>i.dt_txt.includes('12:00:00'));
this.forecast.innerHTML=`<h2>5-Day Forecast</h2>
<div class="forecast">
${days.map(day=>`
<div class="forecast-card">
<p>${new Date(day.dt_txt).toDateString()}</p>
<p>${Math.round(day.main.temp)}°${this.unit}</p>
<p>${day.weather[0].main}</p>
</div>`).join('')}
</div>`;
}
}