import React, { useState } from 'react';
import { Stack, Box, Typography } from '@mui/material'
import { useHistory, useParams  } from 'react-router-dom';
import useAdminContext from '../../../../hooks/useAdminContext';
import { frontPath } from '../../../../constants/path';
import Controls from '../../../../framework/components/Controls';
import { AccesoAdminModal } from '../../components/AccesoAdminModal';

export const FooterComponent = ({ idPedido }) => {
  const { push } = useHistory();
  const [openModal, setOpenModal] = useState();
  const { isAdmin, openOptionsAdmin, setDataLocalContext, dataLocalContext } = useAdminContext();
  const { id } = useParams();
  const [openModalCondiciones, setOpenModalCondiciones] = useState(false)
  const [options, setOptions] = useState(null)

  const abrirMesas = () => {
    setDataLocalContext({
      ...dataLocalContext,
      ABRIR_MESAS: true
    })

    if (id) return push(frontPath.SALON_ADMIN)
  }

  const openOptionAdmin = (option, redirectHome, accesoDirecto = false) => {
    if (!isAdmin && !accesoDirecto) return setOpenModal(true);
    if (option === "UNIR_CUENTA") {
      openOptionsAdmin({ UNIR_CUENTA: true });
      setDataLocalContext(null);
      (redirectHome && id) && push(frontPath.SALON_ADMIN);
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

  const styles = {
    boxBlue: {
      minWidth: "155px",
      minHeight: "35px",
      border: 1,
      borderColor: "white",
      textAlign: "center",
      alignItems: "center",
      cursor: 'pointer'
    },
    boxWhite:{
      width: "155px",
      height: "35px",
      border: 1,
      backgroundColor: "white",
      color: "#00011F",
      textAlign: "center",
      alignItems: "center",
      cursor: 'pointer'
    }
  }

  const FooterSalon = () => {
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
            push(`${frontPath.SALON_PROGRAMAR_PEDIDO}/${idPedido}`)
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
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
      <Box sx={{ width: "85%" }}>
        <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{ p: 1, overflowX: "auto" }} >
          {isAdmin ? <FooterAdministradores /> : <FooterSalon />}
        </Stack>
      </Box>
      <Box sx={{ width: "15%" }}>
        <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{ p: 1 }} >
          <Box sx={styles.boxWhite} onClick={() => abrirMesas()}>
            <Typography sx={{ marginTop: "5px" }}> NUEVO PEDIDO </Typography>
          </Box>
        </Stack>
      </Box>

      {openModal && (
        <AccesoAdminModal openModal={openModal} setOpenModal={setOpenModal} options={options} callback={openOptionAdmin} />
      )}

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