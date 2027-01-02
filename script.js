const result = document.querySelector(".result")
console.log(result)

const numbersOperationsConteiner = document.querySelector(".numbersOperations")
// console.log(numbersOperationsConteiner)

const resultCleaner = document.querySelector(".AC")
console.log(resultCleaner);



// Дать комментарии на строки ниже. Где что делали

numbersOperationsConteiner.addEventListener("click", (event)=> {                    // Кнопкам с классом ".numbersOperations" добавили "слушатель события". Слушатель реагирует на клик. 
    // console.log(event.target.innerHTML)

    if (event.target.classList.contains("numbers") === true) {                      // Если клик происходит на цель с классом "numbers",
        // console.log("цифра")

        if (result.innerHTML === "0") {                                                 // И если значение ".result" по HTML строго равно 0, то 
            result.innerHTML = ""                                                       // то в значении ".result" по HTML ничего не пишется
        }

        result.innerHTML = result.innerHTML + event.target.innerHTML                // то значение ".result" по HTML = значение ".result" по HTML + значение цели по HTML, на которую нажали

    }

    else if (event.target.classList.contains("AC") === true) {                      // Так же если клик происходит на цель с классом "AC",
        // console.log("очистить")
        result.innerHTML = 0                                                        // то в значении ".result" по HTML пишем 0
    }

    else if ((event.target.classList.contains("operations") === true)               // Так же если клик происходит на цель с классом "operations",
        && (event.target.classList.contains("operationsEquals") === true)) {        // И если клик происходит на цель с классом "operationsEquals",
    result.innerHTML = (eval(result.innerHTML));                                    // то в значении ".result" по HTML пишем результат выражения, написанного в значении ".result" по HTML
    }

    else if (event.target.classList.contains("operations") === true) {              // Так же если клик происходит на цель с классом "operations",
        // console.log("операция")
        result.innerHTML = result.innerHTML + event.target.innerHTML                // то в значении ".result" по HTML = значение ".result" по HTML + значение цели по HTML, на которую нажали
    }

    
})

console.log({


}


);






