import React from 'react'; 
import { StyleSheet, Text, TextInput, View } from 'react-native'; 
 
export default function Campo({ etiqueta, valor, onCambio, placeholder, unidad, teclado='decimal-pad', tamano=6 }) { 
  return ( 
    <View style={styles.grupo}> 
      <Text style={styles.etiqueta}>{etiqueta}</Text> 
      <View style={styles.fila}> 
        <TextInput 
          style={styles.input} 
          value={valor} 
          onChangeText={onCambio} 
          placeholder={placeholder} 
          keyboardType= {teclado}
          maxLength={tamano} 
        /> 
        {unidad && <Text style={styles.unidad}>{unidad}</Text>}
      </View> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  grupo: { width: '100%', marginBottom: 16 }, 
  etiqueta: { fontSize: 14, color: '#475569', marginBottom: 6, fontWeight: '600' }, 
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10 }, 
  input: { 
    flex: 1, 
    backgroundColor: '#ffffff', 
    borderWidth: 1, 
    borderColor: '#cbd5e1', 
    borderRadius: 10, 
    paddingHorizontal: 14, 
    paddingVertical: 12, 
    fontSize: 18, 
  }, 
  unidad: { width: 36, fontSize: 16, color: '#64748b' }, 
}); 