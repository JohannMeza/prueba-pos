import React, { useRef, useState } from "react";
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
import TecladoAlfanumerico from "./TecladoAlfanumerico";

const tipeCancelacionProductos = [
  { type: "CUENTAS CORRIENTES" },
  { type: "CUENTAS POR COBRAR" },
  { type: "SODEXO" },
  { type: "CUPON DE DESCUENTO PSA" },
  { type: "GIFCARD PSA" },
  { type: "RAPPI" },
  { type: "PAGO LINK" },
]

const tipeCortesias = [
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
  { type: "MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA MOTIVO DE CORTESÍA" },
]

export default function ProcesoPago() {
  const [openModal, setOpenModal] = useState(null);
  const [openModalCortesias, setOpenModalCortesias] = useState(null);
  const [openModalDatosCliente, setOpenModalDatosClientes] = useState(true);

  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Stack direction="column" spacing={1}>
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
          <Controls.InputComponent 
            label="Añadir Datos de Cliente"
          />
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
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => setOpenModalCortesias(true)}>
                  COSTESÍAS
                </Button>
                <Button
                  sx={{ width: "50%", outline: "1px solid #ccc" }}
                  onClick={() => setOpenModal(true)}
                >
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
        </Stack>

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
                <TableCell align="right" sx={{ color: "#fff" }}>
                  PAGAR
                </TableCell>
                <TableCell align="center">
                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={2}
                    alignItems="center"
                    sx={{ color: "#fff" }}
                  >
                    <span>S/. 00000.00</span>
                    <span>{ICON.KEY_RIGHT}</span>
                  </Stack>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {openModal && (
        <ModalCancelarProductos
          openModal={openModal}
          setOpenModal={setOpenModal}
        />
      )}

      {openModalCortesias && (
        <ModalCortesias
          openModal={openModalCortesias}
          setOpenModal={setOpenModalCortesias}
        />
      )}

      {openModalDatosCliente && (
        <ModalDatosCliente
          openModal={openModalDatosCliente}
          setOpenModal={setOpenModalDatosClientes}
        />
      )}
    </Grid>
  );
}

const ModalCancelarProductos = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  const [nameElementsScroll] = useState("[data-cancelar]") // elementos en el que se desplazara 
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA EL TIPO DE CANCELACIÓN DE PRODUCTOS</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }} ref={tableOverflow} className="scrollbar-box">
            <Table>
              <TableBody>
                {tipeCancelacionProductos &&
                  tipeCancelacionProductos.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell data-cancelar sx={{ padding: "10px", position: "relative" }}><span>{el.type}</span></TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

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
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableOverflow}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalCortesias = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  
  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  const [nameElementsScroll] = useState("[data-cancelar]") // elementos en el que se desplazara 
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA MOTIVO DE CORTESÍA</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} ref={tableOverflow} className="scrollbar-box">
            <Table>
              <TableBody>
                {tipeCortesias &&
                  tipeCortesias.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell data-cancelar sx={{ padding: "10px", position: "relative" }}><span>{el.type}</span></TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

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
              onClick={() => setOpenModalSuccess(true)}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableOverflow}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalDatosCliente = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  
  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA NOMBRE O DNI DE CLIENTE</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} className="scrollbar-box">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "10px", position: "relative" }}>
                    <Stack direction="row" justifyContent="space-between">
                      <span>USUARIO NO ENCONTRADO</span>
                      <Controls.ButtonComponent 
                        title="AÑADIR CLIENTE"
                        icon={ICON.ACCOUNT}
                        className="button-secondary"
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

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
              onClick={() => setOpenModalSuccess(true)}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalSuccess = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>Operación realizada con éxito</h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CONTINUAR"
              className={"button-principal"}
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
