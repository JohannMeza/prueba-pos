import React, { useState } from "react";
import {
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { Box } from "@mui/system";

export default function EmisionCredito() {
  const [openModal, setOpenModal] = useState(null);
  
  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          height: "100%",
        }}
      >
        <h2 className="css-font-blue" style={{ textAlign: "center" }}>
          EMISIÓN DE NOTA DE CRÉDITO
        </h2>

        <Box sx={{ padding: "0 10px" }}>
          <RadioGroup
            aria-labelledby="demo-form-control-label-placement"
            name=""
          >
            TIPO DE DOCUMENTO
            <br />
            <br />
            <Stack direction="row" justifyContent="center" spacing={3}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                  <FormControlLabel
                    value="2"
                    control={<Radio />}
                    label="BOLETA"
                    labelPlacement="end"
                  />
                </Grid>
              </Stack>

              <Stack direction="row" spacing={3} alignItems="center">
                <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                  <FormControlLabel
                    value="1"
                    control={<Radio />}
                    label="FACTURA"
                    labelPlacement="end"
                  />
                </Grid>
              </Stack>
            </Stack>
          </RadioGroup>

          <br />

          <Box>
            COMPLETA DATOS DE DOCUMENTO
            <br />
            <br />
            <Stack direction="row" justifyContent="center" spacing={3}>
              <Box
                className="button-light-blue"
                sx={{
                  minWidth: "40px",
                  height: "40px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                F
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Controls.InputComponent />
                SERIE
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Controls.InputComponent />
                NUMERACIÓN
              </Box>
            </Stack>
          </Box>

          <br />

          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                MÉTODO DE PAGO
              </Grid>

              <Grid
                item
                xs={6}
                sm={6}
                md={6}
                lg={6}
                xl={6}
                xxl={6}
                className="button-light-blue"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                }}
              >
                <Box>EFECTIVO</Box>
              </Grid>
            </Stack>
          </Box>

          <br />

          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                FECHA / HORA
              </Grid>

              <Grid
                item
                xs={6}
                sm={6}
                md={6}
                lg={6}
                xl={6}
                xxl={6}
                className="button-light-blue"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                }}
              >
                <Box>22/02/2021 04:30 PM</Box>
              </Grid>
            </Stack>
          </Box>

          <br />

          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                MONTO
              </Grid>

              <Grid
                item
                xs={6}
                sm={6}
                md={6}
                lg={6}
                xl={6}
                xxl={6}
                className="button-light-blue"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                }}
              >
                <Box>S/ 345.00</Box>
              </Grid>
            </Stack>
          </Box>

          <br />

          <Grid container spacing={2} sx={{ pl: 2 }}>
            <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
              <React.Fragment>
                <Stack
                  spacing={3}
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
                    title="EMITIR"
                    className="button-principal"
                    size="small"
                    onClick={() => setOpenModal(true)}
                  />
                </Stack>
              </React.Fragment>
            </Grid>
          </Grid>
        </Box>

        { openModal && <ModalEmisionCredito openModal={openModal} setOpenModal={setOpenModal} /> }
      </Paper>
    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, setOpenModal }) => {
  return(
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }} className="css-font-blue">NOTA DE CRÉDITO N° 1234-000000898 creada con éxito.</h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="EMITIR NUEVA"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="SALIR"
              className={"button-principal"}
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  )
}