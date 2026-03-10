let button = document.getElementById("btn1");
let countup = 0;
button.addEventListener("click", function(){
    countup = countup + 1;
    console.log(countup);
    document.getElementById("count1").innerHTML = countup;
})