export function factJominy(Di){ 
    let fac2 = dos(Di);
    let fac3 = tres(Di);
    let fac4 = cuatro(Di);
    let fac5 = cinco(Di);
    let fac6 = seis(Di);
    let fac7 = siete(Di);
    let fac8 = ocho(Di);
    let fac9 = nueve(Di);
    let fac10 = diez(Di);
    let fac12 = doce(Di);
    let fac14 = catorce(Di);
    let fac16 = diesiseis(Di);
    let fac18 = diesiocho(Di);
    let fac20 = veinte(Di);
    let fac24 = ventiCuatro(Di);
    let fac28 = ventiOcho(Di);
    let fac32 = treintayDos(Di);


    return [fac2,fac3,fac4,fac5,fac6,fac7,fac8,fac9,fac10,fac12,fac14,fac16,fac18,fac20,fac24,fac28,fac32]
}

function dos(Di){
    if (Di <= 2.5){
        
        return 26.36590 - 63.93760 * Di + 64.5141 * Di**2 - 32.4046 * Di**3 + 8.08566 * Di**4 - 0.801282 * Di**5

    }else{
        return 1;
    }
}

function tres(Di){
    if (Di <= 2.9){
        
        return 11.11180 - 23.185 * Di + 21.5865 * Di**2 - 10.0461 * Di**3 + 2.32282 * Di**4 - 0.212967 * Di**5
    }else{
        return 1;   
    }
}

function cuatro(Di){
    if (Di <= 3.5){
        return 28.50611 - 46.70430 * Di + 31.90431 * Di**2 - 10.91263 * Di**3 + 1.86570 * Di**4 - 0.12747 * Di**5
    }else{
        return 1;   
    }
}   

function cinco(Di){
    if (Di <= 4.4){
        return 24.56368 - 33.70604 * Di + 19.34623 * Di**2 - 5.52132 * Di**3 + 0.78088 * Di**4 - 0.0437473 * Di**5
    }else{
        return 1;   
    }
}

function seis(Di){
    if (Di <= 4.9){
        return 5.32872 + 1.00334 * Di - 3.67571 * Di**2 + 1.70752 * Di**3 - 0.31024 * Di**4 + 0.0201755 * Di**5
    }else{
        return 1;       
    }
}

function siete(Di){
    if (Di <= 5.2){
        return 5.34598 + 0.98810 * Di - 3.15067 * Di**2 + 1.33727 * Di**3 - 0.22285 * Di**4 + 0.0133182 * Di**5
    }else{
        return 1;       
    }
}

function ocho(Di){
    if (Di <= 5.6){
        return 2.61397 + 4.69073 * Di - 4.71553 * Di**2 + 1.58031 * Di**3 - 0.22844 * Di**4 + 0.01219 * Di**5
    }else{
        return 1;       
    }
}

function nueve(Di){
    if (Di <= 6.0){
        return 3.80939 + 2.96448 * Di - 3.58847 * Di**2 + 1.22906 * Di**3 - 0.17730 * Di**4 + 0.00938121 * Di**5
    }else{
        return 1;       
    }
}

function diez(Di){
    if (Di <= 6.1){
        return 11.75138 - 8.15904 * Di + 2.57305 * Di**2 - 0.42384 * Di**3 + 0.03679 * Di**4 - 0.00135613 * Di**5
    }else{
        return 1;       
    }
}

function doce(Di){
    if (Di <= 6.6){
        return 10.94580 - 6.42904 * Di + 1.72900 * Di**2 - 0.24187 * Di**3 + 0.01769 * Di**4 - 0.000547832 * Di**5
    }else{
        return 1;       
    }
}

function catorce(Di){
    if (Di <= 7.2){
        return 14.86832 - 10.1637 * Di + 3.32700 * Di**2 - 0.59480 * Di**3 + 0.0563926 * Di**4 - 0.00221015 * Di**5
    }else{
        return 1;       
    }
}

function diesiseis(Di){
    return 14.10267 - 7.94906 * Di + 1.93841 * Di**2 - 0.22357 * Di**3 + 0.0108383 * Di**4 - 0.00010342 * Di**5
    
}


function diesiocho(Di){
    return 11.29531 - 4.46248 * Di + 0.41286 * Di**2 + 0.09097 * Di**3 - 0.020345 * Di**4 + 0.00109529 * Di**5
    
}

function veinte(Di){
    return 7.14752 + 0.35500 * Di - 1.61359 * Di**2 + 0.49403 * Di**3 - 0.0587857 * Di**4 + 0.00250946 * Di**5
}

function ventiCuatro(Di){
    return 12.3738 - 4.50690 * Di + 0.29009 * Di**2 + 0.12299 * Di**3 - 0.02325 * Di**4 + 0.00117 * Di**5
}

function ventiOcho(Di){
    return 27.50991 - 20.45946 * Di + 6.97580 * Di**2 - 1.25184 * Di**3 + 0.11543 * Di**4 - 0.00432751 * Di**5
}

function treintayDos(Di){
    return 43.35623 - 35.34260 * Di + 12.58238 * Di**2 - 2.29821 * Di**3 + 0.21196 * Di**4 - 0.00785122 * Di**5
}
    
