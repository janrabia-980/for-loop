// For loop

// for (let i = 0; i < 5; i++) {
//     console.log( i , "hello world")
// }

// //sum of first n natural numbers
// let n = prompt("enter any value")
// n = Number.parseInt(n)
// let sum = 0;
// {
//     for (let i = 1; i<=n; i++)
//         sum = sum + i;
//     console.log("the sum of first ", n , "natural numbers is ", sum)
// }

// let m = prompt("enter any value")
// m = Number.parseInt(m)
// let mul = 1;
// for (let i = m; i>=1; i--)
// {
//     mul = mul * i;
// }
// console.log("the factorial of ", m, "is", mul);

//for in loop
let obj = {
    john : 44,
    sam : 45,
    harry : 50
}
// console.log(obj["sam"] = 90);
// console.log(obj.john);
for (let a in obj){
// console.log(a);
// console.log(obj[a]);                 //let is local scope thus to call out of block use var
console.log("the marks of ", a , "is", obj[a]);
}

//for of loop
let name = "harry";
for (let b of name){
 console.log(b);
}

let fruits = ["apple", "banana", "mango", "grapes"];
for (let fruit of fruits){
    console.log(fruit);
}