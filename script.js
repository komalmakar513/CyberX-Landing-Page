const text = "Future Of Human Intelligence";

let i = 0;

function typeEffect(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typeEffect,100);

}

}

typeEffect();

const button = document.querySelector("button");

button.addEventListener("click",()=>{

alert("Welcome to CyberX - The Future Begins!");

});