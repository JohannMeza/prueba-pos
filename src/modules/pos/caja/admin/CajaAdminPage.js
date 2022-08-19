import React, { memo, useState, useContext } from "react";
import {
  Box,
  Grid,
  Stack,
  Button,
  DialogContent, 
  DialogActions, 
  Typography, 
} from "@mui/material";
import { useHistory } from "react-router";
import Controls from "../../../../framework/components/Controls";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TecladoNumerico from "../components/TecladoNumerico";
import FooterComponent from "./FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import {  BootstrapDialog } from "../../../../framework/components/form/modal/ModalComponent";
import IconButton from '@mui/material/IconButton';
import ValidarBotonContext from "../context/ValidarBotonContext";
import { useEffect } from "react";
// const { networkInterfaces } = require('os');
// import { networkInterfaces } from 'os';

export const CajaAdminPage = () => {
  const {validate, handleValidate} = useContext(ValidarBotonContext);
  const [openKeyboard, setOpenKeyboard] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({ PRECIO_VENTA: '0', PRECIO_COMPRA: '0', INGRESO_MONEDA1: '0', INGRESO_MONEDA2: '0'}); 
  const [nameInputNumeric, setNameInputNumeric] = useState('');
  const { push } = useHistory();

  const confirmar = () => {
    
  }

  const continuar = () => {
    window.sessionStorage.setItem('validarBoton', JSON.stringify(true));
    push('/pos/caja/caja-pedido');
  };

  useEffect(() => {
    window.sessionStorage.setItem('validarBoton', JSON.stringify(false));
  }, []);

  useEffect(() => {
    // console.log(networkInterfaces);
  }, []);

  return (
    <IndexLayout footerBar={<FooterComponent />} >
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={7}>
          <Box>
            <Box style={{ marginBottom: '40px' }}>
              <h2 style={{ textAlign: "center" }} className="color-principal">
                VAMOS A APERTURAR NUESTRA CAJA
              </h2>
            </Box>
            <Box>
              <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mb={3} >
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA PRINCIPAL</span>
                </Grid>
                {}
                <Grid item xs={6}>
                  <Controls.InputComponent value="SOLES" disabled={true} />
                </Grid>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mb={3} >
                <Grid item xs={4}>
                  <span className="color-principal">MONEDA EXTRAJERA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent value="DOLARES" disabled={true} />
                </Grid>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mb={3} >
                <Grid item xs={4}>
                  <span>PRECIO DE VENTA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent 
                    type="decimal" 
                    name="PRECIO_VENTA" 
                    value= {form.PRECIO_VENTA}
                    onClick={() => {
                      setOpenKeyboard(true);
                      setNameInputNumeric("PRECIO_VENTA");
                    }} 
                  />
                </Grid>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mb={3} >
                <Grid item xs={4}>
                  <span>PRECIO DE COMPRA</span>
                </Grid>
                <Grid item xs={6}>
                  <Controls.InputComponent 
                    type="decimal" 
                    name="PRECIO_COMPRA" 
                    value= {form.PRECIO_COMPRA}
                    onClick={() => {
                      setOpenKeyboard(true);
                      setNameInputNumeric("PRECIO_COMPRA");
                    }}
                  />
                </Grid>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mb={3} >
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
                        name="INGRESO_MONEDA1"
                        value= {form.INGRESO_MONEDA1}
                        onClick={() => {
                          setOpenKeyboard(true);
                          setNameInputNumeric("INGRESO_MONEDA1");
                        }} 
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Box className="button-light-blue" sx={{ padding: "3px 10px" }}>Ingresa Moneda</Box>
                      <br />
                      <Controls.InputComponent
                        type="decimal"
                        name="INGRESO_MONEDA2"
                        value= {form.INGRESO_MONEDA2}
                        onClick={() => {
                          setOpenKeyboard(true);
                          setNameInputNumeric("INGRESO_MONEDA2");
                        }} 
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          </Box>

          <br />

          <Box>
            <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Stack
                    spacing={8}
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
                      onClick={() => setOpenModal(true)}
                    />
                  </Stack>
                </React.Fragment>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
      {openKeyboard &&
      <TecladoNumerico
        openModalTecladoNumerico={openKeyboard}
        setOpenModalTecladoNumerico={setOpenKeyboard}
        type={"decimal"}
        formNumeric={form}
        setFormNumeric={setForm}
        nameInputNumeric={nameInputNumeric}
        setNameInputNumeric={setNameInputNumeric}
      />}
      {openModal &&
      <ConfirmOpening
        handleOpen={openModal}
        handleClose={() => setOpenModal(false)}
        continuar={continuar}
        push={push}
      />
      }
    </IndexLayout>
  );
};

const ConfirmOpening = ({ handleClose, handleOpen, push, continuar }) => {
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box style={{ width: '95%', height: '20px', margin: '10px auto', position: 'relative' }} >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-10px',
              top: '-10px',
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box style={{ textAlign: 'center', margin: 'auto', marginBottom: '20px', width: '434px' }}>
                <Typography style={{ fontSize: '24px' }} color="initial">Apertura de caja satisfactoria</Typography>
              </Box>
            </React.Fragment>
          </Grid>
          <DialogActions>
            <Stack
              p={1}
              spacing={2}
              width="100%"
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                className="button-principal"
                variant="contained"
                // onClick={() => {
                //   handleClose();
                //   push('/pos/caja/caja-pedido');
                // }}
                onClick={continuar}
              >
                CONTINUAR
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  )
};
