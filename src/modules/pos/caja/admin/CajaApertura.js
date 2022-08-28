import React, {useEffect} from 'react'
import { useHistory } from "react-router";

const CajaApertura = () => {
  const { push } = useHistory();

  useEffect(() => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));

    if(estacion?.ID_TURNO) push("/pos/caja/caja-pedido");
    else push("/pos/caja/caja-apertura")
  }, []);

  return (
    <>
    </>
  )
}

export default CajaApertura