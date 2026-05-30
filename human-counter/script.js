let count = 0 
let countHuman = document.getElementById("count-human")
let saveElement = document.getElementById("save-el")

function increment(){
    count += 1
    countHuman.textContent = count
}

function save() {
    let saveCount = count + " - "
    saveElement.textContent += saveCount
    countHuman.textContent = 0
    count = 0
}

