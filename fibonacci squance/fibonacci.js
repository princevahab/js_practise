function fibonacci(){
    let  num = parseInt(document.getElementById("v1").value);
    let  a = 0
    let b = 1 
    let c ;
        let squance ="0, 1";
        for(let i = 2; i< num; i++){
            c = a + b;
            squance += ", " + c;
            a = b;
            b = c;
        }
        document.getElementById("result").innerHTML="This is the Fibonacci sequence :- " + squance;

}