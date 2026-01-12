const verticalNav = document.getElementById("vnav");
const horizotalnav= document.getElementById("hnav");
const bars = document.getElementById("bars");
const times = document.getElementById("times")
bars.addEventListener("click",()=>{
       verticalNav.classList.remove("hidden");
       horizotalnav.classList.remove("w-full");
       horizotalnav.classList.add("w-[75%]");
       times.style.display ="block";
       bars.style.display ="none";
});
times.addEventListener("click",()=>{ 
    horizotalnav.classList.add("w-full");
    horizotalnav.classList.remove("[w-75%]");
    verticalNav.classList.add("hidden");
    times.style.display="none";
    bars.style.display ="block";

})
