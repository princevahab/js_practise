// const array1 =[10,20,15,25,34]
// const array2 =[40,35,50,55,60,]

// function merging(){
//     let a = array1.concat(array2)
//     let b = a.sort(function (a , b){return a - b});

//     document.getElementById("a1").innerHTML = "this is array1 :-" + b ;


// }

const array1 = []
const array2 = []

function merging(){
let s1 = document.getElementById("v1").value;
 array1.push(s1)

 let s2 = document.getElementById("v2").value;
 array1.push(s2) 

let a = array1.concat(array2)
let b = a.sort(function(a , b){return a - b});

document.getElementById("a1").innerHTML = "THIS IS ARRAY :- "+ b ;


}