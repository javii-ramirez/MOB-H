import * as React from "react";
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity  } from "react-native";
import { Searchbar } from "react-native-paper";
import {NavigationContainer} from "@react-navigation/native";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import {useState} from "react";
import Micomponente from "./components/Tag"
import StateCarrito from "./components/CarritoContext"
import { carritoContext } from "./components/CarritoContext"
import { useContext } from "react"
import {Swipeable, GestureHandlerRootView} from "react-native-gesture-handler"



function PantallaPrincipal (){
  return (
    <ScrollView style={styles.scroll1} contentContainerStyle={styles.scrollContenido1}>
      <View style={styles.headerPrincipal} >
        <Image source={require("./assets/titulo2.png")} style={{ width: 300, height: 80 }} />

      </View>

      <View style={styles.slogan}>
        <Text style={styles.sloganTexto}>Las mejores marcas las encuentras en ZAPATEX</Text>
      </View>
      <View style={styles.logoMarcas}>
        <Image source={require("./assets/Adidas_logo.png")} style={{ width: 45, height: 30 }} />
        <Image source={require("./assets/pumaLogo.png")} style={{ width: 50, height: 30 }} />
        <Image source={require("./assets/converseLogo.png")} style={{ width: 45, height: 30 }} />
        <Image source={require("./assets/logoVanz.png")} style={{ width: 50, height: 30 }} />
      </View>
      
      <View style={styles.contenidoPrincipal} >
        <View style={styles.descripcionIndividual}>
          <Ionicons name="people-outline" size={32} color="#1E3897" style={styles.iconoDescripcion} />
          <Text style={styles.tituloDescripcion}>¿Quiénes somos?</Text>
          <Text style={styles.textoDescripcion}>
            ZAPATEX es tu tienda digital multimarca favorita, diseñada para conectar a los amantes del calzado urbano. 
          </Text>
        </View>
        <View style={styles.descripcionIndividual}>
          <Ionicons name="storefront-outline" size={32} color="#1E3897" style={styles.iconoDescripcion} />
          <Text style={styles.tituloDescripcion}>Nuestro Modelo</Text>
          <Text style={styles.textoDescripcion}>
            Seleccionamos y distribuimos los modelos más buscados de Vans, Adidas, Puma y Converse. Reunimos las mejores marcas urbanas en un solo lugar para facilitarte la búsqueda.
          </Text>
        </View>

        <View style={styles.descripcionIndividual}>
          <Ionicons name="flash-outline" size={32} color="#1E3897" style={styles.iconoDescripcion} />
          <Text style={styles.tituloDescripcion}>Compra Express</Text>
          <Text style={styles.textoDescripcion}>
            Potenciamos la velocidad: vitrineas de forma libre, armas tu carrito digital en segundos y recibes tu envío seguro directo en tu casa.
          </Text>
        </View>
        
      </View>
    </ScrollView>
  );
}

function PantallaCompras (){
  const [zapatilla, buscarZapatilla] = React.useState("");
  const listaZapatillas = [
    { id: "1", nombre: "Adidas Vl Court Fc", precio: "$39.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Adidas-Vl-Court-Fc-Hombre-Blanco-Adidas-145774778.png?v=1777314330&width=1280" },
    { id: "2", nombre: "Zapatilla Puma Suede Xl", precio: "$69.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Puma-Suede-Xl-Mujer-Negro-Puma-145369184.png?v=1776774138&width=1280" },
    { id: "3", nombre: "Converse Chuck Taylor", precio: "$42.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Converse-Chuck-Taylor-Cruise-Mujer-Verde-Converse-142093328.png?v=1771517180&width=1280" },
    { id: "4", nombre: "Zapatilla Vans Upland", precio: "$99.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Vans-Upland-Unisex-Rojo-Vans-141649372.png?v=1770752280&width=1280" },
    { id: "5", nombre: "Zapatilla Adidas Grand Court Alpha 00S", precio: "$54.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Adidas-Grand-Court-Alpha-00S-Hombre-Gris-Adidas-142156683.png?v=1774108956&width=1280" },
    { id: "6", nombre: "Zapatillas Puma Rebound Retro", precio: "$44.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatillas-Puma-Rebound-Retro-Hombre-Blanco-Puma-7780911.jpg?v=1763780975&width=1280" },
    { id: "7", nombre: "Zapatillas Converse Run Star Trainer", precio: "$59.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatillas-Converse-Run-Star-Trainer-Mujer-Rojo-Converse-63263159.png?v=1763782227&width=1280" },
    { id: "8", nombre: "Zapatilla Vans Hylane", precio: "$62.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Vans-Hylane-Hombre-Gris-Vans-141648989.png?v=1770752236&width=1280" },
    { id: "9", nombre: "Zapatillas Converse CL98", precio: "$49.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatillas-Converse-CL98-Hombre-Gris-Converse-7871097.jpg?v=1763781944&width=1280" },
    { id: "10", nombre: "Zapatilla Puma Cc Park Vulc Cadete", precio: "$74.990", img: "https://www.blockstore.cl/cdn/shop/files/Zapatilla-Puma-Cc-Park-Vulc-Cadete-Negro-Puma-142367625.png?v=1774109436&width=1280" },
  ];

  const zapatillasFiltradas = listaZapatillas.filter((item) => {
    return item.nombre.toLowerCase().includes(zapatilla.toLowerCase());
  });

  

  return (
    <ScrollView style={styles.scroll1} contentContainerStyle={styles.scrollContenido1}>
      <View style={styles.headerPrincipal} >
        <Searchbar
          placeholder="¿Qué zapatillas buscas?"
          onChangeText={(texto) => buscarZapatilla(texto)}
          value={zapatilla}
          style={styles.buscador}
          inputStyle={{ fontSize: 14}}
        />
      </View>

      <View style={styles.contenedorPoroductos}>
        {zapatillasFiltradas.map((item) => (
          <Micomponente 
            id={item.id}
            nombreZapatilla={item.nombre}
            precioZapatilla={item.precio}
            imagenZapa={item.img}
          />
        ))}
      </View>
    </ScrollView>
  );
}


