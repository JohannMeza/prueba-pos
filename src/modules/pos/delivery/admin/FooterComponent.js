import React, { useContext, useEffect, useRef, useState } from "react";
import { Stack, Box, Typography, Grid } from "@mui/material";
import { MessageUtil } from "../../../../util/MessageUtil";
import { useHistory, useParams } from "react-router-dom";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { Context } from "../../../../framework/layout/ContainerLayout";
import Controls from "../../../../framework/components/Controls";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import { useFormValidation } from "../../../../hooks/useFormValidation";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import useAdminContext from "../../../../hooks/useAdminContext";
import { frontPath } from "../../../../constants/path";

export default function FooterComponent({ idPedido, page }) {
  const { push } = useHistory();
  const { setLoader } = useContext(Context);
  const [ openModal, setOpenModal] = useState();
  const [ openModalCaja, setOpenModalCaja ] = useState();
  const { isAdmin, openOptionsAdmin, setDataLocalContext, dataLocalContext } = useAdminContext();
  const { id } = useParams();
  const [openModalCondiciones, setOpenModalCondiciones] = useState(false)
  const [options, setOptions] = useState(null)
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')
  const [admin, setAdmin] = useState(false);
  
  const nuevoPedido = () => {
    if (!estacion.ID_ESTACION || typeof estacion === "string") return alert("No hay estacion")
    if (!estacion.ID_TIENDA) return alert("No hay tienda asignada a la estación")
    
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 350,
      params: {
        ID_PEDIDO: null,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        ID_TURNO: estacion.ID_TURNO,
      },
      fnOk: (resp) => {
        setLoader(false);
        MessageUtil("success", "En hora buena!!", resp.message);
        push(`${frontPath.DELIVERY_TOMA_PEDIDO}/${resp.dataObject.ID_PEDIDO}`);
      },
    });
  };

  const openOptionAdminCierreCaja = (validator = false) => {
    if (!validator) return setOpenModalCaja(true);
    else push(frontPath.DELIVERY_CIERRE_CAJA);
  };


  const openOptionAdmin = (option, redirectHome) => {
    if (!isAdmin) return setOpenModal(true);
    if (option === "UNIR_CUENTA") {
      openOptionsAdmin({ UNIR_CUENTA: true });
      setDataLocalContext(null);
      (redirectHome && id) && push(frontPath.DELIVERY_ADMIN);
    } else if (option === "SEPERACION_CUENTA" && id) {
      setDataLocalContext({
        ...dataLocalContext,
        ID_PEDIDO: id,
      });
      openOptionsAdmin({ SEPERACION_CUENTA: true });
    } else if (option === "TRANSFERIR_PRODUCTOS" && id) {
      setDataLocalContext({
        ...dataLocalContext,
        ID_PEDIDO: id,
      });
      openOptionsAdmin({ TRANSFERIR_PRODUCTOS: true });
    }
  };

  const handleOpenModalCondiciones = (option) => {
    setOpenModalCondiciones(true)
    setOptions(option)
  }

  const cierreCajaPage = () => {
    if (estacion?.FLG_ESTADO_TURNO)  openOptionAdminCierreCaja(isAdmin);
    else return MessageUtil('warning', 'Debes aperturar la caja', '');
  };

  const FooterDelivery = () => {
    return (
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
          onClick={() =>
            push(`${frontPath.DELIVERY_PROGRAMAR_PEDIDO}/${idPedido}`)
          }
        >
          <Typography sx={{ marginTop: "5px" }}> PROGRAMAR </Typography>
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
          // onClick={() => openOptionAdmin("UNIR_CUENTA", true)}
          onClick={() => handleOpenModalCondiciones({option: "UNIR_CUENTA", redirect: true})}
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
          // onClick={() => openOptionAdmin("TRANSFERIR_PRODUCTOS", false)}
          onClick={() => handleOpenModalCondiciones({option: "TRANSFERIR_PRODUCTOS", redirect: false})}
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
          // onClick={() => openOptionAdmin("SEPERACION_CUENTA", false)}
          onClick={() => handleOpenModalCondiciones({option: "SEPERACION_CUENTA", redirect: false})}
        >
          <Typography sx={{ marginTop: "5px" }}> SEPARACION </Typography>
        </Box>
      </Stack>
    );
  };

  const FooterAdministradores = () => {
    return (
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
          onClick={() => cierreCajaPage()}
        >
          <Typography sx={{ marginTop: "5px" }}> CIERRE TURNO </Typography>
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
            push(`${frontPath.DELIVERY_PROGRAMAR_PEDIDO}/${idPedido}`)
          }
        >
          <Typography sx={{ marginTop: "5px" }}> PROGRAMAR </Typography>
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
          // onClick={() => openOptionAdmin("UNIR_CUENTA", true)}
          onClick={() => handleOpenModalCondiciones({option: "UNIR_CUENTA", redirect: true})}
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
          // onClick={() => openOptionAdmin("TRANSFERIR_PRODUCTOS", false)}
          onClick={() => handleOpenModalCondiciones({option: "TRANSFERIR_PRODUCTOS", redirect: false})}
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
          // onClick={() => openOptionAdmin("SEPERACION_CUENTA", false)}
          onClick={() => handleOpenModalCondiciones({option: "SEPERACION_CUENTA", redirect: false})}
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
          onClick={() => push(`/pos/administrador/documentos`)}
        >
          <Typography sx={{ marginTop: "5px" }}> DOCUMENTOS </Typography>
        </Box>
      </Stack>
    );
  };
  
  return (
    <Stack
      spacing={1}
      justifyContent="flex-start"
      alignItems="center"
      direction="row"
    >
      <Box sx={{ width: "85%" }}>
        {isAdmin ? <FooterAdministradores /> : <FooterDelivery />}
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
            onClick={nuevoPedido}
          >
            <Typography sx={{ marginTop: "5px" }}> NUEVO PEDIDO </Typography>
          </Box>
        </Stack>
      </Box>
      {openModal && (
        <AccesoAdminModal openModal={openModal} setOpenModal={setOpenModal} />
      )}
      {openModalCaja && 
        <AccesoAdminModalCierreCaja openModal={openModalCaja} setOpenModal={setOpenModalCaja} openOptionAdminCierreCaja={openOptionAdminCierreCaja} setAdmin={setAdmin}/>
      }
      <ModalCondiciones 
        openModal={openModalCondiciones}
        setOpenModal={setOpenModalCondiciones}
        options={options}
        setOptions={setOptions}
        openOptionAdmin={openOptionAdmin}
      />
    </Stack>
  );
}

