const cuadro01 = document.querySelector('#ele1')

function pintar(elemento, color = 'green'){
    if (elemento.style.backgroundColor == ''){ 
        elemento.style.backgroundColor = color
    } else {
        elemento.style.backgroundColor = ''
    }
}

cuadro01.addEventListener('click', () =>{
    pintar(cuadro01, 'yellow')
})