import { Image, FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import datos from '../assets/data/menu.json'

export default function Menu() {
    const menu = datos;
    // console.log(menu);

  return (
    <View>
      <Text style={styles.title}>Menu</Text>
      <FlatList
        data={menu}
        renderItem={({ item }) => (
            /* 
            // Muestra el producto con View
            <View style={styles.container}>
                <Text>Producto {item.idCategory}</Text>
                <Text>{item.strCategory}</Text>
                <Text>{item.strCategoryDescription}</Text>
                <Image source={{ uri: item.strCategoryThumb }} style={styles.img} />
            </View>
            */
            /*
            // Muestra en forma de boton con TouchableOpacity
            <TouchableOpacity style={styles.container}>
            <Text>Producto {item.idCategory}</Text>
                <Text>{item.strCategory}</Text>
                <Text>{item.strCategoryDescription}</Text>
                <Image source={{ uri: item.strCategoryThumb }} style={styles.img} />
            </TouchableOpacity>
            */

            <TouchableOpacity style={styles.container}>

                <Text>Producto {item.idCategory}</Text>
                <Text>{item.strCategory}</Text>

                <View style={{ flexDirection: 'row'}}>
                    <Text style={{ width: '70%' }}>{item.strCategoryDescription}</Text>
                    <Image source={{ uri: item.strCategoryThumb }} style={styles.img} />
                </View>
            </TouchableOpacity>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#666',
        width: 400,
        margin: 5,
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    img: {
        width: 100,
        height: 100,
        alignSelf: 'center', // Centrar la imagen horizontalmente
        resizeMode: 'contain', // Ajustar la imagen al contenedor
    },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
})