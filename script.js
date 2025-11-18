 
const numb1 = document.querySelector(".num1") 
const numb2 = document.querySelector(".num2") 
const btn = document.querySelector(".btn") 
const calc = document.querySelector(".calc") 

btn.addEventListener("click" , function () {
    const x = Number(numb2.value)
    const y = Number(numb2.value)
    const sum = x + y

    calc.textContent = sum

})
