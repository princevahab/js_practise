const mapping=[];
function maping(){
    let a = document.getElementById("v1").value;
    mapping.push(a);
    document.getElementById("a1").innerHTML = "this is Main Array" + JSON.stringify(mapping);

    let newvalue = mapping.map((x) => x * 2)

    document.getElementById("a2").innerHTML = "Double Array Using MAP" + JSON.stringify(newvalue) ;
}