// const odd = []
// const even = []
// function filtring(){
//     let name = document.getElementById("v1").value;
    
//     if(name % 2 == 0){
//         even.push(name)
//     } 
//     else{
//         odd.push(name)
//     }

//     document.getElementById("a1").innerHTML = "THIS IS EVEN NUMBER :-" + even
//     document.getElementById("a2").innerHTML = "THIS IS ODD NUMBER :- " + odd
// }

const numbers = []
function filtring(){
    let name = document.getElementById("v1").value;

        numbers.push(name)
            document.getElementById("a").innerHTML = "THIS IS MAIN ARRAY :-" + numbers

        let even = numbers.filter((x) => x % 2 == 0)
        let odd = numbers.filter((x) => x % 2 !== 0)


    document.getElementById("a1").innerHTML = "THIS IS EVEN NUMBER :-" + even
    document.getElementById("a2").innerHTML = "THIS IS ODD NUMBER :- " + odd
}