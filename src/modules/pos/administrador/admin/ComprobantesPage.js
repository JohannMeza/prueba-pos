import React, { memo, useContext, useEffect, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Stack,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Typography,
  Table,
  Paper
} from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import { useForm } from "../../../../hooks/useForm";
import TecladoAlfanumerico from "../../components/TecladoAlfanumerico";
import { useFormTeclado } from "../../../../hooks/useFormTeclado";
import { DateUtil } from "../../../../util/DateUtil";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { EnvConstants } from "../../../../EnvConstants";
import { useHistory } from "react-router";
import { frontPath } from "../../../../constants/path";
import { FooterComponent } from "./FooterComponent";
import { MessageUtil } from "../../../../util/MessageUtil";

const listFiltrarPor = [
  { label: "ELIMINADAS", value: 1 },
  { label: "CANCELADAS", value: 2 },
  { label: "POR COBRAR", value: 3 },
  { label: "CAJA 0001", value: 4 },
  { label: "CAJA 0012", value: 5 },
  { label: "CAJERO (A) APELLIDO", value: 6 },
  { label: "CAJERO (A) APELLIDO", value: 7 },
]

const listOrden = [
  { label: "MÁS RECIENTES", value: 1 },
  { label: "MÁS ANTIGUOS", value: 2 },
  { label: "POR COLABORARDOR", value: 3 },
  { label: "POR PRECIO", value: 4 },
]

const dataInitialForm = {
  TIPO_DOCUMENTO: 0,
  ID_ESTADO: 0,
  ORDENAR_POR: 0,
  DESDE: DateUtil.getFirstDate,
  HASTA: DateUtil.getDate,
  NRO_COMPROBANTE: "",
}

const dataListEstado = [
  { label: "EMITIDO", value: 1 },
  { label: "POR COBRAR", value: 2 },
  { label: "CANCELADO", value: 3 },
  { label: "ELIMINADO", value: 4 },
]

