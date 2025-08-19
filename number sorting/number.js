const array = [];
function numberSorting(){
    let a = document.getElementById("v1").value;
    array.push(a);

    document.getElementById("main").innerHTML = 
    "main array" + JSON.stringify(array); 
    
    let ascending = array.sort(function (a , b){
        return a - b;
    })

    document.getElementById("a1").innerHTML = 
    "ascending order - " + ascending;
    

    let descending = array.sort(function (a , b){
        return b - a;
    })
    
    document.getElementById("a2").innerHTML = 
    "descending order - " + descending;
}