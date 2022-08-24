import { Box, Grid } from "@mui/material";
import React from "react";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import EmisionCredito from "../../components/EmisionCredito";

export default function NotaCreditoPage() {
  return (
    <IndexLayout>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={6} sx={{ height: "80vh" }}>
          Hola
        </Grid>
        <EmisionCredito />
      </Grid>
    </IndexLayout>
  );
}
