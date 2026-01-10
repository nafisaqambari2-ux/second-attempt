const btnAdd = document.getElementById("jam");
const btnMinus = document.getElementById("manfi");
const btnMultiply = document.getElementById("zarb");
const btnDivide = document.getElementById("taqsim");
const btnModule = document.getElementById("module");
const enteredNumber = document.getElementById("entereNumber");
const result = document.getElementById("result");
let  defaultResult = 0;
// 
function addition(){
   defaultResult = defaultResult* parseInt (enteredNumber.ariaValueMax);
    showingResutl(defaultResult);  
}
   function showingResutl(defaultResult){
     result.textContent = defaultResult
   }
   btnAdd.addEventListener('click',addition);