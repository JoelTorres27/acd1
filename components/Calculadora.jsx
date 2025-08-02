import { TextInput, Image, StyleSheet, Text, View, TouchableOpacity, Alert, Vibration} from 'react-native'
import React, { useState } from 'react'

export default function Calculadora() {
    const [temperatura, setTemperatura] = useState(0)

    function transformar(temp) {
        // Convertir de Celsius a Fahrenheit
        const resultado = (temp * 9/5) + 32;
        Alert.alert("Transformacion","La temperatura es: " + resultado + "°F");
        Vibration.vibrate(1000); // Vibrar por 1 segundo
    }

  return (
    <View>
      <Text style={{fontSize: 50}}>Calculadora</Text>
      <Image 
      source={{ uri: "https://static.vecteezy.com/system/resources/previews/019/860/394/non_2x/thermometer-icon-colorful-free-png.png" }}
      style={styles.img} />

      <TextInput
      style={styles.input}
      placeholder="Ingresar temperatura"
      keyboardType="numeric"
      onChangeText={ (text) => setTemperatura(text) }
      />

      <TouchableOpacity style={styles.btn} onPress={() => transformar(temperatura)}>
        <Text style={{fontSize: 30}}>Calcular</Text>
        <Image
        style={styles.img2} 
        source={require('../assets/images/temperature-sensor.png')} />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: '#666',
        borderRadius: 20,
        alignItems: 'center',
        width: "350"
    },
    img2: {
        width: 50,
        height: 50,
    },
    input: {
        fontSize: 30,
    },
    img: {
        width: 100,
        height: 100,
        alignSelf: 'center' // Centrar la imagen horizontalmente
    }
});