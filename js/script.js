var btn1 = document.querySelector(".copybtn1")
var btn2 = document.querySelector(".copiedbtn1")
btn1.onclick = function () {
btn2.style.display = "block"
}
var btn3 = document.querySelector(".copybtn2")
var btn4 = document.querySelector(".copiedbtn2")
btn3.onclick = function () {
btn4.style.display = "block"
}
var btn5 = document.querySelector(".copybtn3")
var btn6 = document.querySelector(".copiedbtn3")
btn5.onclick = function () {
btn6.style.display = "block"
}
var modal = document.querySelector("#myModal2")
modal.addEventListener( "hidden.bs.modal" , function () {
btn2.style.display = "none"
btn4.style.display = "none"
btn6.style.display = "none"
} ) 
var progressbar = document.querySelectorAll(".progressbars")
window.addEventListener( "load" , function() {
progressbar.forEach(function(progress){
progress.style.width = "100%"
})
})
