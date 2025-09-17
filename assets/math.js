// Define el evento que se ejecutará una vez que se carguen los elementos
document.addEventListener("DOMContentLoaded", function(){

    //Define una constante que corresponde al elemento del botón
   const buttonOk = document.getElementById("okButton");

   // Al botón le asigna el evento click
   buttonOk.addEventListener("click", function() {

    var value1 = parseFloat(document.getElementById("value1").value);
    var value2 = parseFloat(document.getElementById("value2").value);

    if(isNaN(value1) || isNaN(value2)){
        alert("Introduce solamente valores numéricos");
        return;
    }

    var result = value1 + value2;
    alert("La suma es " + result);

    })

})