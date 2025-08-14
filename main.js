// // 1)
// const containsOnlyDigits = (str) => {
//     const regExp = /^\d+$/; 
//     return regExp.test(str);
// }

// console.log(containsOnlyDigits("ghj94857")); 
// console.log(containsOnlyDigits("9876567")); 
// console.log(containsOnlyDigits(""));


// // // 2)
// // let count = 1;

// // setInterval(function() {
// //     console.log("Прашла секундааа", count);
// //     count++;
// // }, 1000);


// // 3)
// const count = () => {
//     let i = 1;
//     const interval = setInterval(function() {
//         console.log(i);
//         i++;
//         if (i > 10) {
//             clearInterval(interval);
//         }
//     }, 1000);
// }

// count();


// // 5)

// const user = new XMLHttpRequest();
// user.open("GET", "data.json"); 
// user.onload = function() {
//     if (user.status === 200) {
//         const data = JSON.parse(user.responseText);
//         console.log(data);
//     }
// };
// user.send();


// 4)
const block = document.getElementById("myBlock");

block.onclick = function() {
    block.classList.toggle("bg-color");
};