export default function ComprobantesPage() {
  const [documentos, setDocumentos] = useState([]);
  const [tiposDocumentos, setTiposDocumentos] = useState([]);
  const [estadosDocumentos, setEstadosDocumentos] = useState(dataListEstado);
  const { setLoader } = useContext(Context);
  const { push, goBack } = useHistory()
  const [data, handleInputChange, reset] = useForm(dataInitialForm)
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data);
  const toggleDrawer = () => goBack();

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>COMPROBANTES</Box>
  </Stack>;

  const limpiarBusqueda = () => {
    setDataForm(dataInitialForm)
    reset()
  }

  const getDocumentos = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 399,
      params: { 
        ID_TIPO_DOCUMENTO: data.TIPO_DOCUMENTO,
        DESDE: data.DESDE,
        HASTA: data.HASTA,
        ID_ESTADO: data.ID_ESTADO
      },
      fnOk: (resp) => {
        setDocumentos(resp?.dataList || [])
        setLoader(false);
      },
    });
  }

  const searchDocumentos = (orden) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 422,
      params: { 
        NRO_COMPROBANTE: dataForm.NRO_COMPROBANTE,
        ORDER_LISTADO: orden
      },
      fnOk: (resp) => {
        setDocumentos(resp?.dataList || [])
        setLoader(false);
      },
    });
  }

  const listTipoDlocumento = () => {
    const estacion = JSON.parse(window.localStorage.getItem('Estacion'))
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 402,
      params: {
        ID_TIENDA: estacion?.ID_TIENDA
      },
      fnOk: ({dataList}) => {     
        setTiposDocumentos([...dataList])
      }
    });
  };

  const handleChange = (e) => {
    let { name } = e.target;
    
    handleInputChange(e)

    if (name === "ORDENAR_POR") {
      searchDocumentos(e.target.value)
    }
  }

  // const listEstadosNotaCredito = () => {
  //   setLoader(true);
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
  //     queryId: 404,
  //     params: {},
  //     fnOk: (resp) => {
  //       setEstadosDocumentos(resp.dataList)
  //       setLoader(false);
  //     }
  //   });
  // }

  const redirigirNotaCredito = (idPedido) => {
    // push(`${frontPath.ADMIN_PAGOS_PEDIDO}/${idPedido}`)
    push(`/pos/administrador/emision_nota_credito/${idPedido}`)
  }

  useEffect(() => {
    listTipoDlocumento()
    getDocumentos()
  }, [])

  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={12}>
          <Grid container spacing={3}>
            <Grid item xs={9}>
              <Box sx={{ padding: "0 20px " }}>
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        SELECCIONA:
                      </Typography>
                      <Controls.SelectComponent
                        list={tiposDocumentos}
                        primaryItem="TIPO DE DOCUMENTO"
                        name="TIPO_DOCUMENTO"
                        value={data.TIPO_DOCUMENTO}
                        onChange={(e) => handleChange(e)}
                      />
                    </Stack>
                  </Grid>

                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Controls.SelectComponent
                        list={estadosDocumentos}
                        primaryItem="FILTRAR POR"
                        name="ID_ESTADO"
                        value={data.ID_ESTADO}
                        onChange={(e) => handleChange(e)}
                      />
                    </Stack>
                  </Grid>
                </Grid>

                <br />

                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        DESDE:
                      </Typography>
                      <Controls.InputComponent 
                        type="date" 
                        value={data.DESDE} 
                        name="DESDE" 
                        max={data.HASTA}
                        onChange={(e) => handleChange(e)}
                      />
                    </Stack>
                  </Grid>

                  <br />

                  <Grid item xs={6}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography variant="caption" display="block" gutterBottom>
                        A:
                      </Typography>
                      <Controls.InputComponent 
                        type="date" 
                        value={data.HASTA} 
                        min={data.DESDE}
                        max={DateUtil.getDate}
                        name="HASTA"
                        onChange={(e) => handleChange(e)}
                      />
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Grid>

            <Grid item xs={3}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Controls.ButtonComponent
                  title="filtrar"
                  className={"button-principal"}
                  onClick={getDocumentos}
                  />

                <Controls.ButtonComponent
                  title="limpiar"
                  className={"button-secondary"}
                  onClick={limpiarBusqueda}
                />
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={3} padding={2}>
            <Grid item xs={6}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Controls.InputSearchComponent 
                  label="Ingresa N° Comprobante" 
                  icon={ICON.SEARCH}
                  name="NRO_COMPROBANTE"
                  value={dataForm.NRO_COMPROBANTE}
                  onClick={() => handleInputTeclado("NRO_COMPROBANTE")}
                  onClickIcon={() => searchDocumentos()}
                />

                <Controls.SelectComponent
                  list={listOrden}
                  primaryItem="ORDENAR POR"
                  value={data.ORDENAR_POR}
                  name="ORDENAR_POR"
                  onChange={(e) => handleChange(e)}
                />
              </Stack>
            </Grid>
          </Grid>

          <TableContainer component={Paper} sx={{ height: 400, overflow: "auto", padding: "0 10px" }} className="scrollbar-box">
            <Table sx={{ position: "relative" }}>
              <TableHead sx={{ background: "#00497E", position: "sticky", top: "0" }}>
                <TableRow>
                  <TableCell align="center" className="css-font-white">T.DOCUMENTO</TableCell>
                  <TableCell align="center" className="css-font-white">N° DOCUMENTO</TableCell>
                  <TableCell align="center" className="css-font-white">FECHA / HORA</TableCell>
                  <TableCell align="center" className="css-font-white">CLIENTE</TableCell>
                  <TableCell align="center" className="css-font-white">CAJA</TableCell>
                  <TableCell align="center" className="css-font-white">MONTO</TableCell>
                  <TableCell align="center" className="css-font-white">ESTADO</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {documentos &&
                  documentos?.map((el, index) => (
                    <TableRow key={index} onClick={() => {
                      if (el.ID_PEDIDO) {
                        console.log(el)
                        if (el.FLG_NOTA_CREDITO === 1) {
                          push(`/pos/administrador/ver_nota_credito/${el.ID_PEDIDO}`)
                        } else {
                          push(`/pos/administrador/emision_nota_credito/${el.ID_PEDIDO}`)
                        }
                      } else {
                        MessageUtil("warning", "¡Advertencia!", "El documento seleccionado no tiene un pedido")

                      }
                    }}>
                      <TableCell>{el.TIPO_EMISION}</TableCell>
                      <TableCell>{el.NRO_DOCUMENTO}</TableCell>
                      <TableCell>{el.FECHA_EMISION}</TableCell>
                      <TableCell>{el.CLIENTE}</TableCell>
                      <TableCell style={{textAlign: 'right'}}>{el.NOMBRE_ESTACION}</TableCell>
                      <TableCell style={{textAlign: 'right'}}>S/ {el.MONTO}</TableCell>
                      <TableCell>{el.ESTADO}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ padding: "10px" }}>
            <Typography align="right" variant="h6" display="block" gutterBottom>
              N° ITEMS {documentos?.length || 0}
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {nameInputFocus &&
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          float={true}
        />
      }
    </IndexLayout>
  );
}


