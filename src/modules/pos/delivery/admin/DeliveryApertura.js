import React, {useEffect} from 'react'
import { useHistory } from "react-router";
import { frontPath } from '../../../../constants/path';

export const DeliveryApertura = () => {
  const { push } = useHistory();

  useEffect(() => {
    let estacion = JSON.parse(window.localStorage.getItem("Estacion"));

    console.log(estacion?.ID_TURNO)
    if(estacion?.ID_TURNO) push(frontPath.DELIVERY_PEDIDO);
    else push(frontPath.DELIVERY_APERTURA)
  }, []);

  return (
    <>
    </>
  )
}