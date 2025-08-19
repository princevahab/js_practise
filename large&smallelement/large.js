const array = [];
function large(){
    let a = document.getElementById("v1").value;
    array.push(a);

    document.getElementById("main").innerHTML="main array" + JSON.stringify(array);
    
    let ascending = array.sort(function (a,b){ return a - b})
    document.getElementById("a1").innerHTML="ascending order"+ ascending;

    let small = ascending[0]
    document.getElementById("a1").innerHTML = "This is small number :-" +  small ;
    
    let large = ascending [ascending.lenth-1]
    document.getElementById("a2").innerHTML = "This is large number :-" + large;

    
}