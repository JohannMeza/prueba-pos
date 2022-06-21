import { Box, Grid, Stack } from "@mui/material";
import React, { memo } from "react";
import { useHistory } from "react-router";
import Controls from "../../../../framework/components/Controls";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";

export const CajaAdminPage = memo(() => {
  const { push } = useHistory();

  return (
    <IndexLayout>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={8}>
          <Box>
            <Box>
              <h2 style={{ textAlign: "center" }} className="color-principal">
                VAMOS A APERTURAR NUESTRA CAJA
              </h2>
            </Box>

            <br />

            <Box>
              <Grid container spacing={1} justifyContent="space-between">
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA PRINCIPAL</span>
                </Grid>

                <Grid item xs={6}>
                  <Controls.InputComponent value="SOLES" disabled={true} />
                </Grid>
              </Grid>
              <br />
              <Grid container spacing={1} justifyContent="space-between">
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA EXTRAJERA</span>
                </Grid>

                <Grid item xs={6}>
                  <Controls.InputComponent value="DOLARES" disabled={true} />
                </Grid>
              </Grid>
              <br />
              <Grid container spacing={1} justifyContent="space-between">
                <Grid item xs={4}>
                  <span>PRECIO DE VENTA</span>
                </Grid>

                <Grid item xs={6}>
                  <Controls.InputComponent type="decimal" name="PRECIO_VENTA" />
                </Grid>
              </Grid>
              <br />
              <Grid container spacing={1} justifyContent="space-between">
                <Grid item xs={4}>
                  <span>PRECIO DE COMPRA</span>
                </Grid>

                <Grid item xs={6}>
                  <Controls.InputComponent
                    type="decimal"
                    name="PRECIO_COMPRA"
                  />
                </Grid>
              </Grid>
              <br />
              <Grid container spacing={1} justifyContent="space-between">
                <Grid item xs={4}>
                  <span>INGRESA MONTOS DE INICIO DEL TURNO</span>
                </Grid>
                <Grid item xs={6}>
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <Box className="button-light-blue" sx={{ padding: "3px 10px" }}>Ingresa Moneda</Box>
                      <br />
                      <Controls.InputComponent
                        type="decimal"
                        name="PRECIO_COMPRA"
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Box className="button-light-blue" sx={{ padding: "3px 10px" }}>Ingresa Moneda</Box>
                      <br />
                      <Controls.InputComponent
                        type="decimal"
                        name="PRECIO_COMPRA"
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          </Box>

          <br />

          <Box>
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
                      title="CONFIRMAR"
                      className="button-principal"
                      size="small"
                      onClick={() => push('/pos/caja/caja-toma-pedido')}
                    />
                  </Stack>
                </React.Fragment>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </IndexLayout>
  );
});
