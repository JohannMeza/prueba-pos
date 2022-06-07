import React, { useState } from "react";
import {
  Button,
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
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

const dataInitial = [
  { METODO_PAGO: "EFECTIVO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "TARJETA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "CUPÓN DE CONSUMO", MONTO: "S/. 100.00" },
  { METODO_PAGO: "PUNTOS VIDA", MONTO: "S/. 100.00" },
  { METODO_PAGO: "GIFT CARD PSA", MONTO: "S/. 100.00" },
];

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
          BOLETA ELECTRÓNICA <br /> EB002-00000012345
        </h2>

        <br />

        <Grid container spacing={2} direction="column" alignItems="center">
          <TableContainer sx={{ width: 400 }}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>SERIE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>EB002</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>NUMERACION</TableCell>
                  <TableCell sx={{ padding: "5px" }}>00000012345</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>PUNTO DE CAJA</TableCell>
                  <TableCell sx={{ padding: "5px" }}>123456</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CAJERO (A)</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    EMILIA VALENZUELA PEREZ
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CLIENTE</TableCell>
                  <TableCell sx={{ padding: "5px" }}>
                    MARTIN L. FLORES ARÉVALO
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>DNI</TableCell>
                  <TableCell sx={{ padding: "5px" }}>76890596</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>CONCEPTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>CONSUMO</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>MONTO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>S/ 134.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>MÉTODO DE PAGO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>---</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>ESTADO</TableCell>
                  <TableCell sx={{ padding: "5px" }}>POR COBRAR</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ padding: "5px" }}>FECHA Y HORA</TableCell>
                  <TableCell sx={{ padding: "5px" }}>22/12/2021</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <br />

          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={1}
            sx={{ padding: "5px 0" }}
          >
            <Button variant="outlined" onClick={() => setOpenModal(true)}>
              <Stack direction="column" spacing={0}>
                <span>{ICON.PERSON}</span>
                <span>IMPRIMIR</span>
              </Stack>
            </Button>

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.PRINT}</span>
                <span>ELIMINAR</span>
              </Stack>
            </Button>

            <Button variant="outlined">
              <Stack direction="column" spacing={0}>
                <span>{ICON.DELETE}</span>
                <span>EDITAR</span>
              </Stack>
            </Button>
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
  const [data, setData] = useState(dataInitial);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="column">
        <h3 style={{ textAlign: "center" }} className="css-font-blue">
          EDICIÓN DE DOCUMENTOS
        </h3>
        <Grid item xs={12}>
          <Grid container spacing={2} direction="row">
            <Grid item xs={3}>
              <Typography
                variant="subtitle1"
                gutterBottom
                component="div"
                sx={{ flexShrink: 0 }}
              >
                Método de Pago:
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Controls.SelectComponent
                list={[{ value: 1, label: "Efectivo" }]}
              />
            </Grid>
          </Grid>

          <br />

          <Grid container spacing={2} direction="row" alignItems="center">
            <Grid item xs={3}>
              <Typography variant="subtitle1" gutterBottom component="div">
                Estado:
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Controls.SelectComponent
                list={[{ value: 1, label: "Por cobrar" }]}
              />
            </Grid>

            <Grid item xs={3}>
              <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD}/>
            </Grid>
          </Grid>
        </Grid>

        <TableContainer
          sx={{ height: 400, overflow: "auto", padding: "0 10px" }}
          className="scrollbar-box"
        >
          <Table sx={{ position: "relative" }}>
            <TableHead
              sx={{ background: "#00497E", position: "sticky", top: "0" }}
            >
              <TableRow>
                <TableCell align="center" className="css-font-white">
                  MÉTODO DE PAGO
                </TableCell>
                <TableCell align="center" className="css-font-white">
                  MONTO
                </TableCell>
                <TableCell
                  align="center"
                  className="css-font-white"
                ></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data.map((el, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Controls.InputComponent value={el.METODO_PAGO} />
                    </TableCell>
                    <TableCell>
                      <Controls.InputComponent value={el.MONTO} />
                    </TableCell>
                    <TableCell>
                      <Controls.ButtonIconComponent icon={ICON.DELETE} />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TableContainer
          sx={{ paddingLeft: "10px" }}
        >
          <Table>
            <TableBody>
              <TableRow className="css-bg-stock">
                <TableCell>INGRESADO</TableCell>
                <TableCell colSpan={2}>S/. 1000.00</TableCell>
              </TableRow>
              <TableRow className="css-bg-celeste">
                <TableCell>RESTANTE</TableCell>
                <TableCell colSpan={2}>S/. 00.00</TableCell>
              </TableRow>
              <TableRow sx={{ background: "#01208B" }}>
                <TableCell className="css-font-white">TOTAL DE CONSUMO</TableCell>
                <TableCell colSpan={2} className="css-font-white">S/. 1000.00</TableCell>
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
              title="CANCELAR"
              className={"button-secondary"}
              onClick={() => setOpenModal(false)}
            />
            <Controls.ButtonComponent
              title="CONFIRMAR"
              className={"button-principal"}
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
