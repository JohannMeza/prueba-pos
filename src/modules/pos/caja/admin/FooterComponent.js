import React, { useContext, useState, useRef, memo, useEffect } from 'react';
import { Stack, Box, Typography, Grid } from '@mui/material'
import { MessageUtil } from '../../../../util/MessageUtil';
import { useHistory  } from 'react-router-dom';
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { useFormTeclado } from '../../../../hooks/useFormTeclado';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import TecladoAlfanumerico from '../../components/TecladoAlfanumerico';
import ValidarBotonContext from "../context/ValidarBotonContext";

function FooterComponent () {
  // const {validate} = useContext(ValidarBotonContext);
  const { push } = useHistory();
  const { setLoader } = useContext(Context);
  const [ openModal, setOpenModal ] = useState();

  const estacion = window.localStorage.getItem('Estacion') ? JSON.parse(window.localStorage.getItem('Estacion')) : {FLG_ESTADO_TURNO: false}
  const {FLG_ESTADO_TURNO, ID_ESTACION, ID_TIENDA, ID_TURNO} = estacion;
  
  const nuevoPedidoPage = () => {
    if (FLG_ESTADO_TURNO) {
      setLoader(true)
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 350,
        params: {
          ID_PEDIDO: null,
          ID_CANAL_VENTA: 2,
          ID_ESTACION: ID_ESTACION,
          ID_TIENDA: ID_TIENDA,
          ID_TURNO: ID_TURNO,
        },
        fnOk: (resp) => {
          setLoader(false);
          MessageUtil("success", "En hora buena!!", resp.message);
          push(`/pos/caja/caja-nuevo-pedido/${resp.dataObject.ID_PEDIDO}`);
        }
      });  
    } else {
      MessageUtil('warning', 'Debes aperturar la caja', '');
    }
  }

  const cierreCajaPage = () => {
    if (FLG_ESTADO_TURNO)  push(`/pos/caja/caja-cierre-caja`);
    else return MessageUtil('warning', 'Debes aperturar la caja', '');
  };
  
  return (
    <Stack
      spacing={1}
      justifyContent="flex-start"
      alignItems="center"
      direction="row"
    >
      <Box sx={{ width: "85%" }}>
        <Stack
          spacing={1}
          justifyContent="flex-start"
          alignItems="center"
          direction="row"
          sx={{ p: 1, overflowX: "auto" }}
          
        >
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={cierreCajaPage}
          >
            <Typography sx={{ marginTop: "5px" }}> CIERRE DE CAJA </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() => setOpenModal(true)}
          >
            <Typography sx={{ marginTop: "5px" }}> UNIR CUENTA </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> TRANSFERIR P. </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> SEPARACION </Typography>
          </Box>
          <Box
            sx={{
              minWidth: "155px",
              minHeight: "35px",
              border: 1,
              borderColor: "white",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
          >
            <Typography sx={{ marginTop: "5px" }}> DOCUMENTOS </Typography>
          </Box>
        </Stack>
      </Box>
      <Box sx={{ width: "15%" }}>
        <Stack
          spacing={1}
          justifyContent="flex-start"
          alignItems="center"
          direction="row"
          sx={{ p: 1 }}
        >
          <Box
            sx={{
              width: "155px",
              height: "35px",
              border: 1,
              backgroundColor: "white",
              color: "#00011F",
              textAlign: "center",
              alignItems: "center",
            }}
            onClick={nuevoPedidoPage}
          >
            <Typography sx={{ marginTop: "5px" }}> NUEVO PEDIDO </Typography>
          </Box>
        </Stack>
      </Box>
      {openModal && 
        <AccesoAdminModal openModal={openModal} setOpenModal={setOpenModal} />
      }
    </Stack>
  );
}

const AccesoAdminModal = ({ openModal, setOpenModal }) => {
  const { push } = useHistory();
  const {data, handleInputFormChange, resetForm} = useFormValidation({ USER_ACCESS: "", PASS_ACCESS: "" }); // STATE DE INPUTS AL ESCRIBIR
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data, true, {
    name: "[data-products]",
    table: useRef(null),
  });

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xl"
    >
      <Box>
        <Typography 
        variant="h6" 
        component="div"
        sx={{ textAlign: "center" }}
        >Requerimos Validar tu Identidad</Typography>
        <br />
        <Grid container direction="row" spacing={3} justifyContent="center">
          <Grid item xs={8}>
            <Controls.InputComponent 
              label="Usuario"
              name="USER_ACCESS"
              value={dataForm.USER_ACCESS}
              onClick={() => handleInputTeclado("USER_ACCESS")}
              />
          </Grid>
          <Grid item xs={8}>
            <Controls.InputComponent 
              label="Contraseña"
              name="PASS_ACCESS"
              type="password"
              value={dataForm.PASS_ACCESS}
              onClick={() => handleInputTeclado("PASS_ACCESS")}
            />
          </Grid>
          <Grid item xs={8}>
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
                onClick={() =>  push(`/pos/delivery/delivery-admin`)}
                className={"button-principal"}
              />
            </Stack>
          </Grid>
        </Grid>
        <br />
      </Box>
      
      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
        />
      )}
    </Controls.ModalComponent>
  )
}

export default memo(FooterComponent); 