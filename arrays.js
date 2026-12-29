// const numbers = [2, 4, -6, 8, -10]
// console.log(numbers[0])
// numbers.push(15)
// console.log(numbers)

// let summ = 0

// let minsumm = 0

// for (const number of numbers) {
//     if (number >= 0) {
//         // console.log(number)
//         summ = summ + number
//         // console.log(summ)
//     }

//     if (number < 0) {
//         minsumm = minsumm + number
//     }
// }

// console.log(summ)
// console.log(minsumm)


// 1. Список покупок

// const shoppingList = []
// shoppingList.push("хлеб", "молоко", "яблоки")
// console.log(shoppingList)
// console.log(shoppingList[0], shoppingList[2] )
// console.log(shoppingList[2])                                // Можно сонсоли объединить в 1 строку?

// 2. Вывод всех элементов

// const fruits = ["яблоко", "банан", "груша", "апельсин"]
// console.log(fruits)

// for (const fruit of fruits) {
//     console.log(fruit)
// }

// 3. Чётное или нечётное 

// const numbers = [4, 7, 10, 13, 22]
// for (const number of numbers) {
//     if (number % 2 === 0) {                                      // Подсмотрел. Сам не смог написать строку
//         console.log("четное")
//     }

//     else {console.log("нечетное")}
// }

// 4. Сумма

// const prices = [120, 350, 80, 500, 200]

// let summ = 0

// for(const price of prices) {
//     if (price > 150) {
//         summ = summ + price
//     }
// }

// console.log(summ)

// 5. Сбор положительных чисел

// const nums = [-3, 5, -1, 8, 0, 12, -7]
// const positive = []

// for (const num of nums) {
//     if (num > 0) {
//         positive.push(num)                      // Пришлось подумать, не подсматривал
//     }
// }
// console.log(positive)





// ----------------------------------------------

// const array = [1,2,3,4,5]
// // console.log(array)

// const array2 = ["Москва", 
//     "Калининград", 
//     "Питер",
//     { name: "Валентин" },
//     () => console.log("Квадратный круг"),
//     [true, false, true]]
// array2[4]()

// console.log(array2[5][1])


// const arrMatrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// console.log(arrMatrix[2][2])


// const array2 = ["Москва", 
//     "Калининград", 
//     "Питер",
//     { name: "Валентин" },
//     () => console.log("Квадратный круг"),
//     [true, false, true]]
// console.log("array2 before:", array2)

// array2[0] = "Новосибирск"
// array2[3] = {secondName: "Федоренко"}
// array2[6] = 6
// array2[50] = 70
// console.log("array2 after:", array2)
// console.log(array2.length)
// console.log(array2[array2.length-1])
// console.log(array2[2])
// console.log(array2.at(3))



// const cities = ["Питер", "Рязань", "Тверь"]
// console.log(cities)

// cities.push("Архангельск", "Гурьевск")
// console.log(cities)

// const cities = ["Питер", "Рязань", "Тверь"]
// console.log(cities)

// cities.unshift("Архангельск", "Гурьевск")                   // Добавлять и удалять элементы в начале массива лучше не надо. Происходит смещение индексов
// console.log(cities)

// const cities = ["Питер", "Рязань", "Тверь"]
// console.log(cities)

// console.log("cities before: ", cities)
// console.log("cities after: ", cities.pop())
// console.log("cities after: ", cities)

// console.log("cities before: ", cities)
// console.log("cities after: ", cities.shift())




// const arrMatrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
// ]

// const arrMatrix = [1,2,3,4,5]

// console.log(arrMatrix.toString())
// console.log(arrMatrix.join("  "))
// console.log(arrMatrix.join("."))                                 // Как убрать запятые между числами в массиве
// console.log(arrMatrix)



// const message = "one, two, three, four, five"
// const result = message.split(", ")
// console.log(message)                                                // Не работает способ
// console.log(result)




// const array1 = ["A", "B", "C", "D"]
// const array2 = []

// // array2[1] = "V"

// for (let i = 0; i < array1.length; i++) {
//     array2.push(array1[i])
// }

// array2[1] = "V"

// console.log("array1:", array1)
// console.log("array2:", array2)                                          // Ничего не понял) Объясни пожалуйста
// /console.log(array1.length)



// const array1 = ["A", "B", "C", "D"]
// const array2 = [...array1]

// array2[1] = "V"


// console.log("array1:", array1)
// console.log("array2:", array2)                                          // Что за ... Работает, но ничего не понял)



// const array1 = ["A", "B", "C", "D"]
// const array2 = array1.slice(0, 2)


// console.log("array1:", array1)
// console.log("array2:", array2)                                              // Тоже путаница. Дожно скопироваться ABC же

// const array1 = ["A", "B", "C", "D"]
// const array2 = array1.slice(-1)


// console.log("array1:", array1)
// console.log("array2:", array2)                                                  // Во, а тут все шнормально работает




// const array1 = ["A", "B", "C"]
// const array2 = ["D", "E", "F"]
// const totalArray = [...array1, ...array2]

// console.log(totalArray)



// const array1 = ["A", "B", "C"]
// const array2 = ["D", "E", "F"]
// const totalArray = array1.concat(array2)                                            //concat записывает результат объединения в нужную переменную. А чем отличается concat и ...

// console.log(totalArray)






const array1 = ["A", "B", "C", []]
const array2 = ["A", "B", "C", []]

const areArraysEquals = (array1, array2) => {
    if (array1.length !== array2.length) {
        return false                                                    //  Сравнение длины массива
    }
}

for (let i = 0; i < array1.length; i=i+1) {                             // Получили доступ к каждому элементу массива array1 благодаря i 
    const value1 = array1[i]                                            // Записали это значение i в доп вспомогательную переменную value1. Получился индекс 0-2 каждого элемента array1
    const value2 = array2[i]                                            // Тоже самое для array2

    const areValuesArrays = 
        Array.isArray(value1) && Array.isArray(value2)                  // Проверка, является ли value1 и value2 массивами

    if (areArraysEquals) {                                              // Эту часть не понял. От сюда
        if (!areArraysEquals(value1, value2)) {
            return false
        } else {
            continue
        }
    }                                                                   // До сюда

    if (value1 !== value2) {
        return false
    }

    return true

console.log(areArraysEquals(array1, array2))




// let numberOne = Number(prompt("Введите первое слагаемое"))
// let numberTwo = Number(prompt("Введите второе слагаемое"))
// let needDiscount = Number(prompt("Введите желаемую скидку в %"))

// let summ = numberOne + numberTwo
// let discount = summ * needDiscount / 100
// let finalPrice = summ - discount

// ---------------------------
// console.log(typeof numberOne)
// console.log(typeof numberTwo)
// console.log(typeof summ)
// ---------------------------

// console.log(typeof finalPrice)
// alert("Итоговая стоимость с учетом скидки - " + finalPrice)


// let numberOne = Number(prompt("Введите сумму"))
// let needDiscount = Number(prompt("Введите желаемую скидку в %"))

// let discount = numberOne * needDiscount / 100
// let finalPrice = numberOne - discount
// alert("Итоговая стоимость с учетом скидки - " + finalPrice)

// const operationsEqualsBtn = document.querySelector(".operationsEquals")
// console.log(operationsEqualsBtn.classList.add("anyone"))


































































































































































































































































}