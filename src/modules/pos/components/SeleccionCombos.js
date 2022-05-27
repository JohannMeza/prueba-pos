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


const dataInitialObservacion = [
  {
    cant: "000",
    productos: "Nombre del producto nombre del producto",
    subtotal: 125.25,
    total: 180,
  },
  {
    cant: "000",
    productos: "Nombre del producto nombre del producto",
    subtotal: 125.25,
    total: 180,
  },
];

export default function SeleccionCombos({ setBack }) {
  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper sx={{ display: "flex", flexDirection: "column" }}>
        <React.Fragment>
          <Stack
            direction="row"
            alignItems="stretch"
            justifyContent="space-between"
          >
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "20%",
              }}
            >
              000
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} USER NAME USER
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "70%",
              }}
            >
              N° 1025551154
            </Box>
            <Box
              sx={{
                border: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              DD/MM/AA
            </Box>
          </Stack>

          <Stack direction="row" className={"header-table"}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              {ICON.PERSON} SALÓN
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} 01 Hr 30 min
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {ICON.PERSON} N° 1025551154
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "auto",
              }}
            >
              <Controls.ButtonComponent title="Editar" icon={ICON.EDIT} />
            </Box>
          </Stack>

          <Controls.ButtonComponent
            icon={ICON.ADD}
            title="AÑADIR OBSERVACIÓN"
            className="button-blue"
          />

          <TableContainer sx={{ height: 450 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Cant.</TableCell>
                  <TableCell>Productos</TableCell>
                  <TableCell>Subtotal</TableCell>
                  <TableCell>Total</TableCell>
                  {/* <TableCell>
                      <Stack direction="column" justifyContent="center">
                        {ICON.KEY_UP}
                        {ICON.KEY_DOWN}
                      </Stack>
                    </TableCell> */}
                </TableRow>
              </TableHead>
              <TableBody>
                {dataInitialObservacion.length > 0 ? (
                  dataInitialObservacion.map((el, index) => (
                    <React.Fragment key={index}>
                      <TableRow>
                        <TableCell colSpan={2} style={{ color: "#00930F" }}>Prod. Indispensable</TableCell>
                        <TableCell colSpan={2}>Nombre del Grupo de Combo</TableCell>
                      </TableRow>
                      <TableRow key={index}>
                        <TableCell sx={{ padding: "5px 16px" }}>
                          <span
                            style={{
                              background: "#EBECFF",
                              padding: "8px 10px",
                              borderRadius: "5px",
                            }}
                          >
                            {el.cant}
                          </span>
                        </TableCell>
                        <TableCell sx={{ padding: "5px 16px" }}>
                          {el.productos}
                        </TableCell>
                        <TableCell sx={{ padding: "5px 16px" }}>
                          S/.{el.subtotal}
                        </TableCell>
                        <TableCell sx={{ padding: "5px 16px" }}>
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <span>S/.{el.total}</span>
                            {true ? (
                              <Controls.ButtonIconComponent icon={ICON.CHECK} />
                            ) : (
                              <Controls.ButtonIconComponent
                                icon={ICON.DELETE}
                                title="Eliminar"
                              />
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      align="center"
                      colSpan={4}
                      sx={{ padding: "5px 16px" }}
                    >
                      Selecciona los productos que deseen tus clientes
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack
            direction="column"
            alignItems="stretch"
            justifyContent="center"
          >
            <h3 style={{ padding: "5px", margin: "0px", textAlign: "end" }}>Unidades Ingresadas (02) de 15</h3>
            <h3 style={{ padding: "5px", background: "#EBECFF", margin: "0px", textAlign: "end" }}>TOTAL: S/. 000.00</h3>
            <h3 style={{ padding: "5px", margin: "0px", textAlign: "end" }}>TOTAL ORDEN: S/. 000.00</h3>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button
              className="button-principal"
              variant="outlined"
              onClick={() => setBack(false)}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                {ICON.KEY_LEFT} VOLVER
              </Stack>
            </Button>
              

            <Controls.ButtonComponent
              title="CONFIRMAR COMBO"
            />
          </Stack>
        </React.Fragment>
      </Paper>
    </Grid>
  );
}
