const colore = document.getElementById("colorSelect");
const box = document.getElementById("colorBox");
colore.addEventListener("change", function(){
    box.style.background = colore.value;
})