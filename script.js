let numberOne = Number(prompt("Введите первое слагаемое"))
let numberTwo = Number(prompt("Введите второе слагаемое"))
let needDiscount = Number(prompt("Введите желаемую скидку в %"))

let summ = numberOne + numberTwo
let discount = summ * needDiscount / 100
let finalPrice = summ - discount

// console.log(typeof numberOne)
// console.log(typeof numberTwo)
// console.log(typeof summ)
console.log(typeof finalPrice)
alert("Итоговая стоимость с учетом скидки - " + finalPrice)

// let summ 