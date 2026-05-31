import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {useState} from "react";
import { Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useContext } from "react";
import { carritoContext } from "../components/CarritoContext";
import { useAudioPlayer } from "expo-audio"


export default function Micomponente(props) {
  const [contador, setContador] = useState(0);
  const { AgregarAlCarrito } = useContext(carritoContext);

  const Suma  = () => {setContador(contador+1)}

  const Resta  = () => {
    if (contador>0){
      setContador(contador-1)
    }
  }

  const Agregar = () => {
    AgregarAlCarrito(
      {
        id: props.id,
        nombre: props.nombreZapatilla,
        precio: props.precioZapatilla,
        img: props.imagenZapa,
      },
      contador
    )
    setContador(0);
  }

  const sonido = require("../assets/sonidoCompra.mp3")
  const play = useAudioPlayer(sonido);

  return (
    <View style={styles.containerEtiqueta}>
      <Text style={styles.textZapa}>{props.nombreZapatilla}</Text>
      <Image source={{uri: props.imagenZapa}} style={{ width: 200, height: 150 }} />
      <Text style={styles.textZapa}>{props.precioZapatilla}</Text>

      <View style={styles.containerBotones}>
        <TouchableOpacity style={styles.boton2} onPress={() => Resta()}>
          <Ionicons name="remove-circle" size={20} color="#25327E" />

        </TouchableOpacity>

        <Text style={styles.contadorTexto}>{contador}</Text>

        <TouchableOpacity style={styles.boton2} onPress={() => Suma()}>
            <Ionicons name="add-circle" size={20} color="#25327E" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton} onPress={() => {
          Agregar();
          play.seekTo(0);
          play.play();
        }}>
          <MaterialCommunityIcons name="cart-plus" size={20} color="white" />
        </TouchableOpacity>
      
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  containerEtiqueta:{
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "white",
    borderRadius: 20, 
    marginBottom: 10,
    width: "90%"
  },
  textZapa: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#334155"
  },
  containerBotones:{
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "90%",
    borderRadius: 10,
    padding: 7,
    marginTop: 20,
    alignSelf: "center",
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: "#25327E",
    gap: 10,
  },
  boton: {
    width: 30,
    height: 30,
    marginLeft: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#25327E",
    padding: 5,
    borderRadius: 100
  },
  boton2: {
    
  },
  contadorTexto: {
    fontSize: 20,
    fontWeight: "bold"
  },

  
});
