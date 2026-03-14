let pantalla = document.getElementById("pantalla")

//agregar numeros u operaciones
function agregar(valor){
    pantalla.value = pantalla.value + valor
    console.log("Número presionado:", valor)
}

//borrar pantalla
function borrar(){
    pantalla.value = ""
    console.log("Pantalla borrada")
}

//boton suma
let sumar = document.getElementById("sumar")
sumar.addEventListener("dblclick", ()=>{
    pantalla.value = pantalla.value + "+"
    console.log("Operador: +")
})

//boton resta
let restar = document.getElementById("restar")
restar.addEventListener("mouseover", ()=>{
    pantalla.value = pantalla.value + "-"
    console.log("Operador: -")
})

//boton multiplicar
let multi = document.getElementById("multi")
multi.addEventListener("mousedown", ()=>{
    pantalla.value = pantalla.value + "*"
    console.log("Operador: *")
})

//boton dividir
let dividir = document.getElementById("dividir")
dividir.addEventListener("mouseup", ()=>{
    pantalla.value = pantalla.value + "/"
    console.log("Operador: /")
})

//resultado
let resultado = document.getElementById("resultado")
resultado.addEventListener("click", ()=>{
    console.log("Mostrando resultado")
})


//ESTILOS DESDE JAVASCRIPT

//centrar todo
document.body.style.textAlign = "center"
document.body.style.backgroundColor = "#f7f0f0"
document.body.style.paddingTop = "50px"

//titulo
let titulo = document.getElementById("titulo")
titulo.style.color = "blue"
titulo.style.fontSize = "32px"
titulo.style.textAlign = "center"
titulo.style.fontFamily = "Arial"
titulo.style.marginBottom = "10px"

//pantalla
pantalla.style.width = "210px"
pantalla.style.height = "35px"
pantalla.style.marginBottom = "10px"
pantalla.style.fontSize = "18px"
pantalla.style.textAlign = "right"
pantalla.style.border = "2px solid black"

let botones = document.getElementsByTagName("button")

for(let i=0;i<botones.length;i++){

    botones[i].style.backgroundColor="lightgray"
    botones[i].style.border="2px solid black"
    botones[i].style.width="50px"
    botones[i].style.height="40px"
    botones[i].style.margin="3px"
    botones[i].style.fontSize="16px"
    botones[i].style.fontWeight="bold"
    botones[i].style.cursor="pointer"
    botones[i].style.margin="4px"
    botones[i].style.borderRadius="6px"

    
    botones[i].addEventListener("mouseover", ()=>{
        botones[i].style.backgroundColor="yellow"
    })

    botones[i].addEventListener("mouseout", ()=>{
        botones[i].style.backgroundColor="lightgray"
    })

}