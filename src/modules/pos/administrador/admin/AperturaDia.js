import React, { memo, useState } from "react";
import { Box, Grid, Stack } from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import TecladoNumerico from "../../components/TecladoNumerico";

export default function AperturaDia() {
  // TECLADO NUMERICO
  const [openModal, setOpenModal] = useState(null); // modal
  const [typeTecladoNumerico, setTypeTecladoNumerico] = useState("number"); // typo de teclado numerico o decimal
  const [form, setForm] = useState({
    PRECIO_VENTA: "0.00",
    PRECIO_COMPRA: "0.00",
  }); // datos
  const [nameInputNumeric, setNameInputNumeric] = useState(null); // name del input

  const handleOpenModal = (value, type) => {
    setNameInputNumeric(value); // name del input
    setOpenModal(true); // modal true o false
    setTypeTecladoNumerico(type); // tipo de teclado default es number
  };

  // MODAL
  const [openModalConfirm, setOpenModalConfirm] = useState(null);

  return (
    <Grid container spacing={1} justifyContent="center">
      <Grid item xs={8}>
        <Box>
          <Box>
            <h2 style={{ textAlign: "center" }} className="color-principal">
              INICIEMOS EL DÍA
            </h2>
          </Box>

          <br />

          <Box>
            <Grid container spacing={1} justifyContent="space-between">
              <Grid item xs={4}>
                <span className="color-principal">MONEDA PRINCIPAL</span>
              </Grid>

              <Grid item xs={4}>
                <Controls.InputComponent value="SOLES" disabled={true} />
              </Grid>
            </Grid>
            <br />
            <Grid container spacing={1} justifyContent="space-between">
              <Grid item xs={4}>
                <span className="color-principal">MONEDA EXTRAJERA</span>
              </Grid>

              <Grid item xs={4}>
                <Controls.InputComponent value="DOLARES" disabled={true} />
              </Grid>
            </Grid>
            <br />
          </Box>
        </Box>

        <br />

        <Box>
          <Box>
            <h2 style={{ textAlign: "center" }} className="color-principal">
              TIPO DE CAMBIO
            </h2>
          </Box>

          <br />

          <Box>
            <Grid container spacing={1} justifyContent="space-between">
              <Grid item xs={4}>
                <span>PRECIO DE VENTA</span>
              </Grid>

              <Grid item xs={4}>
                <Controls.InputComponent
                  value={form.PRECIO_VENTA}
                  type="decimal"
                  name="PRECIO_VENTA"
                  onClick={() => handleOpenModal("PRECIO_VENTA", "decimal")}
                />
              </Grid>
            </Grid>

            <br />

            <Grid container spacing={1} justifyContent="space-between">
              <Grid item xs={4}>
                <span>PRECIO DE COMPRA</span>
              </Grid>

              <Grid item xs={4}>
                <Controls.InputComponent
                  value={form.PRECIO_COMPRA}
                  type="decimal"
                  name="PRECIO_COMPRA"
                  onClick={() => handleOpenModal("PRECIO_COMPRA", "decimal")}
                />
              </Grid>
            </Grid>
            <br />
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
                    onClick={() => setOpenModalConfirm(true)}
                    size="small"
                  />
                </Stack>
              </React.Fragment>
            </Grid>
          </Grid>
        </Box>
      </Grid>

      {nameInputNumeric && openModal && (
        <TecladoNumerico
          openModalTecladoNumerico={openModal}
          setOpenModalTecladoNumerico={setOpenModal}
          type={typeTecladoNumerico}
          formNumeric={form}
          setFormNumeric={setForm}
          nameInputNumeric={nameInputNumeric}
          setNameInputNumeric={setNameInputNumeric}
        />
      )}

      {openModalConfirm && (
        <ModalConfirm
          openModal={openModalConfirm}
          setOpenModal={setOpenModalConfirm}
        />
      )}
    </Grid>
  );
}

const ModalConfirm = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>Inicio del dïa exitoso</h3>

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
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};