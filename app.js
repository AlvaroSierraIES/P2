let named = document.getElementById("name")
let lista = []
let nombres = document.getElementById("names")

function Agregarnombre() {
    lista.push(named.value)
    named.value = ""
}

function Mostrarnombre() {
    nombres.innerHTML = ""
    lista.map((element,index)=>{
        nombres.innerHTML+=`<li>${element}</li>`
    })
}