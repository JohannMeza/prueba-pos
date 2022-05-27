import React from "react";
import {
  Paper,
  Box,
  Grid,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";

export default function ProcesoPago() {
  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column", justifyContent:"space-between", height: "100%" }}>
        <Box>
          <Stack direction="row">
            <Button sx={{ width: "100%", border: "1px solid #ccc" }}>
              BOLETA
            </Button>
            <Button sx={{ width: "100%", border: "1px solid #ccc" }}>
              BOLETA CON DNI
            </Button>
            <Button sx={{ width: "100%", border: "1px solid #ccc" }}>
              FACTURA
            </Button>
          </Stack>

          <Stack direction="row">
            <Box>
              <Button
                sx={{ width: "100%", border: "1px solid #ccc" }}
                className="button-blue"
              >
                EFECTIVO
              </Button>

              <Stack direction="row" flexWrap="wrap">
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  SOLES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  DÓLARES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  COSTESÍAS
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  OTROS
                </Button>
              </Stack>
            </Box>

            <Box>
              <Button sx={{ width: "100%", border: "1px solid #ccc" }}>
                TARJETAS
              </Button>

              <Stack direction="row" flexWrap="wrap">
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  SOLES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  DÓLARES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  COSTESÍAS
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  OTROS
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <TableContainer>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell align="right">MONTO INGRESADO</TableCell>
                <TableCell align="center">S/. 00000.00</TableCell>
              </TableRow>
              
              <TableRow>
                <TableCell align="right">MONTO RESTANTE</TableCell>
                <TableCell align="center">S/. 00000.00</TableCell>
              </TableRow>
              
              <TableRow>
                <TableCell align="right">VUELTO</TableCell>
                <TableCell align="center">S/. 00000.00</TableCell>
              </TableRow>
              
              <TableRow sx={{ background: "#070942" }}>
                <TableCell align="right" sx={{ color: "#fff" }}>PAGAR</TableCell>
                <TableCell align="center">
                  <Stack direction="row" justifyContent="center" spacing={2} alignItems="center" sx={{ color: "#fff" }}>
                    <span>S/. 00000.00</span>
                    <span>{ICON.KEY_RIGHT}</span>
                  </Stack>
                </TableCell>
              </TableRow>
            </
            TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Grid>
  );
}
