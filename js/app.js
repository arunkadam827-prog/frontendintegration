const ws=new WeatherService();
const ui=new WeatherUI();
const searchBtn=document.getElementById('searchBtn');
const unitToggle=document.getElementById('unitToggle');
const input=document.getElementById('searchInput');

async function load(city){
try{
ui.showLoading();
StorageService.saveCity(city);
const cur=await ws.getCurrentWeather(city);
const fore=await ws.getForecast(city);
ui.displayCurrent(cur);
ui.displayForecast(fore);
}catch(e){ui.showError('City not found or API error');}
}

searchBtn.onclick=()=>load(input.value);
unitToggle.onclick=()=>{
ui.unit=ui.unit==='C'?'F':'C';
unitToggle.textContent=ui.unit==='C'?'Switch to °F':'Switch to °C';
load(StorageService.getCity());
};

load(StorageService.getCity());