// Escreva o seu JavaScript aqui

var btn = document.querySelector("#btn_menu")

btn.addEventListener("click", function(){
    var menu = document.querySelector("#menu")

    var estilo = menu.style.display

    if (estilo === "none") {
        menu.style.display = "flex"
    } else {
        menu.style.display = "none"
    }
})

var btn = document.querySelector("#btn_cadastro")

btn.addEventListener("click", function(){
    var form = document.querySelector("#form")

    var estilo = form.style.display

    if (estilo === "none") {
        form.style.display = "flex"
    } else {
        form.style.display = "none"
    }
})