import React from 'react'; 
import { StyleSheet, Text, View } from 'react-native'; 
 
export default function TarjetaResultado({ imc, categoria, color, rango }) { 
  return ( 
    <View style={[styles.tarjeta, { borderColor: color }]}> 
      <Text style={styles.titulo}>Tu IMC es</Text> 
      <Text style={[styles.valor, { color }]}>{imc.toFixed(1)}</Text> 
      <Text style={[styles.categoria, { backgroundColor: color }]}>{categoria}</Text> 
      
      <Text style={styles.rango}>
        Peso saludable para tu talla: {rango.min.toFixed(1)} a {rango.max.toFixed(1)} kg
      </Text>

      <Text style={styles.aviso}> 
        Valor referencial. Consulta con un profesional de salud para una evaluación completa. 
      </Text> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  tarjeta: { 
    width: '100%', 
    backgroundColor: '#ffffff', 
    borderWidth: 2, 
    borderRadius: 14, 
    padding: 20, 
    alignItems: 'center', 
    marginTop: 20, 
  }, 
  titulo: { fontSize: 15, color: '#475569' }, 
  valor: { fontSize: 56, fontWeight: 'bold' }, 
  categoria: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold', 
    paddingHorizontal: 16, 
    paddingVertical: 6, 
    borderRadius: 20, 
    overflow: 'hidden', 
  }, 
  aviso: { fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 12 }, 
}); 