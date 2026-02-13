const apiKey="e8a2313afc8e0317f34dcec7b0d3334b";
const apiURL="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".whether-icon");
const error=document.querySelector(".error");


async function checkWeather(city){
    const response=await fetch(apiURL+city+`&appid=${apiKey}`);
    if(response.status==404){
        error.style.display="Block";
        document.querySelector(".weather").style.display="none";

    }else{

    
    let data=await response.json();

    
    

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".speed").innerHTML=data.wind.speed+" km/h";
    document.querySelector(".weather").style.display="Block";
    
    

    if(data.weather[0].main=="Clouds"){
          weatherIcon.src="./images/clouds.png";
    }else if(data.weather[0].main=="Clear"){
          weatherIcon.src="./images/clear.png";

    }else if(data.weather[0].main=="Drizzle"){
          weatherIcon.src="./images/drizzle.png";

    }else if(data.weather[0].main=="Mist"){
        weatherIcon.src="./images/mist.png";
    }else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="./images/snow.png";
}else if(data.weather[0].main=="Rain"){
    weather.src="./images/rain.png"
}
    }
}


searchBtn.addEventListener("click",()=>{
       checkWeather(searchBox.value);
});

