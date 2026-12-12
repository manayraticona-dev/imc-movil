import React from 'react'; 
import { Pressable, StyleSheet, Text } from 'react-native'; 
 
export default function Boton({ titulo, onPress, tipo = 'primario', deshabilitado = 
false }) { 
  return ( 
    <Pressable 
      onPress={onPress} 
      disabled={deshabilitado} 
      style={({ pressed }) => [ 
        styles.base, 
        tipo === 'primario' ? styles.primario : styles.secundario, 
        pressed && styles.presionado, 
        deshabilitado && styles.deshabilitado, 
      ]} 
    > 
      <Text style={[styles.texto, tipo === 'secundario' && styles.textoSecundario]}> 
        {titulo} 
      </Text> 
    </Pressable> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  base: { flex: 1, paddingVertical: 14, borderRadius: 10, alignItems: 'center' }, 
  primario: { backgroundColor: '#2563eb' }, 
  secundario: { backgroundColor: '#e2e8f0' }, 
  presionado: { opacity: 0.7 }, 
  deshabilitado: { opacity: 0.4 }, 
  texto: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' }, 
  textoSecundario: { color: '#334155' }, 
}); 