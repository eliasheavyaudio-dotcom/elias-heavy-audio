// smooth scroll

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", e => {

e.preventDefault()

const target = document.querySelector(link.getAttribute("href"))

target.scrollIntoView({

behavior:"smooth"

})

})

})


// scroll reveal animations

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1
entry.target.style.transform="translateY(0)"

}

})

})

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity=0
sec.style.transform="translateY(60px)"
sec.style.transition="all 1s"

observer.observe(sec)

})

window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar")

if(window.scrollY>80){

nav.style.background="rgba(0,0,0,0.9)"

}else{

nav.style.background="rgba(0,0,0,0.65)"

}

})