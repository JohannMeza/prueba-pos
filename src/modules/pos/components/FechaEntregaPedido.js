import React, { useState } from "react";
import { Box, Grid, Stack, Button } from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { ICON } from "../../../framework/components/form/icons/Icons";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import TecladoNumerico from "./TecladoNumerico";

export default function FechaEntregaPedido() {
  const [openModalSave, setOpenModalSave] = useState();

  const [form, setForm] = useState({ TEXTO_BUSQUEDA: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO

  // TECLADO NUMERICO
  const [openModalTecladoNumerico, setOpenModalTecladoNumerico] = useState(null); // Apertura del modal
  const [typeTecladoNumerico, setTypeTecladoNumerico] = useState("number") // typo de teclado numerico o decimal
  const [formNumeric, setFormNumeric] = useState({ NUMERO1: "0.00", NUMERO2: "0.00", NUMERO3: "0" }); // datos
  const [nameInputNumeric, setNameInputNumeric] = useState(null) // name del input

  const handleClick = (value, typeTeclado) => {
    setNameInputNumeric(value)
    setOpenModalTecladoNumerico(true)
    setTypeTecladoNumerico(typeTeclado)
  }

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
          <Stack direction="row" spacing={2}>
            <span>{ICON.PERSON}</span>
            <span>Ingresar Cliente</span>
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
              <h3>Numero decimal</h3>
              <Controls.InputComponent 
                type="decimal" 
                value={formNumeric.NUMERO1}
                name="NUMERO1"
                onClick={() => handleClick("NUMERO1", "decimal")}
                />
              <h3>Numero decimal</h3>
              <Controls.InputComponent 
                type="decimal"
                value={formNumeric.NUMERO2}
                name="NUMERO2"
                onClick={() => handleClick("NUMERO2", "decimal")}
              />
              <h3>Numero numerico</h3>
              <Controls.InputComponent 
                type="number"
                value={formNumeric.NUMERO3}
                name="NUMERO3"
                onClick={() => handleClick("NUMERO3", "number")}
              />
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
              <Button
                variant="outlined"
                sx={{ background: "#D60A0A", color: "#fff" }}
              >
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CLOSE}</span>
                  <span>Descartar</span>
                </Stack>
              </Button>

              <Button
                variant="outlined"
                sx={{ background: "#070942", color: "#fff" }}
                // onClick={() => setOpenModalSave(true)}
                onClick={() => setOpenModalTecladoNumerico(true)}
              >
                <Stack direction="column" spacing={0}>
                  <span>{ICON.CHECK}</span>
                  <span>
                    Guardar
                  </span>
                </Stack>
              </Button>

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

      {nameInputNumeric && openModalTecladoNumerico && (
        <TecladoNumerico
          openModalTecladoNumerico={openModalTecladoNumerico}
          setOpenModalTecladoNumerico={setOpenModalTecladoNumerico}
          type={typeTecladoNumerico}
          setFormNumeric={setFormNumeric}
          formNumeric={formNumeric}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}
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
