import { plot } from '../sinBoroScript/7plotDi.js';
import { Lamont } from '../sinBoroScript/8lamont.js';
import { calcDiNorma } from '../datosLabScript/4calcDiNorma.js';

    
    document.addEventListener("DOMContentLoaded", recibirDatos)
    function recibirDatos(){
        let datos = new URLSearchParams(window.location.search);
        let mar50 = parseFloat(datos.get('dur50Mar'));
        let durezas = datos.get('durezas').split(',').map(Number);
        let Di = calcDiNorma(durezas, mar50);
        console.log(Di)
        const [datosPlot,personalizar] = plot(durezas, Di)

        window.Plotly.newPlot('Jominychart', datosPlot,personalizar)
        
        let [H1,HInfinito] = Lamont(mar50,durezas)
        
        if (typeof(H1) === 'number'){
            document.querySelector('#InformacionJ').innerHTML = `
            El diametro ideal del acero por Norma es: <b>${Di.toFixed(3)} in</b>.<br>
            El diametro ideal del acero por Lamont es: <b>${HInfinito.toFixed(3)} in</b>.<br>
            La dureza del 50% de martensita es: <b>${mar50.toFixed(1)} HRC</b>. <br>
            El maximo diametro que se puede templar en agua es: <b>${H1.toFixed(3)} in</b>.<br>
            `
        }else{
            document.querySelector('#InformacionJ').innerHTML = `
            El diametro ideal del acero por Norma es: <b>${Di.toFixed(3)} in</b>.<br>
            ${H1}
            La dureza del 50% de martensita es: <b>${mar50.toFixed(1)} HRC</b>. <br>`
            
        }
}