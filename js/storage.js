class StorageService{
static saveCity(city){localStorage.setItem('city',city);}
static getCity(){return localStorage.getItem('city')||'New York';}
}