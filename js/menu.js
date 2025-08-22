window.addEventListener("load",function(){
    const popupBtn = this.document.querySelector(".popup-btn")
    const work = this.document.querySelector("#work")
    popupBtn.addEventListener("click",function(){
        // work.addEventListener.style.display = "none";
        work.style.display = work.style .display === "none" ? "block" : "none"
    })
})
