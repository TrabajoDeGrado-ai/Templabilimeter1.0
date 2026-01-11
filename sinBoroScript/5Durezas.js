export function calcularDurezas(m100,FactoresJ){
    const durezas = [m100.toFixed(1)];
    //  se itera sobre la lista facortes para calcular la dureza en cada
    //  punto de la curva jominy
    for (let fac of FactoresJ){

        let d = m100/fac;
    
        durezas.push(d.toFixed(1));
    }
    return durezas
    
} 
