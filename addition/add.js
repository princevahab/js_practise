function addition(){
    let a =   parseInt(document.getElementById("v1").value);
    let b =  parseInt(document.getElementById("v2").value) ;
    let c = a + b;
    document.getElementById("result").innerHTML = "Addition Of Two Number:- " + c;
}

function subs(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let c = a - b;
    document.getElementById("result").innerHTML = "substriction of two number:- " +c;
}
function mul(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let c = a * b;
    document.getElementById("result").innerHTML = "multiplication of two number:- "+c
}
function div(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById ("v2").value);
    let c = a / b;
    document.getElementById("result").innerHTML = "division of two number :-" +c
}