import { calcularCarbono } from './2calcCarbono.js';
import { mar50 } from '../sinBoroScript/2calcDurezas.js';
// Obtener el botón por su clase
const boton = document.querySelector('.boton');
// Agregar un event listener al botón
boton.addEventListener('click', function () {
    // Obtener el formulario
    let formData = document.querySelector('.Formulario-Composicion');
    const formulario = new FormData(formData);
    const durezasForm = Object.fromEntries(formulario.entries());
    const carbono = calcularCarbono(durezasForm.uno);
    const dur50Mar = mar50(carbono);
    const durezas = [];

    for(const [clave, valor] of Object.entries(durezasForm)) {
        durezas.push(parseFloat(valor));
    }

    let url = `jominyLab.html?durezas=${durezas}&dur50Mar=${dur50Mar}`

    window.open(url,'_blank');
    // if (compQuimica.Carbono !=0 && Di >=0.85){
    //     window.open(url,'_blank');
    // }
})