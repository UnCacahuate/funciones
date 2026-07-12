const cajaGrande = document.querySelector('#cajaGrande')
const contenedorCajas = document.querySelector('#contenedorCajas')

function crearCaja(color, id){
    
    let existe = document.querySelector(`#${id}`)
    if (existe){
        existe.remove()
    } else {
        let newDiv = document.createElement('div')
        newDiv.classList.add('caja-nueva')
        newDiv.style.backgroundColor = color
        newDiv.id = id
        contenedorCajas.appendChild(newDiv)
    }


}

document.addEventListener('keydown', (evento) => {
    let tecla = evento.key.toLowerCase()

    if (tecla === 'a'){
        cajaGrande.style.backgroundColor = 'pink'

    } else if (tecla === 's'){
        cajaGrande.style.backgroundColor = 'orange'

    } else if (tecla === 'd'){
        cajaGrande.style.backgroundColor = 'aquamarine'

    } else if (tecla === 'q'){
        crearCaja('purple', 'purpleBox')
        
    } else if (tecla === 'w'){
        crearCaja('gray', 'grayBox')

    } else if (tecla === 'e'){
        crearCaja('brown', 'brownBox')

    } else if (tecla === ' '){
        cajaGrande.style.backgroundColor = ''
    }
})