function PantallaCarrito (){
  const { carrito, EliminarDelCarrito, vaciarCarrito } = useContext(carritoContext)
  if (carrito.length ===0){
    return (
      <View style={styles.contenedorCarrito}>
        <Ionicons name="cart-outline" size={60} color="#1E3897" />
        <Text>Tu carrito está vacío</Text>
      </View>
    )
  }

  const renderRightSwipe = (id) =>(
    <View style={styles.contenedorDeslizaBorrar}>
      <TouchableOpacity style={styles.botonDeslizaBorrar} onPress={() => EliminarDelCarrito(id)} >
        <Ionicons name= "trash" size={26} color="red"/>
      
      </TouchableOpacity>
    </View>
  )

  return (
    
      <ScrollView style={styles.scroll1} contentContainerStyle={styles.scrollContenido1}>
        {carrito.map((item) => (
          <View style={styles.contenedorItem}>
            <Swipeable renderRightActions={() => renderRightSwipe(item.id)}>
              <View style={styles.itemCarrito}>
                <View>
                  <Image source={{uri: item.img}} style={{ width: 100, height: 75, marginRight:10 }} />
                </View>
                <View>
                  <Text style={styles.nombreItem}>{item.nombre}</Text>
                  <Text style={styles.textoItem}>Cantidad: {item.cantidad}</Text>
                  <Text style={styles.textoItem}>{item.precio}</Text>
                  <TouchableOpacity onPress={() => EliminarDelCarrito(item.id)}>
                  </TouchableOpacity>
                </View>
              </View>
            </Swipeable>
          </View>
        ))}
      </ScrollView>
    
  );
}

function PantallaCuenta (){
  return (
    <View style={styles.contenedorCuenta}>
      <Text>Pantalla de cuenta</Text>
    </View>
    
  );
}

const Tab = createBottomTabNavigator();

export default function App(){
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StateCarrito>
        <NavigationContainer>
          <Tab.Navigator 
          screenOptions={({route}) =>({
            tabBarIcon: ({focused, color, size}) => {
              let iconName;
              if (route.name === "Home"){
                iconName = focused ? "home" : "home-outline";
              } else if (route.name === "Compra"){
                iconName = focused ? "bag-handle" : "bag-handle-outline";
              } else if (route.name === "Carrito"){
                iconName = focused ? "cart" : "cart-outline";
              } else if (route.name === "Cuenta"){
                iconName = focused ? "person" : "person-outline";
              }
              return (
                <Ionicons name={iconName} size={size} color={color} />
              )          
            },
            headerShown: false,
          })}

          >
            <Tab.Screen name="Home" component={PantallaPrincipal} options={{title:"Inicio"}}/>
            <Tab.Screen name="Compra" component={PantallaCompras} options={{title:"Productos"}}/>
            <Tab.Screen name="Carrito" component={PantallaCarrito} options={{title:"Carrito"}}/>
            <Tab.Screen name="Cuenta" component={PantallaCuenta} options={{title:"Cuenta"}}/>
          </Tab.Navigator>
        </NavigationContainer>
      </StateCarrito>
    </GestureHandlerRootView>
  )
}






const styles = StyleSheet.create({
  scroll1: {
    flex: 1
  },
  scrollContenido1:{
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 30,
  },
  descripcionIndividual: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 10
  },
  iconoDescripcion: {
    marginBottom: 10,
    marginTop: 10
  },
  tituloDescripcion: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 6,
  },
  textoDescripcion: {
    fontSize: 10,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 14,
    marginBottom: 20,
  },
  headerPrincipal: {
    width: "100%",
    backgroundColor: "#1E3897",
    alignItems: "center",
    paddingTop: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20
  },
  slogan: {
    width: "90%",
    backgroundColor: "#1E3897",
    padding: 10,
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 20,
  },
  sloganTexto: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  logoMarcas: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    padding: 10,
    marginBottom: 20
  },
  contenidoPrincipal: {
    flex: 1,
    width: "90%",
    backgroundColor: "white",
    borderRadius: 20,
    marginBottom: 20
  },
  contenedorCarrito: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  contenedorCuenta: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  buscador: {
    width: "90%",
    borderRadius: 20,
    marginBottom: 20,
    marginTop: 20,
    backgroundColor: "white",
  },
  contenedorPoroductos:{
    width: "100%", 
    alignItems: "center"
  },
  itemCarrito: {
    width: "100%",
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    borderBottomWidth: 1,
    borderColor: "#E0E0E0",
    marginBottom: 10
  },
  nombreItem: {
    width: "80%",
    fontWeight: "bold",
    fontSize: 12,
    color: "#334155"
  }, 
  textoItem: {
    fontSize: 10,
    color: "#64748B",
  },
  contenedorItem: {
    width: "90%",
    marginBottom: 10
  },
  contenedorDeslizaBorrar:{
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    backgroundColor: "#F0E0E0FF",
    borderRadius: 8,
    marginBottom: 18

  },
  botonDeslizaBorrar: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  }

});





