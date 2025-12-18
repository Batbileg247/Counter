//
const countedNumber = document.getElementById("countedNumber")
const decrease = document.getElementById("decrease")
const reset = document.getElementById("reset")
const increase = document.getElementById("increase")


let counts = 0
let isOpen = false


const ungu  = () => {
    if (counts > 0) {
        countedNumber.classList.add("numberEyreg")
         countedNumber.classList.remove("numberSurug")
    } else if (counts < 0) {
        countedNumber.classList.add("numberSurug")
        countedNumber.classList.remove("numberEyreg")
    } else if (counts === 0) {
         countedNumber.classList.remove("numberSurug")
        countedNumber.classList.remove("numberEyreg")
    }
}

const countShow = () => {
    const num = counts
    countedNumber.innerHTML = num
    ungu()
}
countShow()

const increaseBttnClicked = () => {
    counts++
   countShow()
   increase.classList.add("active")
}

const decreaseBttnClicked = () => {
    counts--
   countShow()
}

const resetBttnClicked = () => {
    counts=0
   countShow()
}

decrease.addEventListener("click", decreaseBttnClicked)
reset.addEventListener("click", resetBttnClicked)
increase.addEventListener("click", increaseBttnClicked)