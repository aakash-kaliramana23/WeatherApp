const apiKey = '65d8e3386e46335b26faada96528f6b0';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

let weather_condition = document.getElementById('weather_condition')
let temprature_deg = document.getElementById('tempratuinre_deg')
let cityName = document.getElementById('cityname')
async function getweather(cityname) {
  let response = await fetch(`${apiUrl}${cityname}&apikey=${apiKey}`)
  let data = await response.json()
  return data
}
function updateweather(data, cityname) {
  cityName.textContent = cityname
  console.log(data.weather[0])
  weather_condition.textContent = `${data.weather[0].description}`
  tempratuinre_deg.textContent = `${data.main.temp}`
}

document.addEventListener('keypress', async (e) => {
  if (e.key == "Enter") {
    let cityinput = document.getElementById('cityinput')
    let data = await getweather(cityinput.value.trim())
    updateweather(data, cityinput.value.trim())
  }
})


async function getdata(){
  let api = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=29.1492&longitude=75.7217&daily=weather_code,sunrise,sunset,wind_speed_10m_max,uv_index_max,daylight_duration,temperature_2m_min,temperature_2m_max,apparent_temperature_max,dew_point_2m_mean,relative_humidity_2m_mean,visibility_mean&hourly=temperature_2m&current=rain,weather_code,wind_speed_10m,relative_humidity_2m,apparent_temperature,is_day,surface_pressure,wind_direction_10m,temperature_2m&timezone=auto`)
  let data= await api.json()
 console.log(data.current_units.wind_speed_10m)
  let wind = document.getElementById('wind_direction')
  wind.textContent = `${data.current.wind_speed_10m}Km/h`
let day1=document.getElementById('day1')
let day2=document.getElementById('day2')
let day3=document.getElementById('day3')
let day4=document.getElementById('day4')
let day5=document.getElementById('day5')
let day6=document.getElementById('day6')
day1.innerText = data.daily.time[0]
day2.innerText= data.daily.time[1]
day3.innerText=data.daily.time[2]
day4.innerText=data.daily.time[3]
day5.innerText=data.daily.time[4]
day6.innerText=data.daily.time[5]

let temp1=document.getElementById('temp1')
let temp2=document.getElementById('temp2')
let temp3=document.getElementById('temp3')
let temp4=document.getElementById('temp4')
let temp5=document.getElementById('temp5')
let temp6=document.getElementById('temp6')

temp1.innerText = `${data.daily.temperature_2m_min[0]}°/${data.daily.temperature_2m_max[0]}°`
temp2.innerText = `${data.daily.temperature_2m_min[1]}°/${data.daily.temperature_2m_max[1]}°`
temp3.innerText = `${data.daily.temperature_2m_min[2]}°/${data.daily.temperature_2m_max[2]}°`
temp4.innerText = `${data.daily.temperature_2m_min[3]}°/${data.daily.temperature_2m_max[3]}°`
temp5.innerText = `${data.daily.temperature_2m_min[4]}°/${data.daily.temperature_2m_max[4]}°`
temp6.innerText = `${data.daily.temperature_2m_min[5]}°/${data.daily.temperature_2m_max[5]}°`

let time1=document.getElementById('time_1')
let time2=document.getElementById('time_2')
let time3=document.getElementById('time_3')
let time4=document.getElementById('time_4')
let time5=document.getElementById('time_5')

time1.innerText=`${data.hourly.time[0]}`
time2.innerText=`${data.hourly.time[1]}`
time3.innerText=`${data.hourly.time[2]}`
time4.innerText=`${data.hourly.time[3]}`
time5.innerText=`${data.hourly.time[4]}`

let temp_1=document.getElementById('hr-temp1')
let temp_2=document.getElementById('hr-temp2')
let temp_3=document.getElementById('hr-temp3')
let temp_4=document.getElementById('hr-temp4')
let temp_5=document.getElementById('hr-temp5')

temp_1.innerText=`${data.hourly.temperature_2m[0]}`
temp_2.innerText=`${data.hourly.temperature_2m[1]}`
temp_3.innerText=`${data.hourly.temperature_2m[2]}`
temp_4.innerText=`${data.hourly.temperature_2m[3]}`
temp_5.innerText=`${data.hourly.temperature_2m[4]}`

}
getdata()