function showTime(){

let date = new Date();
let time = date.toLocaleTimeString();

document.getElementById("clock").innerText = time;

}

setInterval(showTime,1000);