import React, { memo, useState } from "react";
import { Box, Grid, Stack } from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import "./Documentos.css";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { useHistory } from "react-router";

export default function Documentos() {
  const { push } = useHistory()
  
  return (
    <IndexLayout>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={10}>
          <h2 style={{ textAlign: "center" }} className="css-font-blue">DOCUMENTOS</h2>

          <Box className="documentos-content">
            <Box 
              className="documentos-botones" 
              onClick={() => push("/pos/administrador/emision_nota_credito/new")}
            >
              {ICON.PERSON}
              NUEVA NOTA DE CRÉDITO
            </Box>
            <Box 
              className="documentos-botones"
              onClick={() => push("/pos/administrador/comprobantes")}
            >
              {ICON.PERSON}
              COMPROBANTES
            </Box>
            <Box className="documentos-botones">
              {ICON.PERSON}
              REPORTES
            </Box>
            <Box className="documentos-botones">
              {ICON.PERSON}
              CUENTAS CORRIENTES
            </Box>
            <Box className="documentos-botones">
              {ICON.PERSON}
              DECLARACIONES
            </Box>
          </Box>
        </Grid>
      </Grid>
    </IndexLayout>
  );
}
