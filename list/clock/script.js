function showSection(id){

    let sections = document.querySelectorAll(".section");

    sections.forEach(section=>{
        section.style.display="none";
    });

    document.getElementById(id).style.display="block";
}


// CLOCK

function updateClock(){

    let now = new Date();

    document.getElementById("time").innerHTML =
    now.toLocaleTimeString();
}

setInterval(updateClock,1000);


// STOPWATCH

let sec = 0;
let timer;

function runSW(){

    let h = Math.floor(sec/3600);
    let m = Math.floor((sec%3600)/60);
    let s = sec%60;

    document.getElementById("sw").innerHTML =
    `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;

    sec++;
}

function startSW(){
    timer = setInterval(runSW,1000);
}

function stopSW(){
    clearInterval(timer);
}

function resetSW(){
    clearInterval(timer);
    sec=0;
    document.getElementById("sw").innerHTML="00:00:00";
}


// WORLD CLOCK

function updateWorld(){

    document.getElementById("india").innerHTML =
    new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"});

    document.getElementById("london").innerHTML =
    new Date().toLocaleTimeString("en-GB",{timeZone:"Europe/London"});

    document.getElementById("newyork").innerHTML =
    new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York"});

    document.getElementById("tokyo").innerHTML =
    new Date().toLocaleTimeString("ja-JP",{timeZone:"Asia/Tokyo"});
}

setInterval(updateWorld,1000);