import React, { useState, useRef } from "react";
import { Box, Grid, Stack, Button, Paper, Table, TableCell, TableRow, TableContainer, TableBody } from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";
import TecladoAlfanumerico from "./TecladoAlfanumerico";

const dataDescuento = [
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
  { nombre: "Nombre del descuento, Nombre del descuento", ref: "Ingrese de referencias de este campo", distrito: "DISTRITO" },
];

export default function FechaEntregaPedido({ onClick, isSave }) {
  const [openModalSave, setOpenModalSave] = useState();
  const [form, setForm] = useState({ TEXTO_BUSQUEDA: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO

  const [openModalDireccion, setOpenModalDireccion] = useState(null)

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <Grid item xs={6}>
      <Stack
        direction="column"
        justifyContent="space-between"
        sx={{ height: "100%" }}
      >
        <Box>
          <Box>
            <Controls.InputSearchComponent
              label="Ingresa Texto de Búsqueda"
              name="TEXTO_BUSQUEDA"
              icon={ICON.SEARCH}
              value={form.TEXTO_BUSQUEDA}
              onClick={() => setNameInputFocus("TEXTO_BUSQUEDA")}
            />
          </Box>
          <br />
          <Stack direction="column" spacing={2}>
            <Paper>
              <Stack direction="row" spacing={2}>
                <span>{ICON.PERSON}</span>
                <span>María Teresa Suárez Silva</span>
              </Stack>
            </Paper>
            <Paper>
              <Stack direction="row" spacing={2}>
                <span>{ICON.PERSON}</span>
                <span>Calle Juan Pablo II 123- Santiago de Surco</span>
              </Stack>
            </Paper>
            <Paper onClick={() => setOpenModalDireccion(true)}>
              <Stack direction="row" spacing={2}>
                <span>{ICON.PERSON}</span>
                <span>INGRESE TERCERA PERSONA QUE RECIBIRÁ</span>
              </Stack>
            </Paper>
          </Stack>
          <Stack direction="row" justifyContent="space-between" spacing={2}>
            <Box sx={{ width: "100%" }}>
              <h3>Fecha de Entrega</h3>
              <Controls.InputComponent type="date" />
            </Box>
            <Box sx={{ width: "100%" }}>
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
            <Box sx={{ padding: "15px 5px", background: "#EBECFF" }}>
              Estas observaciones no deben alterar la receta
            </Box>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              {isSave ? (
                <Button
                  variant="outlined"
                  sx={{ background: "#070942", color: "#fff" }}
                  className="button-principal"
                >
                  <Stack direction="column" spacing={0}>
                    <span>{ICON.CHECK}</span>
                    <span>EDITAR</span>
                  </Stack>
                </Button>
              ) : (
                <>
                  <Button
                    variant="outlined"
                    className="button-danger"
                  >
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.CLOSE}</span>
                      <span>Descartar</span>
                    </Stack>
                  </Button>

                  <Button
                    variant="outlined"
                    className="button-principal"
                    onClick={handleClick}
                  >
                    <Stack direction="column" spacing={0}>
                      <span>{ICON.CHECK}</span>
                      <span>Guardar</span>
                    </Stack>
                  </Button>
                </>
              )}

              {openModalSave && (
                <ModalSavePedido
                  openModalSave={openModalSave}
                  setOpenModalSave={setOpenModalSave}
                />
              )}
            </Stack>
          </Box>
        </Box>
      </Stack>

      {nameInputFocus && (
        <TecladoAlfanumerico
          float={true}
          setNameInputFocus={setNameInputFocus}
          nameInputFocus={nameInputFocus}
          form={form}
          setForm={setForm}
        />
      )}

      {openModalDireccion && 
      <DireccionCliente 
      openModal={openModalDireccion}
      setOpenModal={setOpenModalDireccion}
      />}
    </Grid>
  );
}

const ModalSavePedido = ({ openModalSave, setOpenModalSave }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModalSave}
      handleClose={() => setOpenModalSave(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>
          La información se ha guardado con éxitos, ya puedes ENVIAR tu PEDIDO
          DIFERIDO
        </h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="CONTINUAR"
              className={"button-secondary"}
              onClick={() => setOpenModalSave(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const DireccionCliente = ({ openModal, setOpenModal }) => {
  const ToolTipText =
  "Aquí mostraremos una breve descripción que complemente la idea del descuento, deberá ser muy breve";

  const [form, setForm] = useState({ SEARCH_DESCTO: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const tableOverflow = useRef(null); // SCROLL CON LAS FECHAS DE ARRIBA Y ABAJO - se necesita para calcular el alto de la caja del scroll
  const [nameElementsScroll] = useState("[data-descuentos]"); // elementos en el que se desplazara
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>DIRECCIONES DEL CLIENTE</h2>
          <Controls.InputSearchComponent
            label="Ingrese el texto aquí"
            name="SEARCH_DESCTO"
            value={form.SEARCH_DESCTO}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_DESCTO")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 200 }}
            ref={tableOverflow}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {dataDescuento &&
                  dataDescuento.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px 0", position: "relative" }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={3}
                          data-descuentos={`elemento_desplazable_${index}`}
                          sx={{
                            padding: "5px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                            background: "#FFF",
                          }}
                        >
                          <Box>
                            <Box>{el.nombre}</Box>
                            <Box>{el.ref}</Box>
                          </Box>

                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={3}
                          >
                            <Box>{el.distrito}</Box>
                          </Stack>
                        </Stack>
                        {/* <input type="text" style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", zIndex: "1" }} data-id={`descuento_${index}`} /> */}
                      </TableCell>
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
}
