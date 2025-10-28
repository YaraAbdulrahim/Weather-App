import React from "react";
const WeatherCard =({weather}) => {
if (!weather) return null; // لو ما فيه بيانات، ما يعرض شيء

return(
<div className="mt-6">
<h2  className="text-white text-center text-2xl font-semibold">{weather.name},{weather.sys.country}</h2>
<div className="flex justify-center items-center mt-4 ">
<img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
          className="w-16 h-16"
 />


 <p className="text-2xl font-bold text-white">
    {Math.round (weather.main.temp)} °C
 </p>

</div>
<p className="text-center text-gray-400  capitalize">
    {weather.weather[0].description}
</p>
<div className="grid grid-cols-2 gap-4 mt-6">
   <div className="text-center">
  <p className="text-gray-400 text-center"> Humidity </p>
  <p className="text-white text-center">{weather.main.humidity} %</p>
    </div> 
    <div>
  <p className="text-gray-400  text-center"> Wind </p>
  <p className="text-white text-center">{weather.main.speed} m/s</p>
    </div> 
    <div>
    <p className="text-gray-400  text-center"> Pressure </p>
  <p className="text-white text-center">{weather.main.pressure} hPa</p>
    </div> 
    <div>
    <p className="text-gray-400  text-center"> Feels like  </p>
  <p className="text-white text-center">{Math.round (weather.main.temp)} °C</p>
    </div> 
    
</div>
</div>
)


};

export default WeatherCard;