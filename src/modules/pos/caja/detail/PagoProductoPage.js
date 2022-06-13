import React, { memo } from "react";
import { useHistory } from "react-router-dom";
import { Stack, Box, Grid, Typography } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { MessageUtil } from "../../../../util/MessageUtil";
import RealizarPago from "../../components/RealizarPago";
import ProcesoPago from "../../components/ProcesoPago";
import FooterComponent from '../admin/FooterComponent';

export const PagoProductoPage = memo(() => {
  const { push } = useHistory();
  const programarPedido = () => {
  };
  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1}>
        <RealizarPago />
        <ProcesoPago />
      </Grid>
    </IndexLayout>
  );
});
