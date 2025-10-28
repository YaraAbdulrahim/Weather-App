import { useState } from "react";
const  SearchBar = ({ fetchWeather }) => {

const[city,setCity] = useState("");

const handleSubmit =(e) => {
e.preventDefault();
if (city.trim()) {
    fetchWeather(city);
    setCity('');
  }
};


return(
<div className="">
<form className="flex" onSubmit={handleSubmit}>
    <input type="text" placeholder="Enter City Name" value={city} onChange={(e) => setCity(e.target.value)} className="text-white flex-1 p-2 border border-gray-300 rounded-l-lg outline-none border-r-0 " />
    <button className="text-white bg-blue-800 border cursor-pointer p-2 hover:bg-blue-950 border-1-0 rounded-r-lg" type="submit"> Search </button>
    </form>

</div>

)



};
export default SearchBar;