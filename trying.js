let toggle = document.querySelector(".toggle");
let list = document.querySelector(".liste");
let closing = document.querySelector('.close');


toggle.addEventListener("click",function(){
    list.classList.add("show");
})
closing.addEventListener("click",function(){
    list.classList.remove("show");
});