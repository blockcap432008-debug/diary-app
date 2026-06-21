 let pages = [""];
let currentPage = 0;
let password = prompt("Enter Password");

if(password !== "1234"){
    alert("Wrong Password");
    document.body.innerHTML = "";
}


function saveDiary() {
    pages[currentPage] = document.getElementById("diary").value;
    alert("Page Saved!");
}

function newPage() {
    saveDiary();
    currentPage++;
    pages[currentPage] = "";
    document.getElementById("diary").value = "";
    alert("New Page " + (currentPage + 1));
}

function prevPage() {
    saveDiary();
    if (currentPage > 0) {
        currentPage--;
        document.getElementById("diary").value = pages[currentPage];
    }
}

function nextPage() {
    saveDiary();
    if (currentPage < pages.length - 1) {
        currentPage++;
        document.getElementById("diary").value = pages[currentPage];
    }
}
function showDateTime() {
    document.getElementById("datetime").innerHTML =
    new Date().toLocaleString();
}

showDateTime();
setInterval(showDateTime, 1000);
function updatePageNumber() {
    document.getElementById("pageNumber").innerHTML =
    "Page " + (currentPage + 1);
}
updatePageNumber();

function deletePage() {
    pages[currentPage] = "";
    document.getElementById("diary").value = "";
}
function downloadDiary() {
    let text = pages.join("\n\n");
    let a = document.createElement("a");
    a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
    a.download = "MyDiary.txt";
    a.click();
}
function saveDiary() {
    let text = document.getElementById("diary").value;
    localStorage.setItem("myDiary", text);
    alert("Saved!");
}
window.onload = function() {
    let savedText = localStorage.getItem("myDiary");

    if(savedText){
        document.getElementById("diary").value = savedText;
    }
}
function login() {

    let pass = document.getElementById("password").value;

    if(pass === "1234") {

        document.getElementById("loginBox").style.display = "none";

        document.getElementById("diaryApp").style.display = "block";

    } else {

        alert("Wrong Password!");

    }
} 
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function draw(){
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff00";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if(drops[i] * fontSize > canvas.height && Math.random() > 0.975){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(draw, 35);