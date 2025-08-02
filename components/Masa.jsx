import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function Masa() {
    const [peso, setpeso] = useState(0)
    const [altura, setaltura] = useState(0)

    function calcularIMC() {
        let IMC = peso / (altura * altura);

        if (IMC < 18.5) {
            Alert.alert("Peso insuficiente", "Tu IMC es: " + IMC.toFixed(2));
        } else if (IMC >= 18.5 && IMC < 24.9) {
            Alert.alert("Peso normal", "Tu IMC es: " + IMC.toFixed(2));
        } else {
            Alert.alert("Sobrepeso", "Tu IMC es: " + IMC.toFixed(2));
        }
    }

  return (
    <View>
        <Text style={{fontSize: 60}}>Masa Corporal</Text>
        <TextInput
        placeholder='Ingrese peso'
        style={styles.input}
        keyboardType='numeric'
        onChangeText={ (text) => setpeso(text) }
        />
        <TextInput
        placeholder='Ingrese altura'
        style={styles.input}
        keyboardType='numeric'
        onChangeText={ (text) => setaltura(text) }
        />

       <TouchableOpacity style={styles.btn} onPress={() => calcularIMC()}>
           <Text>Calcular IMC</Text>
       </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: '#666',
        borderRadius: 20,
        alignItems: 'center',
        padding: 10,
        marginTop: 20,
    },
    input: {
        fontSize: 40,
        backgroundColor: '#ddd',
        margin: 2,
        borderRadius: 10,
        paddingHorizontal: 20,
    }
})