import React from 'react';
import { Grid } from '@mui/material';
import TomaPedido from "../../components/TomaPedido";
import BoletaElectronica from "../../components/BoletaElectronica";

export default function AplicacionDescto () {
  return(
    <Grid container spacing={2}>
      <TomaPedido />
      <BoletaElectronica />
    </Grid>
  )
}