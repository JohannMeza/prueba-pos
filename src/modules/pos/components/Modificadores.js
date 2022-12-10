import React from "react";
import { Paper, Box, Grid, Stack, Button } from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import './CategorySubcategory.css';

export default function Modificadores() {
  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <Box>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="TEXTO_BUSQUEDA"
              icon={ICON.SEARCH}
            />
          </Box>
          <Box>
            <Stack direction="row" sx={{ flexWrap: "wrap" }}>
              <Box className="styleBox styleBoxGrupo">OPERADOR</Box>
              <Box className="styleBox styleBoxGrupo">OPERADOR</Box>
              <Box className="styleBox styleBoxGrupo">OPERADOR</Box>
              <Box className="styleBox styleBoxGrupo">OPERADOR</Box>
              <Box className="styleBox styleBoxGrupo">ADICIONAL</Box>
            </Stack>
          </Box>
        </Box>

        <Box>
          <Stack direction="row" spacing={2} sx={{ padding: "15px" }}>
            <Box>
              <Stack direction="row" alignItems="center">
                <Box sx={{ background: "#D6D8F9", borderRadius: "5px", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>{ICON.MINUS}</Box>
                <h3 style={{ width: "40px", textAlign: "center" }}>00</h3>
                <Box sx={{ background: "#D6D8F9", borderRadius: "5px", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>{ICON.ADD}</Box>
              </Stack>
            </Box>

            <Box sx={{ background: "#D6D8F9", padding: "10px" }}>
              En este casillero se debe ir tipeando los comandos que el mozo ingrese en el pedido n este casillero se debe ir tipeando los comandos.
            </Box>
          </Stack>

          <Box>
            <Stack direction="row" spacing={2}>
              <span>{ICON.INFO}</span>
              <span>Observaciones del Pedido</span>
            </Stack>
          </Box>

          <Box>
            <Box sx={{ padding: "15px 5px", background: "#EBECFF" }}>Estas observaciones no deben alterar la receta</Box>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button variant="outlined" sx={{ background: "#D60A0A", color: "#fff" }}>
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CLOSE}</span>
                  <span>Descartar</span>
                </Stack>
              </Button>

              <Button variant="outlined" sx={{ background: "#070942", color: "#fff" }}>
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CHECK}</span>
                  <span>Guardar</span>
                </Stack>
              </Button>
            </Stack>
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
}
