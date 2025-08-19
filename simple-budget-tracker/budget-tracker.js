function BT(){
    let name = document.getElementById("name").value ;
    let amount = document.getElementById("am").value ;

    let type;

    if(amount <= 0){
        type =  "expence"
    }else{
        type = "income"
    }

    let transection = JSON.parse(sessionStorage.getItem("items"));

    if(transection == null){
        transection = [];
    }

    transection.push({
        name : name,
        amount : amount,
        type : type

    });

    sessionStorage.setItem("items", JSON.stringify(transection));

    let sum = 0;
    let income = 0;
    let expence = 0;

    transection.forEach(x => {
        sum +=  parseInt(x.amount)
        if(x.type == "income"){
              income +=  parseInt(x.amount)
        }else{
              expence +=  parseInt(x.amount)
        }
    });
   


    document.getElementById("to").innerHTML = sum;
     document.getElementById("i").innerHTML = income;
      document.getElementById("e").innerHTML = expence;


    document.getElementById("list").innerHTML = "";

// Loop through all transactions to display full history
transection.forEach((x) => {
    let li = document.createElement("li");
    let node = document.createTextNode(`${x.name} ${x.amount}`);
    li.appendChild(node);
    document.getElementById("list").appendChild(li);
});



}