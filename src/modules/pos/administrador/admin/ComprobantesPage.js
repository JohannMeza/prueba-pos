import React, { memo, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Stack,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Typography,
  Table,
  Paper
} from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";

const dataInitial = [
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "ELIMINADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "CANCELADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "POR COBRAR",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "CANCELADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "POR COBRAR",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "CANCELADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "POR COBRAR",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "POR COBRAR",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "CANCELADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "ELIMINADO",
  },
  {
    T_DOCUMENTO: "FACTURA",
    N_DOCUMENTO: "0123-0001234567",
    FECHA: "22/02/2021",
    CLIENTE: "J.MARQUEZ VILLARRE.",
    CAJA: "PC:123456",
    MONTO: "S/ 000.00",
    ESTADO: "CANCELADO",
  },
];

export default function ComprobantesPage() {
  const [data, setData] = useState(dataInitial);

  return (
    <IndexLayout>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={12}>
          <Grid container spacing={3}>
            <Grid item xs={9}>
              <Box sx={{ padding: "0 20px " }}>
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        SELECCIONA:
                      </Typography>
                      <Controls.SelectComponent
                        list={[
                          { value: 1, label: "FACTURA" },
                          { value: 2, label: "BOLETA" },
                          { value: 3, label: "NOTA DE CAMBIO" },
                        ]}
                      />
                    </Stack>
                  </Grid>

                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Controls.SelectComponent
                        list={[
                          { value: 1, label: "FILTRAR POR" },
                          { value: 2, label: "BOLETA" },
                          { value: 3, label: "NOTA DE CAMBIO" },
                        ]}
                      />
                    </Stack>
                  </Grid>
                </Grid>

                <br />

                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        DESDE:
                      </Typography>
                      <Controls.InputComponent type="date" />
                    </Stack>
                  </Grid>

                  <br />

                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        A:
                      </Typography>
                      <Controls.InputComponent type="date" />
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Grid>

            <Grid item xs={3}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Controls.ButtonComponent
                  title="filtrar"
                  className={"button-secondary"}
                />

                <Controls.ButtonComponent
                  title="limpiar"
                  className={"button-principal"}
                />
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={3} padding={2}>
            <Grid item xs={6}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Controls.InputSearchComponent icon={ICON.SEARCH} />
                <Controls.SelectComponent
                  value={1}
                  list={[
                    { value: 1, label: "ORDENAR POR" },
                    { value: 2, label: "BOLETA" },
                    { value: 3, label: "NOTA DE CAMBIO" },
                  ]}
                />
              </Stack>
            </Grid>
          </Grid>

          <TableContainer component={Paper} sx={{ height: 400, overflow: "auto", padding: "0 10px" }} className="scrollbar-box">
            <Table sx={{ position: "relative" }}>
              <TableHead sx={{ background: "#00497E", position: "sticky", top: "0" }}>
                <TableRow>
                  <TableCell align="center" className="css-font-white">T.DOCUMENTO</TableCell>
                  <TableCell align="center" className="css-font-white">N° DOCUMENTO</TableCell>
                  <TableCell align="center" className="css-font-white">FECHA</TableCell>
                  <TableCell align="center" className="css-font-white">CLIENTE</TableCell>
                  <TableCell align="center" className="css-font-white">CAJA</TableCell>
                  <TableCell align="center" className="css-font-white">MONTO</TableCell>
                  <TableCell align="center" className="css-font-white">ESTADO</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data &&
                  data.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell>{el.T_DOCUMENTO}</TableCell>
                      <TableCell>{el.N_DOCUMENTO}</TableCell>
                      <TableCell>{el.FECHA}</TableCell>
                      <TableCell>{el.CLIENTE}</TableCell>
                      <TableCell>{el.CAJA}</TableCell>
                      <TableCell>{el.MONTO}</TableCell>
                      <TableCell>{el.ESTADO}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ padding: "10px" }}>
            <Typography align="right" variant="h6" display="block" gutterBottom>
              N° ITEMS 000
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </IndexLayout>
  );
}
