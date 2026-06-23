// let mas = [1, 2, 3, 4, 5]
// let summ = mas.reduce((arr, n)=> arr+n, 0)
// console.log (summ)
// mas [1] = "новый"
// mas.push (6)
// mas.unshift (0)
// mas.pop()
// console.log(mas)


// // let mass = [1, 2, 3]
// // let x2 = mass.map((el)=>{
// //     return el*2
// // })
// // console.log(x2)


// // let masss = ["яблоко", "банан", "киви", "ананас"]
// // let five = masss.filter((el) => {
// //     if (el.length > 5)
// //         return el
// // })
// // console.log(five)


// let massss = [10, 20, 30, 40]
// let sum = massss.reduce((acc, n) => acc+n, 0);
// console.log(sum)



let masiv = [1, 2, 6]
console.log (masiv[masiv.length-1])



let colors = ["красный", "синий", "зелёный", "синий", "жёлтый"];
let count = colors.filter((el) => {
    return el=="синий"
})
console.log (count.length)

let massiv = [1, 2, 5];
let reverse = [];
for (let i = massiv.length - 1; i >= 0; i--) {
    reverse.push(massiv[i]);
}
console.log(reverse)



let prices = [100, 250, 350, 400];
let persentPrices = prices.map((el)=>{
    return el+el/100*10
})
console.log (persentPrices)