const AccesoAdminModal = ({ openModal, setOpenModal }) => {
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
          MessageUtil("success", "¡En Hora Buena!", resp.message);
          openOptionsAdmin({});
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
};

const ModalCondiciones = ({openModal, setOpenModal, options, setOptions, openOptionAdmin }) => {

  const handleClickContinuar = () => {
    let { option, redirect } = options
    setOpenModal(false)
    openOptionAdmin(option, redirect)
  }

  const closeModal = () => {
    setOpenModal(false)
    setOptions(null)
  }
  
  return(
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="sm"
    >
      <Box>
        <Typography variant="h5" component="div" sx={{ textAlign: "center" }}><b>Las condiciones se aplicarán de acuerdo <br /> a la cuenta de destino</b></Typography>
      </Box>
      
      <ul style={{ margin: "15px 0" }}>
        <li>
          <Typography variant="h6" component="div">Los productos deben pertenecer al canal de venta de destino, en caso contrario, no se visualizará.</Typography>
        </li>
        <li>
          <Typography variant="h6" component="div">Se deberá volver a aplicar el descuento si contaba con uno previo</Typography>
        </li>
      </ul>
      <Stack direction="row" justifyContent="center">
        <Controls.ButtonComponent 
          title="Continuar"
          className="button-principal"
          onClick={handleClickContinuar}
        />
      </Stack>
    </Controls.ModalComponent>
  )
}

const AccesoAdminModalCierreCaja = ({ openModal, setOpenModal, openOptionAdminCierreCaja, setAdmin }) => {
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
          setAdmin(true);
          MessageUtil("success", "Advertencia", resp.message);
          setOpenModal(false);
          openOptionAdminCierreCaja(true);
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
};