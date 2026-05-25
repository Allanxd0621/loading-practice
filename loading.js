const loadingpage = document.querySelector(".loading");
const confirmBtn = document.getElementById("Enter");
const loadingConfirm = document.querySelector(".loadingConfirm");


window.addEventListener("load" , function(){

    setTimeout(function(){

        loadingpage.classList.add("loadingDone")
    }, 2000);
    

});



confirmBtn.addEventListener("click" , function(){

   window.location.href = "home.html";

});
