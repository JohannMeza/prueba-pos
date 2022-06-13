import React, { memo } from "react";
import { Grid } from "@mui/material";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import RealizarPago from "../../components/RealizarPago";
import ProcesoPago from "../../components/ProcesoPago";
import FooterComponent from "../admin/FooterComponent";

export const PagosPedidoPage = memo(() => {
  return (
    <IndexLayout footerBar={<FooterComponent />}>
      <Grid container spacing={1}>
        <RealizarPago />
        <ProcesoPago />
      </Grid>
    </IndexLayout>
  );
});
