import React from 'react';
import { Paper, Box, Grid, Stack, Button } from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";

export default function EditarEntregaPedido () {
  return (
    <Grid item xs={6}>
      <Stack direction="column" justifyContent="space-between" sx={{ height:"100%" }}>
        <Box>
          <Box>
            <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" icon={ICON.SEARCH}/>
          </Box>
       
          <Stack direction="row" justifyContent="space-between" spacing={2}>
            <Box sx={{ width:"100%" }}>
              <h3>Fecha de Entrega</h3>
              <Controls.InputComponent type="date" />
            </Box>
            <Box sx={{ width:"100%" }}>
              <h3>Hora de Entrega</h3>
              <Controls.InputComponent type="time" />
            </Box>
          </Stack>
          <br />
          <Paper sx={{ p: 1, display: "flex", flexDirection: "row" }}>
            <span>{ICON.PERSON}</span>
            <span>FELICITAS ISABEL GALLEGOS CANALES 08864320</span>
          </Paper>
        </Box>

        <Box>
          <Box>
            <Stack direction="row" spacing={2}>
              <span>{ICON.INFO}</span>
              <span>Observaciones del Pedido</span>
            </Stack>
          </Box>

          <Box>
            <Box sx={{ padding: "15px 5px", background: "#EBECFF" }}>Por favor llamar un día antes para recordarle</Box>
              <Stack
                spacing={2}
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Button endIcon={ICON.EDIT} className="button-principal" variant="outlined">EDITAR</Button>
              </Stack>
            </Box>
        </Box>
      </Stack>
    </Grid>
  )
}