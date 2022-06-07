import React from 'react';
import { Paper, Box, Grid, Stack , Button} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";

const dataIntial = [
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
  { id: "SELECCIONA CUENTA N°12345678912-1", cant: "0 PRODUCTOS" },
]

export default function SepararCuentas () {
  return (
    <Grid item xs={6}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Stack
              direction="row"
              justifyContent="center"
              spacing={1}
              sx={{ padding: "5px 0", gap: "40px" }}
            >
              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.ADD}</span>
                  <span>Nuevas <br /> Cuentas</span>
                </Stack>
              </Button>

              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.SEARCH}</span>
                  <span>Traer <br /> Cuentas</span>
                </Stack>
              </Button>
          </Stack>

          <Box sx={{ padding: "0 15px", height: "470px", overflowY: "auto" }} className="scrollbar-box">
            { dataIntial && dataIntial.map((el, index) => 
              <Grid container className="color-principal" key={index} padding={1} sx={{ boxShadow: "0 4px 4px 0 rgba(0,0,0,.25)" }}>
                <Grid item xs={11} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>{el.id}</h4>
                  <span>{el.cant}</span>
                </Grid>
                <Grid item xs={1} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <Controls.ButtonIconComponent 
                    title="Eliminar"
                    icon={ICON.DELETE}
                  />
                </Grid>
              </Grid>
              ) }
          </Box>

          <Box sx={{ padding: "15px 0" }}>
            <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Stack
                    spacing={2}
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Controls.ButtonComponent
                      title="CANCELAR"
                      className="button-secondary"
                      size="small"
                    />
                    <Controls.ButtonComponent
                      title="INICIAR"
                      className="button-principal"
                      size="small"
                    />
                  </Stack>
                </React.Fragment>
              </Grid>
            </Grid>
          </Box>
        </React.Fragment>
      </Paper>
    </Grid>
  )
}