import React from 'react';
import { Grid } from '@mui/material';
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import SepararCuentas from "../../components/SepararCuentas";

export default function AplicacionDescto () {
  return(
    <Grid container spacing={2}>
      <TomaPedido />
      <CategorySubcategory />
      {/* <SepararCuentas /> */}
      {/* <FinalizarCuentas /> */}
    </Grid>
  )
}