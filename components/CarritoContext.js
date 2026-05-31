import {createContext, useContext, useState} from "react"
export const carritoContext = createContext()

const StateCarrito = ({children})=>{
  const [carrito, setCarrito] = useState([])

  const AgregarAlCarrito = (zapatilla,cantidad) =>{
    if (cantidad ===0) return;
    console.log("Agregando: ", zapatilla.nombre, " Cantidad: ", cantidad)
    setCarrito((prev) =>{
      const existe = prev.find((item) => item.id === zapatilla.id); //Devuelve el que tiene el mismo ID

      if (existe) {
        return prev.map((item)=> {
          if (item.id === zapatilla.id){
            return{...item, cantidad: item.cantidad + cantidad};
          } else {
            return item
          }
        })
      }
      return [...prev, { ...zapatilla, cantidad }]
    })
  }

  const EliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !==id)) //Quedate con todos los items excepto el que tenga ese ID 
  }

  const vaciarCarrito = () => setCarrito([])

  return (
    <carritoContext.Provider
      value = {{
        carrito, 
        AgregarAlCarrito,
        EliminarDelCarrito,
        vaciarCarrito,
      }}
    >
      {children}
    </carritoContext.Provider>
  );
}
export default StateCarrito