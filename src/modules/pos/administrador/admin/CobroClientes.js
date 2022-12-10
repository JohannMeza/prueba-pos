import React from 'react';
import TomaPedido from "../../components/TomaPedido";
import ProcesoPago from "../../components/ProcesoPago";
import { Grid } from '@mui/material';
import RealizarPago from "../../components/RealizarPago";
import EmisionCredito from "../../components/EmisionCredito";

export default function CobroClientes () {
  return (
    <Grid container spacing={2}>
      <RealizarPago />

      {/* <CategorySubcategory /> */}
      {/* <SepararCuentas /> */}
      {/* <ProcesoPago /> */}
      <EmisionCredito />
    </Grid>    
  )
}