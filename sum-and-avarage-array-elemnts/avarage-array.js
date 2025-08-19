const array1 = []

function avarage(){
let a = parseInt(document.getElementById("v1").value);
array1.push(a)

let sum = 0;
array1.forEach(function(x)
{
    sum += x ;
})
    
console.log(sum);

let avr = sum /array1.length

document.getElementById("a1").innerHTML = "this is first array :-" + sum
document.getElementById("a2").innerHTML = "this is second array :-" + avr

}
