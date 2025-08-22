window.addEventListener("load",function(){
    const tabs = this.document.querySelectorAll(".tab-btn")
    const tabContents = this.document.querySelectorAll(".tab-con")
    tabs.forEach((tab,index)=>{
        console.log( tab,index);
        
        tab.addEventListener("click",()=>{
            // console.log(index);
            tabs.forEach((t)=>{
                console.log(t);
                t.classList.remove("active")
            })
           tabContents .forEach((ta)=>{
                console.log(ta);
                ta.classList.remove("active")
            })
            
            //  console.log(tab);
            tab.classList.add("active")
              tabContents[index].classList.add("active")
        })

    })
})