
let button = document.getElementById('search');
const city = document.getElementById('city');
const loca = document.getElementById('location');
const time = document.getElementById('time');
const temp = document.getElementById('temp');
const place = document.getElementById('place')



async function getdata(cityName){
    const promise  =  await fetch(`http://api.weatherapi.com/v1/current.json?key=58bf4a13c5df4a86b6b121641261903&q=${cityName}&aqi=yes`);
    return  await promise.json();
}
async function getdat(lat,long){
    const promise  =  await fetch(`http://api.weatherapi.com/v1/current.json?key=58bf4a13c5df4a86b6b121641261903&q=${lat},${long}&aqi=yes`);
    return  await promise.json();
}
 async function Gotit(position){
    const res = await getdat(position.coords.latitude,position.coords.longitude);
    console.log(res);
   time.innerText =`${res.current.last_updated}`;
   loca.innerText=`${res.location.name},${res.location.region} - ${res.location.country}`;
}

function notget(){
    console.log('error 404');
}
window.addEventListener('load',async()=>{
    navigator.geolocation.getCurrentPosition(Gotit,notget)
})

button.addEventListener("click",async ()=>{
    const val = city.value;
    const result = await getdata(val);
    console.log(result);
    loca.innerText=`${result.location.name} , ${result.location.region} - ${result.location.country}`;
    time.innerText =`${result.current.last_updated}`;
    const ele = document.createElement('h3');
    ele.innerText = `${result.location.localtime} `;
    loca.appendChild(ele);
    temp.innerText = `${result.current.temp_c} \u00B0C`;
});
// http://api.weatherapi.com/v1/current.json?key=58bf4a13c5df4a86b6b121641261903&q=London&aqi=yes

// now we are adding live timer on the web page
function showtime(){
   
    const currtime = new Date();//gives the info about the  day time all in present
   //converting to human readable format
    document.getElementById('times').innerText = `${currtime.getHours()}:${currtime.getMinutes()}:${currtime.getSeconds()}`;

}
const interval = setInterval(showtime,1000);
const buttons = document.getElementById('button-stop');
buttons.addEventListener('click',()=>{
    clearInterval(interval);
})
document.getElementById("refresh").addEventListener('click',()=>{
    location.reload();
})
function resize(size){
   return ()=> {document.getElementById('gand').style.fontSize = `${size}px`};
}
let resize10 = resize(10);
let resize50 = resize(50);
const re = document.getElementById('resize');
re.addEventListener('click',resize50);