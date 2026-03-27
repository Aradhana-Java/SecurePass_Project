

 // Generate strong password
function generate(){
    let length = document.getElementById("length").value;

    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const number = "0123456789";
    const symbol = "!@#$%^&*()";

    let all = lower + upper + number + symbol;
    let pass = "";

    pass += lower[Math.floor(Math.random()*lower.length)];
    pass += upper[Math.floor(Math.random()*upper.length)];
    pass += number[Math.floor(Math.random()*number.length)];
    pass += symbol[Math.floor(Math.random()*symbol.length)];

    for(let i=4; i<length; i++){
        pass += all[Math.floor(Math.random()*all.length)];
    }

    pass = pass.split('').sort(() => 0.5 - Math.random()).join('');

    document.getElementById("result").innerText = pass;
}

// Copy function
function copyPass(){
    let pass = document.getElementById("result").innerText;
    navigator.clipboard.writeText(pass);

    let msg = document.getElementById("copyMsg");
    msg.style.display = "block";

    setTimeout(() => {
        msg.style.display = "none";
    }, 5000);
}