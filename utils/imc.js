export function aNumero(texto) { 
  return parseFloat(String(texto).replace(',', '.')); 
} 
 
export function validarMedidas(pesoTxt, tallaTxt) { 
  const peso = aNumero(pesoTxt); 
  const talla = aNumero(tallaTxt); 
 
  if (isNaN(peso) || isNaN(talla)) { 
    return { ok: false, error: 'Ingresa el peso y la talla con números.' }; 
  } 
  if (peso < 20 || peso > 300) { 
    return { ok: false, error: 'El peso debe estar entre 20 y 300 kg.' }; 
  } 
  if (talla < 0.5 || talla > 2.5) { 
    return { ok: false, error: 'La talla debe estar entre 0.50 y 2.50 m.' }; 
  } 
  return { ok: true, peso, talla }; 
} 
 
export function calcularIMC(pesoKg, tallaM) { 
  return pesoKg / (tallaM * tallaM); 
} 
 
export function clasificarIMC(imc) { 
  if (imc < 18.5) return { categoria: 'Bajo peso', color: '#69c0ef' }; 
  if (imc < 25) return { categoria: 'Peso normal', color: '#186032' }; 
  if (imc < 30) return { categoria: 'Sobrepeso', color: '#977130' }; 
  return { categoria: 'Obesidad', color: '#6a1010' }; 
} 

export function rangoPesoSaludable(talla) {
  const min = 18.5 * (talla * talla);
  const max = 24.9 * (talla * talla);
  return { min, max };
}