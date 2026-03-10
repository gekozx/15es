var scambio = document.getElementById("toggleText");
let button = document.getElementById("toggleBtn");

button.addEventListener("click", function() {
    if(scambio.textContent == "Ciao!"){
        scambio.innerHTML = "Arrivederci!";
        console.log("sgd");
    }else{
        scambio.innerHTML = "Ciao!";
    }
    console.log("scambiato");
})