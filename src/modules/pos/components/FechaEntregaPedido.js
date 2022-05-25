import React, { useState } from 'react';
import { Box, Grid, Stack, Button } from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";

export default function FechaEntregaPedido () {
  const [openModalSave, setOpenModalSave] = useState();
  
  return (
    <Grid item xs={6}>
      <Stack direction="column" justifyContent="space-between" sx={{ height:"100%" }}>
        <Box>
          <Box>
            <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" icon={ICON.SEARCH}/>
          </Box>
          <Stack direction="row" spacing={2}>
            <span>{ICON.PERSON}</span>
            <span>Ingresar Cliente</span>
          </Stack>
          <Stack direction="row" justifyContent="space-between" spacing={2}>
            <Box sx={{ width:"100%" }}>
              <h3>Fecha de Entrega</h3>
              <Controls.InputComponent type="date" />
            </Box>
            <Box sx={{ width:"100%" }}>
              <h3>Desde</h3>
              <Controls.InputComponent type="time" />
              <br />
              <h3>Hasta</h3>
              <Controls.InputComponent type="time" />
            </Box>
          </Stack>
        </Box>

        <Box>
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

              <Button variant="outlined" sx={{ background: "#070942", color: "#fff" }} onClick={() => setOpenModalSave(true)}>
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CHECK}</span>
                  <span>Guardar</span>
                </Stack>
              </Button>

              { openModalSave && 
                <ModalSavePedido
                  openModalSave={openModalSave}
                  setOpenModalSave={setOpenModalSave}
                />
              }
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Grid>
  )
}

const ModalSavePedido = ({ openModalSave, setOpenModalSave }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModalSave}
      handleClose={() => setOpenModalSave(false)}
      maxWidth="xs" 
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
         <h3 style={{ textAlign: "center" }}>La información se ha guardado con éxitos, ya puedes ENVIAR tu PEDIDO DIFERIDO</h3>
        
        <Grid item xs={12}>
          <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
            <Controls.ButtonComponent title="CONTINUAR" className={"button-secondary"} onClick={() => setOpenModalSave(false)} />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  )
}