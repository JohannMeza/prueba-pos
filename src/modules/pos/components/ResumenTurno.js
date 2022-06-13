import React, { useState } from "react";
import {
  Button,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { Box } from "@mui/system";
import { ICON } from "../../../framework/components/form/icons/Icons";

export default function ResumenTurno({ groupComponent, setGroupComponent }) {
  const [openModal, setOpenModal] = useState(null);

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          height: "100%",
        }}
      >
        <h2 className="css-font-blue" style={{ textAlign: "center" }}>
          RESUMEN TURNO
        </h2>

        <TableContainer sx={{ padding: "0 15px" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                <TableCell className="css-bg-celeste">SOLES</TableCell>
                <TableCell className="css-bg-celeste">DÓLARES</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }} 
                  className={groupComponent === 1 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(1)}
                  >
                    Efectivo Apertura
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 2 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(2)}
                  >
                    EFECTIVO VENTAS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 3 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(3)}
                  >
                    TARJETA VENTAS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 4 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(4)}
                  >
                    DEPÓSITOS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 5 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(5)}
                  >
                    PUNTOS VIDA
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 6 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(6)}
                  >
                    OTROS
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ padding: "5px" }}>
                  <Paper 
                  sx={{ textAlign: "center", padding: "8px" }}
                  className={groupComponent === 7 ? "button-blue" : ""}
                  onClick={() => setGroupComponent(7)}
                  >
                    MONTO FINAL EN CAJA
                  </Paper>
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
                <TableCell sx={{ padding: "8px" }}>
                  <Controls.InputComponent />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        
        <br />

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="VOLVER"
              className={"button-secondary"}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => setOpenModal(true)}
            />
          </Stack>
        </Grid>

        {openModal && (
          <ModalEmisionCredito
            openModal={openModal}
            setOpenModal={setOpenModal}
          />
        )}
      </Paper>
    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="column">
        <Grid item xs={12}>
          <Box sx={{ width: "380px" }}>
            <h3 style={{ textAlign: "center" }} className="css-font-blue">
              Cierre de Turno exitoso
            </h3>

            <br />

            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Controls.ButtonComponent
                title="CONFIRMAR"
                className={"button-principal"}
                onClick={() => setOpenModal(false)}
              />
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
