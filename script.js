/* =====================================
   MENU MOBILE
===================================== */


const menuButton = document.querySelector(".menu-mobile");

const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});





/* Fechar menu ao clicar em um link */


document.querySelectorAll(".nav-links a").forEach(link => {


    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });


});







/* =====================================
   HEADER INTELIGENTE AO ROLAR
===================================== */


const header = document.querySelector(".header");


window.addEventListener("scroll", () => {


    if(window.scrollY > 50){

        header.style.background =
        "rgba(7,11,20,0.95)";

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.3)";


    }else{


        header.style.background =
        "rgba(7,11,20,0.65)";


        header.style.boxShadow =
        "none";


    }


});









/* =====================================
   ANIMAÇÃO DE SCROLL
===================================== */


const elements = document.querySelectorAll(

".project-card, .service-card, .skill, .about-text, .hero-text, .hero-card"

);



const observer = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{

threshold:0.15

}


);



elements.forEach(element=>{


element.classList.add("hidden");


observer.observe(element);


});









/* =====================================
   EFEITO DIGITAÇÃO
===================================== */


const text = [

"Landing Pages",

"Sistemas Web",

"Soluções Digitais"

];


let index = 0;

let charIndex = 0;


const typingElement = document.createElement("span");


typingElement.classList.add("typing");


document.querySelector(".subtitle")
.appendChild(typingElement);





function typing(){


if(charIndex < text[index].length){


typingElement.textContent +=
text[index].charAt(charIndex);


charIndex++;


setTimeout(typing,100);


}

else{


setTimeout(erase,1500);


}


}





function erase(){


if(charIndex > 0){


typingElement.textContent =
text[index].substring(0,charIndex-1);


charIndex--;


setTimeout(erase,50);


}

else{


index++;


if(index >= text.length){

index=0;

}


setTimeout(typing,300);


}


}



typing();









/* =====================================
   CONTADOR ANIMADO
===================================== */



const counters = document.querySelectorAll(".counter");


counters.forEach(counter=>{


let target =
Number(counter.dataset.target);


let count=0;


function update(){


let increment =
target / 100;



if(count < target){


count += increment;


counter.innerHTML =
Math.ceil(count);


setTimeout(update,20);


}

else{


counter.innerHTML=target;


}


}



update();


});









/* =====================================
   ANO AUTOMÁTICO FOOTER
===================================== */


const year =
document.querySelector("footer p");


if(year){


year.innerHTML =
`© ${new Date().getFullYear()} Jefferson Bonifácio - Desenvolvedor Web`;


}
