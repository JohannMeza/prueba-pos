import { Box, Grid } from "@mui/material";
import React from "react";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import EmisionCredito from "../../components/EmisionCredito";
import RealizarPago from '../../components/RealizarPago';

export default function NotaCreditoPage() {
  return (
    <IndexLayout>
      <Grid container spacing={1} justifyContent="center" alignContent="center">
        <Grid item xs={6} sx={{ backgroundColor: 'teal' }}>
          {/* <RealizarPago /> */}
        </Grid>
        <EmisionCredito />
      </Grid>
    </IndexLayout>
  );
}
