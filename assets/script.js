// Define el evento que se ejecutará una vez que se carguen los elementos
document.addEventListener("DOMContentLoaded", function(){

    //Define una constante que corresponde al elemento del botón
   const buttonOk = document.getElementById("okButton");

   // Al botón le asigna el evento click
   buttonOk.addEventListener("click", function() {
    var name = document.getElementById("yourName");

    // Muestra una alerta del navegador
    alert("Bybit ha sufrido uno de los mayores hackeos en la historia de las criptomonedas, perdiendo más de 1.400 millones de dólares. " + name.value);})

})