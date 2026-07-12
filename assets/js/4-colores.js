const contenedorCajas = document.querySelector('#contenedorCajas')

contenedorCajas.addEventListener('click', (evento) => {
    let cajaSelec = evento.target

    if (cajaSelec.style.backgroundColor === ''){
        cajaSelec.style.backgroundColor = 'black'
    } else {
        cajaSelec.style.backgroundColor = ''
    }

})

