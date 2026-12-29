const result = document.querySelector(".result")
console.log(result)

const numbersOperationsConteiner = document.querySelector(".numbersOperations")
// console.log(numbersOperationsConteiner)

const resultCleaner = document.querySelector(".AC")
console.log(resultCleaner);




numbersOperationsConteiner.addEventListener("click", (event)=> {
    // console.log(event.target.innerHTML)
    if (event.target.classList.contains("numbers") === true) {
        // console.log("цифра")
        result.innerHTML = result.innerHTML + event.target.innerHTML

    }

    else if (event.target.classList.contains("AC") === true) {
        // console.log("очистить")
        result.innerHTML = 0
    }

    else if ((event.target.classList.contains("operations") === true)
        && (event.target.classList.contains("operationsEquals") === true)) {
    result.innerHTML = (eval(result.innerHTML));
    }

    else if (event.target.classList.contains("operations") === true) {
        console.log("операция")
        result.innerHTML = result.innerHTML + event.target.innerHTML
    }


    else if (event.target.classList.contains("AC") === true) {
        console.log("очистить")
        result.innerHTML = result.innerHTML - result.innerHTML
    }

    
})





