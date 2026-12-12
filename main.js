// class --- taglarni nomi
//  List --- taglarni ichida kodlar (css)
// add  --- qoshadi
// remove -- ayriydi
// togle


// let h1 = document.querySelector("h1");
// let btn = document.querySelector("button");
// let span = document.querySelector("span");

// btn.addEventListener("click", function() {
//     h1.classList.add("active");
// });

// span.addEventListener("click", function() {
//     h1.classList.remove("active");
// });
// let plus = document.querySelector(".fa-plus");
// // let minus = document.querySelector(".fa-minus");



// plus.addEventListener("click", function() {
//     let yangi_div = document.createElement("div");  
//     document.body.appendChild(yangi_div);
//     yangi_div.classList.add("list")
// })


let btn = document.querySelector("button")
let span = document.querySelector("span")

btn.addEventListener("click", function() {
    span.classList.toggle("list")
})


console.log("Yangi code");


let yangi = document.createElement("div")
