
export function factBoro(Di,c, fCarbono){
    let inferior = null;
    let superior = null;
    const posibles = [5,7,9,11,13,15,18,22,26]
    for (const n of posibles) {
        if (5 > Di/fCarbono) {
            inferior = 5;
            superior = 7;
            break
            
        }
        else if (n <= Di/fCarbono) {
            inferior = n;
        }else if(n>= Di/fCarbono){
            superior = n;
            break
        }
         else if(26 > Di/fCarbono){
            inferior = 22;
            superior = 26;
            break
         }
    }

    // x es lista 
    // y es valor buscado
    const x1 = inferior;
    const x2 = superior;
    const x = Di/fCarbono;
    const y1 = valorSupInf(inferior,c);
    const y2 = valorSupInf(superior,c); 

    const borofactor = y1 + ((y2 - y1) / (x2 - x1)) * (x - x1);

    const DiB = Di * borofactor;
    
    return DiB;
};

function valorSupInf(valor,c){

    if(valor == 5){
        if (c <= 0.8){
            return 13.121 - 101.16 * c + 383.76 * c ** 2 - 729.90 * c ** 3 + 675.13 * c ** 4 - 242.44 * c ** 5;
        }else{
            return 1;
        }
    }



    if (valor == 7){
        if (c <= 0.81){
            return 10.318 - 70.135 * c + 248.92 * c ** 2 - 454.75 * c ** 3 + 411.02 * c ** 4 - 146.47 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 9){
        if (c <= 0.77){
            return 10.542 - 80.631 * c + 320.36 * c ** 2 - 653.01 * c ** 3 + 655.52 * c ** 4 - 257.51 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 11){
        if (c <= 0.73){
            return 9.034 - 64.879 * c + 252.92 * c ** 2 - 515.53 * c ** 3 + 522.33 * c ** 4 - 208.46 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 13){
        if (c <= 0.67){
            return 8.0941 - 55.906 * c + 219.38 * c ** 2 - 466.23 * c ** 3 + 504.97 * c ** 4 - 219.45 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 15){
        if (c <= 0.63){
            return 9.0484 - 77.438 * c + 362.81 * c ** 2 - 895.73 * c ** 3 + 1101.9 * c ** 4 - 532.49 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 18){
        if (c <= 0.59){
            return 6.9212 - 48.238 * c + 207.29 * c ** 2 - 507.17 * c ** 3 + 644.04 * c ** 4 - 328.39 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 22){
        if (c <= 0.55){
            return 7.240 - 55.334 * c + 254.54 * c ** 2 - 655.33 * c ** 3 + 867.43 * c ** 4 - 459.59 * c ** 5;
        }else{
            return 1;
        }
    }

    if (valor == 26){
        if (c <= 0.53){
            return 7.116 - 56.58 * c + 273.62 * c ** 2 - 740.01 * c ** 3 + 1021.50 * c ** 4 - 559.45 * c ** 5;
        }else{
            return 1;
        }
    }

}