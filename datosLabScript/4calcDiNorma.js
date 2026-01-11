export function calcDiNorma(durezas, mar50){
    const facJ = [1/16,2/16,3/16,4/16,5/16,6/16,7/16,8/16,9/16,10/16,12/16,14/16,16/16,18/16,20/16,24/16,28/16,32/16];
    // Necesito hallar la distancia Jominy donde la dureza es igual a mar50, para lo cual voy a interpolar entre dos puntos de dureza conocidos. para ello debo hallar sus indices, por ejemplo si mar50 = 42, y los valores de dureza son [60,55,50,45,40,...], entonces debo poner en una variable  los indices 2 y 3 (50 y 45) para luego ubicar esos indices en el array de facJ y hacer la interpolacion.

    let indexInferior = -1;
    let indexSuperior = -1;
    
    for (let i = 0; i < durezas.length - 1; i++) {
        if (durezas[i] >= mar50 && durezas[i + 1] <= mar50) {
            indexInferior = i + 1;
            indexSuperior = i;

            const x0 = durezas[indexSuperior];
            const y0 = facJ[indexSuperior];
            const x1 = durezas[indexInferior];
            const y1 = facJ[indexInferior];

            const jDi = (interpolacion(x0, y0, x1, y1, mar50)) * 16;

            const DiNorma = calcularDi(jDi);

            return DiNorma;

        }
        else{
            indexInferior = -1;
            indexSuperior = -1;
        }
    }

    return 'La curva Jominy no llega a la dureza del 50% de martensita. Templabilidad alta.';

}

function interpolacion(x0, y0, x1, y1, x){
    return y0 + ((y1 - y0) / (x1 - x0)) * (x - x0);
}


function calcularDi(jDi){
    // La formula de Di es –0.0156+0.54358x−0.0292133x2+0.001186x3–2.696E-05x4+2.49E-07x5
    let Di = -0.0156 + 0.54358 * jDi - 0.0292133 * (jDi ** 2) + 0.001186 * (jDi ** 3) - 2.696E-05 * (jDi ** 4) + 2.49E-07 * (jDi ** 5);


    return Di;
}
