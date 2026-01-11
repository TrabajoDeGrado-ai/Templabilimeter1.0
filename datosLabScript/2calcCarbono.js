export function calcularCarbono(durezaUno) {

    
    let carbono = encontrarX(durezaUno, 0.01, 0.9); // rango donde crees que está la solución
    
    return carbono;
}


// Tu función objetivo: f(x) = H(x) - H_dado


function f(x) {
  return 33.087 + 50.723 * x + 33.662 * x**2 - 2.7048 * x**3 - 107.02 * x**4 + 43.523 * x**5;
}

function encontrarX(h, xMin, xMax, tolerancia = 0.0001, maxIter = 1000) {
  let iter = 0;
  while ((xMax - xMin) > tolerancia && iter < maxIter) {
    let xMid = (xMin + xMax) / 2;
    let fMid = f(xMid) - h;

    if (Math.abs(fMid) < tolerancia) {
      return xMid;
    }

    if ((f(xMin) - h) * fMid < 0) {
      xMax = xMid;
    } else {
      xMin = xMid;
    }

    iter++;
  }

  return (xMin + xMax) / 2; // Aproximación final
}