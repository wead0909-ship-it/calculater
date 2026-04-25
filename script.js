// script.js

const display = document.getElementById("display");
const history = document.getElementById("history");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
history.innerText = "";
}

function calculate(){
try{
history.innerText = display.value;
display.value = eval(display.value);
}
catch{
display.value = "Error";
}
}

function negative(){
if(display.value){
display.value = Number(display.value) * -1;
}
}

document.addEventListener("keydown",(e)=>{

if(!isNaN(e.key) || "+-*/.%".includes(e.key)){
display.value += e.key;
}

if(e.key === "Enter"){
calculate();
}

if(e.key === "Backspace"){
display.value = display.value.slice(0,-1);
}

if(e.key === "Escape"){
clearDisplay();
}

});