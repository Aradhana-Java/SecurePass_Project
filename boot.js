let progress = document.getElementById("progress");
let text = document.getElementById("bootText");

let width = 0;

let messages = [
    "Initializing System...",
    "Loading Security Modules...",
    "Bypassing Firewalls...",
    "Accessing Database...",
    "System Ready ✔"
];
document.body.style.background = "black";
let i = 0;

let interval = setInterval(() => {
    if(width >= 100){
        clearInterval(interval);
        setTimeout(()=>{
            window.location = "landing.html";
        },1000);
    } else {
        width++;
        progress.style.width = width + "%";

        if(width % 20 === 0 && i < messages.length){
            text.innerText = messages[i];
            i++;
        }
    }
}, 50);