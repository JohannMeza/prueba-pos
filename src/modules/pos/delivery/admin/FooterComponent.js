import React, { useContext } from 'react';
import { Stack, Box, Typography } from '@mui/material'
import { MessageUtil } from '../../../../util/MessageUtil';
import { useHistory  } from 'react-router-dom';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Context } from "../../../../framework/layout/ContainerLayout";

export default function FooterComponent({ idPedido }) {
  const { push } = useHistory();
  const { setLoader } = useContext(Context);
  
  const nuevoPedido = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 350,
      params: {
        ID_PEDIDO: null,
        ID_CANAL_VENTA: 3,
      },
      fnOk: (resp) => {
        setLoader(false)
        MessageUtil("success", "En hora buena!!", resp.message)
        push(`/pos/delivery/delivery-toma-pedido/${resp.dataObject.ID_PEDIDO}`)
      }
    });  
  }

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
            
            onClick={() => push(`/pos/delivery/delivery-programar-pedido/${idPedido}`)}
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
            onClick={() =>
              MessageUtil("warning", "Advertencia", "Trabajando...")
            }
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
            onClick={nuevoPedido}
          >
            <Typography sx={{ marginTop: "5px" }}> NUEVO PEDIDO </Typography>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}
