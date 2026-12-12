import React, { useState } from 'react'; 
import { 
  StyleSheet, Text, View, ScrollView, KeyboardAvoidingView, Platform, 
} from 'react-native'; 
import Campo from './components/Campo'; 
import Boton from './components/Boton'; 
import TarjetaResultado from './components/TarjetaResultado'; 
import { calcularIMC, clasificarIMC, validarMedidas, rangoPesoSaludable } from './utils/imc'; 
import Footer from './components/Footer';
 
export default function App() { 
  const [peso, setPeso] = useState(''); 
  const [talla, setTalla] = useState(''); 
  const [nombre, setNombre] = useState('');
  const [resultado, setResultado] = useState(null); 
  const [error, setError] = useState(''); 
  const [historial, setHistorial] = useState([]); 
 
  const calcular = () => { 
    const validacion = validarMedidas(peso, talla); 
    if (!validacion.ok) { 
      setError(validacion.error); 
      setResultado(null); 
      return; 
    } 
    const imc = calcularIMC(validacion.peso, validacion.talla); 
    const { categoria, color } = clasificarIMC(imc); 
    const rango = rangoPesoSaludable(validacion.talla);
    setError(''); 
    setResultado({ imc, categoria, color, rango }); 
    setHistorial((prev) => [ 
      { id: Date.now().toString(), peso: validacion.peso, talla: validacion.talla, imc, categoria, color, nombre }, ...prev, 
    ]); 
  }; 
 
  const limpiar = () => { 
    setPeso(''); 
    setTalla(''); 
    setResultado(null); 
    setError(''); 
    setNombre('');
  }; 

  const limpiarHistorial = () => {
    setHistorial([]);
  }

 
  return ( 
    <KeyboardAvoidingView 
      style={styles.pantalla} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
    > 
      <ScrollView 
        contentContainerStyle={styles.contenido} 
        keyboardShouldPersistTaps='handled' 
      > 
        <Text style={styles.titulo}>Feria de Salud Escolar</Text> 
        <Text style={styles.subtitulo}>Plaza de Armas de Puno · Calculadora de IMC</Text> 
 
        <Campo etiqueta='Peso' valor={peso} onCambio={setPeso} placeholder='Ej. 68.5' unidad='kg' /> 
        <Campo etiqueta='Talla' valor={talla} onCambio={setTalla} placeholder='Ej. 1.65' unidad='m' /> 
        <Campo etiqueta='Nombre' valor={nombre} onCambio={setNombre} placeholder='Ej. Marc Anthony' teclado='default' tamano={100} />
 
        {error !== '' && <Text style={styles.error}>{error}</Text>} 
 
        <View style={styles.filaBotones}> 
          <Boton titulo='Limpiar' tipo='secundario' onPress={limpiar} /> 
          <Boton titulo='Calcular IMC' onPress={calcular} /> 
        </View> 
 
        {resultado !== null && ( 
          <TarjetaResultado 
            imc={resultado.imc} 
            categoria={resultado.categoria} 
            color={resultado.color} 
            rango={resultado.rango}
          /> 
        )}
        {historial.length > 0 && ( 
          <View style={styles.historial}> 
            <Text style={styles.historialTitulo}>Mediciones de hoy ({historial.length})</Text> 
            <Boton titulo='Limpiar Historial' onPress={limpiarHistorial}/>
            {historial.map((m, i) => ( 
              <View key={m.id} style={styles.item}> 
                <Text style={styles.itemTexto}> 
                  {historial.length - i}. {m.peso} kg · {m.talla} m · {m.nombre} 
                </Text> 
                <Text style={[styles.itemImc, { color: m.color }]}> 
                  {m.imc.toFixed(1)} · {m.categoria} 
                </Text> 
              </View> 
            ))} 
          </View> 
        )} 
      </ScrollView> 
      <Footer/>
    </KeyboardAvoidingView> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  pantalla: { flex: 1, backgroundColor: '#f4f6f9' }, 
  contenido: { padding: 24, paddingTop: 56, alignItems: 'center' }, 
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#1e293b' }, 
  subtitulo: { fontSize: 14, color: '#64748b', marginBottom: 24 }, 
  error: { width: '100%', color: '#dc2626', fontSize: 14, marginBottom: 12 }, 
  filaBotones: { width: '100%', flexDirection: 'row', gap: 12 }, 
  historial: { width: '100%', marginTop: 28 }, 
  historialTitulo: { fontSize: 16, fontWeight: 'bold', color: '#1e293b', 
  marginBottom: 8 }, 
  item: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    backgroundColor: '#ffffff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 6, 
  }, 
  itemTexto: { color: '#334155' }, 
  itemImc: { fontWeight: 'bold' }, 
});