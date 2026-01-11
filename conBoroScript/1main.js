import { mar100, mar50 } from '../sinBoroScript/2calcDurezas.js';
import { calcularDi } from '../sinBoroScript/3calcDi.js';
import { factJominy } from './3factJominy.js';
import { calcularDurezas } from '../sinBoroScript/5Durezas.js';
import { factBoro } from './2factorBoro.js';

// Obtener el botón por su clase
const boton = document.querySelector('.boton');
// Agregar un event listener al botón
boton.addEventListener('click', function () {
    // Obtener el formulario
    let formData = document.querySelector('.Formulario-Composicion');
    const formulario = new FormData(formData);
    const compQuimica = Object.fromEntries(formulario.entries());
    let [Di,C] = calcularDi(compQuimica, 'conBoro');
    const Dib = factBoro(Di,compQuimica.Carbono, C);

    const dur100Mar = mar100(compQuimica.Carbono);
    const dur50Mar = mar50(compQuimica.Carbono);
    
    let FactoresJ = null
    if (Di <= 7){
        FactoresJ = factJominy(Dib);
    }else{
        FactoresJ = factJominy(7);
    }
    const durezas = calcularDurezas(dur100Mar,FactoresJ);
    
    let url = `jominyComp.html?durezas=${durezas}&dur50Mar=${dur50Mar}&dur100Mar=${dur100Mar}&Di=${Dib}&cQ=${compQuimica}`


    if (compQuimica.Carbono !=0 && Dib >=0.85){
        window.open(url,'_blank');
    }
})
