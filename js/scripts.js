function ShowHide() {
    var tulibro = document.getElementsById("tulibro")[0];

    if (tulibro.style.visibility == "hidden") {
        tulibro.style.visibility = "visible";
    } else {
        tulibro.style.visibility = "hidden";
    }
}

const mybutton = document.getElementById("mybutton")
const menú = document.getElementById("menú")

addEventListener("click", event =>{

    if( menú.miestilo.visibility = "none"){
         menú.miestilo.visibility = "block";
    }
    else{
         menú.miestilo.visibility = "none"
    }
    
})
