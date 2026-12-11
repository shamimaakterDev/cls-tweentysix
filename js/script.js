
// calculation
let store = document.getElementById("store");
let numberOne = document.getElementById("numberOne");
let numberTwo = document.getElementById("numberTwo");
let operator = document.getElementById("operator");
let calculation = document.getElementById("calculation");

calculation.addEventListener("click", function () {
    let num1 = Number(numberOne.value);
    let num2 = Number(numberTwo.value);
    let op = operator.value;

    if (op === "+") {
        store.innerHTML = num1 + num2;
    } else if (op === "-") {
        store.innerHTML = num1 - num2;
    } else if (op === "*") {
        store.innerHTML = num1 * num2;
    } else if (op === "/") {
        if (num2 === 0) {
            store.innerHTML = "Cannot divide by 0";
        } else {
            store.innerHTML = num1 / num2;
        }
    } else {
        store.innerHTML = "Please enter a valid operator (+, -, *, /)";
    }
});

// counter

let increment=document.getElementById("increment");
let count=document.getElementById("count");
let decrement=document.getElementById("decrement");

let c=0;

increment.addEventListener("click",()=>{

c +=1;

count.innerText=c;

})

decrement.addEventListener("click",()=>{

if(c>0){
    c -=1;

count.innerText=c;

}

})






