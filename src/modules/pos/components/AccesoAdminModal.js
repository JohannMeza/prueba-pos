import React, { useContext } from 'react';
import useAdminContext from '../../../hooks/useAdminContext';
import { Context } from "../../../framework/layout/ContainerLayout";
import { useFormValidation } from '../../../hooks/useFormValidation';
import { useFormTeclado } from '../../../hooks/useFormTeclado';
import { LoadUtil } from '../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import { MessageUtil } from '../../../util/MessageUtil';
import Controls from '../../../framework/components/Controls';
import { Stack, Box, Typography, Grid } from '@mui/material'
import TecladoAlfanumerico from './TecladoAlfanumerico';

export const AccesoAdminModal = ({ openModal, setOpenModal, callback, options }) => {
  const { openOptionsAdmin } = useAdminContext();
  const { setLoader } = useContext(Context);
  const { data } = useFormValidation({
    USERNAME: "",
    PASSWORD: "",
  }); // STATE DE INPUTS AL ESCRIBIR
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data);

  const loginAdmin = async (e) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 383,
      params: { ...dataForm },
      fnOk: (resp) => {
        setLoader(false);
        if (resp.error) {
          MessageUtil("warning", "Advertencia", resp.error);
        } else {
          // let dataAuth = JSON.parse(sessionStorage.getItem("AUTH_USER"));
          // dataAuth[0].userId = resp.dataObject.ID_USUARIO
          // sessionStorage.setItem("AUTH_USER", JSON.stringify(dataAuth))
          
          if (callback) {
            let { option, redirect } = options;
            callback(option, redirect, true)
          } else {
            openOptionsAdmin({}); 
          }
          
          MessageUtil("success", "¡En Hora Buena!", resp.message);
          setOpenModal(false);
        }
      },
    });
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xl"
    >
      <Box>
        <Typography variant="h6" component="div" sx={{ textAlign: "center" }}>
          Requerimos Validar tu Identidad
        </Typography>
        <br />
        <Grid container direction="row" spacing={3} justifyContent="center">
          <Grid item xs={8}>
            <Controls.InputComponent
              label="Usuario"
              name="USERNAME"
              value={dataForm.USERNAME}
              onClick={() => handleInputTeclado("USERNAME")}
            />
          </Grid>
          <Grid item xs={8}>
            <Controls.InputComponent
              label="Contraseña"
              name="PASSWORD"
              type="PASSWORD"
              value={dataForm.PASSWORD}
              onClick={() => handleInputTeclado("PASSWORD")}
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
                onClick={(e) => loginAdmin(e)}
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
  );
  
}