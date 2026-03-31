const inp = document.querySelector('.input');

const body = document.querySelector('body');

inp.checked = JSON.parse(localStorage.getItem("mode"));
Updatebody();

function Updatebody() {
    if (inp.checked) {
        body.style.backgroundColor = "black";
    } else {
        body.style.backgroundColor = "white";
    }
}

inp.addEventListener("input", () => {
    Updatebody();
    updatelocalStorage()
})

function updatelocalStorage(){
    localStorage.setItem("mode", JSON.stringify(inp.checked));


}


