function add(){

    let num1 = document.getElementById("num-1").valueAsNumber;
    let num2 = document.getElementById("num-2").valueAsNumber;

    let resultAdd = num1 + num2

    document.getElementById("operand").innerText = "+"
    document.getElementById("result-el").innerText = resultAdd
}

function subtract(){

    let num1 = document.getElementById("num-1").valueAsNumber;
    let num2 = document.getElementById("num-2").valueAsNumber;

    let resultAdd = num1 - num2

    document.getElementById("operand").innerText = "-"
    document.getElementById("result-el").innerText = resultAdd
}

function devide(){

    let num1 = document.getElementById("num-1").valueAsNumber;
    let num2 = document.getElementById("num-2").valueAsNumber;

    let resultAdd = num1 / num2

    document.getElementById("operand").innerText = "/"
    document.getElementById("result-el").innerText = resultAdd
}

function multiply(){

    let num1 = document.getElementById("num-1").valueAsNumber;
    let num2 = document.getElementById("num-2").valueAsNumber;

    let resultAdd = num1 * num2

    document.getElementById("operand").innerText = "X"
    document.getElementById("result-el").innerText = resultAdd
}