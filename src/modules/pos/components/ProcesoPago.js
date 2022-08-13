import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  Paper,
  Box,
  Grid,
  Stack,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Button,
  ButtonGroup,
  Typography,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import TarjetaVisa from '../../../assets/img/tarjeta-visa.svg'
import TarjetaDinersClub from '../../../assets/img/tarjeta-diners-club.svg'
import TarjetaMasterCard from '../../../assets/img/tarjeta-mastercard.svg'
import TarjetaAmericanExpress from '../../../assets/img/tarjeta-american-express.svg'
import "./ProcesoPago.css"
import { Context } from "../../../framework/layout/ContainerLayout";
import { EnvConstants } from "../../../EnvConstants";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import { ComponentsUtil } from "../../../util/ComponentsUtil";
import { MessageUtil } from "../../../util/MessageUtil";

export default function ProcesoPago({ 
  precioPedido, 
  dataCabecera, 
  setIsPagado, 
  getDataCabecera
}) {
  const [openModal, setOpenModal] = useState(null);
  const [openModalCortesias, setOpenModalCortesias] = useState(null);
  const [openModalNombreCliente, setOpenModalNombreClientes] = useState(null);
  const [openModalDinero, setOpenModalDinero] = useState(null);
  const [openModalTarjeta, setOpenModalTarjeta] = useState(null);
  
  const [dataProcesoPago, setDataProcesoPago] = useState([])
  const [documentoDetalle, setDocumentoDetalle] = useState([])
  const [documentoDetalleLocal, setDocumentoDetalleLocal] = useState([])

  const [tipoEmision, setTipoEmision] = useState(1);
  const [pagoEfectuado, setPagoEfectuado] = useState(null)
  const [tipoPago, setTipoPago] = useState(null)
  const [dataCliente, setDataCliente] = useState({})
  const {setLoader} = useContext(Context);

  const [dataPagoEfectuado, setDataPagoEfectuado] = useState({
    MONTO_INGRESADO: 0,
    MONTO_RESTANTE: 0,
    VUELTO: 0
  }) 

  const calcularPago = useCallback(() => {
    if (documentoDetalle.length === 0) return
    const montoIngresado = documentoDetalle.map(el => parseFloat(el.CONSUMO)).reduce((prev, curr) => parseFloat(prev) + parseFloat(curr), 0);
    setDataPagoEfectuado({
      MONTO_INGRESADO: montoIngresado,
      MONTO_RESTANTE: (precioPedido.TOTAL - montoIngresado) > 0 ? (precioPedido.TOTAL - montoIngresado).toFixed(2) : 0,
      VUELTO: montoIngresado > precioPedido.TOTAL ? Math.abs(montoIngresado - precioPedido.TOTAL).toFixed(2) : 0
    })
  }, [documentoDetalle, precioPedido.TOTAL])

  const saveTarjeta = (data) => {
    if (parseFloat(data.CONSUMO) === 0) return setTipoPago(null)

    data.TIPO_PAGO = tipoPago
    data.MODO_PAGO = pagoEfectuado
    setDocumentoDetalle([ ...documentoDetalle, data])

    let docDetalle = JSON.parse(JSON.stringify([ ...documentoDetalleLocal, data]));
    setDocumentoDetalleLocal(docDetalle)

    setTipoPago(null)
  }

  const getDocumentoDetalle = () => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 370,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO },
      fnOk: (resp) => {
        let arrDocDetalle = resp.dataObject && resp.dataObject.DOCUMENTO_DETALLE ? JSON.parse(resp.dataObject.DOCUMENTO_DETALLE) : [];
        const arrDocumentoDetalleLocal = documentoDetalleLocal;

        setDataProcesoPago(resp.dataObject)
        setTipoEmision(
          (resp.dataObject && resp.dataObject.TIPO_EMISION === "BOLETA")
            ? 1 
            : (resp.dataObject && resp.dataObject.TIPO_EMISION === "BOLETA CON DNI") 
              ? 2 
              : (resp.dataObject && resp.dataObject.TIPO_EMISION === "FACTURA")
                ? 3 
                : 1)
        setDocumentoDetalle([...arrDocDetalle, ...arrDocumentoDetalleLocal])
        setLoader(false)
      },
      fnError: (err) => {
        console.log(err)
      }
    });  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }

  const pagarPedido = () => {
    if (tipoEmision !== 1 && Object.entries(dataCliente).length === 0) return MessageUtil("warning", "Advertencia!!", "No hay cliente ingresado")
    if (dataPagoEfectuado.MONTO_INGRESADO < precioPedido.TOTAL) return MessageUtil("warning", "Advertencia!!", "El dinero ingresado no es suficiente")
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 368,
      params: {
        CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
        CONCEPTO: "CONSUMO",
        ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
        TIPO_EMISION: tipoEmision === 1 ? "BOLETA" : tipoEmision === 2 ? "BOLETA CON DNI" : tipoEmision === 3 ? "FACTURA" : "",
        MONTO_PAGAR: precioPedido.TOTAL,
        MONTO_INGRESADO: dataPagoEfectuado.MONTO_INGRESADO,
        DOCUMENTO_DETALLE: documentoDetalle
      },
      fnOk: (resp) => {
        getDataCabecera()
        setIsPagado(true)
        setLoader(false)
      }
    });  
  }

  const eliminarDocumentoDetalle = (id, value) => {
    // value -> true si existe id_documento_detalle 
    // value -> false no existe id_documento_detalle => index
    
    if (value) {
      setLoader(true)
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 371,
        params: { ID_DOCUMENTO_DETALLE: id },
        fnOk: () => {
          getDocumentoDetalle()
          setLoader(false)
        }
      }); 
    } else {
      const arrDocDetalle = documentoDetalle.filter((el, index) => index !== id);
      const arrDocDetalleLocal = documentoDetalleLocal.filter((el, index) => index !== id);

      setDocumentoDetalle(arrDocDetalle)
      setDocumentoDetalleLocal(arrDocDetalleLocal)
    }
  }

  useEffect(() => {
    calcularPago()
  }, [calcularPago, documentoDetalle])

  useEffect(() => {
    calcularPago()
    if (dataCabecera.PEDIDO_PROGRAMADO) {
      setDataCliente(JSON.parse(dataCabecera.PEDIDO_PROGRAMADO)[0])
    }
    getDocumentoDetalle()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCabecera])


  return (
    <Grid item xs={6} sx={{ height: "80vh" }}>
      <Paper
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Stack direction="column" spacing={1}>
          <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                <Controls.ButtonComponent title="BOLETA" className={(tipoEmision === 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoEmision(1)}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                <Controls.ButtonComponent title="BOLETA CON DNI" className={(tipoEmision === 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoEmision(2)}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                <Controls.ButtonComponent title="FACTURA" className={(tipoEmision === 3 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                onClick={() => setTipoEmision(3)}/>
            </Grid>
          </ButtonGroup>

          <Controls.InputComponent label="Añadir Datos de Cliente" disabled={true} value={tipoEmision === 1 ? "varios" : dataCliente.NOMBRE} />
          <Grid container>
            <Grid item xs={6}>
              <Button
                sx={{ width: "100%", border: "1px solid #ccc" }}
                className="button-blue"
              >
                EFECTIVO
              </Button>

              <Stack direction="row" flexWrap="wrap" sx={{ height: "119px" }}>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalDinero(true)
                  setTipoPago("EFECTIVO")
                  setPagoEfectuado("EFECTIVO")
                }}>
                  SOLES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }}>
                  DÓLARES
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalCortesias(true)
                  setTipoPago("CORTESIAS")
                  setPagoEfectuado("TARJETA")
                }}>
                  COSTESÍAS
                </Button>
                <Button
                  sx={{ width: "50%", outline: "1px solid #ccc" }}
                  onClick={() => {
                    setPagoEfectuado("OTROS")
                    setOpenModal(true)
                  }}
                >
                  OTROS
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={6}>
              <Button 
              sx={{ width: "100%", border: "1px solid #ccc" }}
              className="button-light-600"
              >
                TARJETAS
              </Button>

              <Stack direction="row" flexWrap="wrap" sx={{ height: "119px" }}>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalTarjeta(true)
                  setTipoPago("VISA")
                  setPagoEfectuado("TARJETA")
                }}>
                  <img src={TarjetaVisa} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalTarjeta(true)
                  setTipoPago("American Express")
                  setPagoEfectuado("TARJETA")
                }}>
                  <img src={TarjetaAmericanExpress} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalTarjeta(true)
                  setTipoPago("MasterCard")
                  setPagoEfectuado("TARJETA")
                }}>
                  <img src={TarjetaMasterCard} alt="" />
                </Button>
                <Button sx={{ width: "50%", outline: "1px solid #ccc" }} onClick={() => {
                  setOpenModalTarjeta(true)
                  setTipoPago("Diners Club")
                  setPagoEfectuado("TARJETA")
                }}>
                  <img src={TarjetaDinersClub} alt="" />
                </Button>
              </Stack>
            </Grid>
          </Grid>

          <Stack direction="column" spacing={2} sx={{ height: "180px", overflow: "auto" }} className="scrollbar-box">
            {documentoDetalle && documentoDetalle.length > 0 && 
            documentoDetalle.map((el, index) => 
              <Paper key={index}>
                <Stack direction="row" justifyContent="space-between" spacing={2}>
                  <Stack direction="row" spacing={2}>
                    <span>{ICON.PERSON}</span>
                    <Typography variant="subtitle1" component="div">{el.TIPO_PAGO}</Typography>
                  </Stack>

                  <Stack direction="row" spacing={2}>
                    <Typography variant="subtitle1" component="div">S/{ComponentsUtil.formatMoney(el.CONSUMO)}</Typography>
                    <Controls.ButtonIconComponent icon={ICON.DELETE} title="Eliminar" onClick={() => eliminarDocumentoDetalle(el.ID_DOCUMENTO_DETALLE || index, el.ID_DOCUMENTO_DETALLE ? true : false)} />
                  </Stack>
                </Stack>
              </Paper>
            )}
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">MONTO INGRESADO</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/{ComponentsUtil.formatMoney(dataPagoEfectuado.MONTO_INGRESADO)}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">MONTO RESTANTE</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/{ComponentsUtil.formatMoney(dataPagoEfectuado.MONTO_RESTANTE || 0)}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="right">VUELTO</TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">S/{ComponentsUtil.formatMoney(dataPagoEfectuado.VUELTO || 0)}</TableCell>
              </TableRow>

              <TableRow sx={{ background: "#070942" }}>
                <TableCell sx={{ padding: "8px 10px", border: "1px solid #ccc", color: "#fff" }} align="right">
                  PAGAR
                </TableCell>
                <TableCell sx={{ padding: "8px 10px" , border: "1px solid #ccc" }} align="center">
                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={2}
                    alignItems="center"
                    sx={{ color: "#fff" }}
                    onClick={pagarPedido}
                  >
                    <span>S/{ComponentsUtil.formatMoney(precioPedido.TOTAL || 0)}</span>
                    <span>{ICON.KEY_RIGHT}</span>
                  </Stack>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {openModal && (
        <ModalCancelarProductos
          openModal={openModal}
          setOpenModal={setOpenModal}
          setOpenModalTarjeta={setOpenModalTarjeta}
          setTipoPago={setTipoPago}
        />
      )}

      {openModalCortesias && (
        <ModalCortesias
          openModal={openModalCortesias}
          setOpenModal={setOpenModalCortesias}
          setOpenModalTarjeta={setOpenModalTarjeta}
          setTipoPago={setTipoPago}
        />
      )}

      {openModalNombreCliente && (
        <ModalNombreCliente
          openModal={openModalNombreCliente}
          setOpenModal={setOpenModalNombreClientes}
        />
      )}

      {openModalDinero && (
        <ModalDinero 
          openModal={openModalDinero}
          setOpenModal={setOpenModalDinero}
          saveTarjeta={saveTarjeta}
        />
      )}

      {openModalTarjeta && (
        <ModalTarjeta
          openModal={openModalTarjeta}
          setOpenModal={setOpenModalTarjeta}
          saveTarjeta={saveTarjeta}
        />
      )}
    </Grid>
  );
}

const ModalCancelarProductos = ({ openModal, setOpenModal, setOpenModalTarjeta, setTipoPago }) => {
  const [form] = useState({ SEARCH: "" })
  const { setLoader } = useContext(Context);
  const [data, setData] = useState([])
  const {
    nameInputFocus, 
    setNameInputFocus, 
    handleInputTeclado, 
    dataForm, 
    setDataForm, 
    tableRef, 
    nameElementsScroll,
    dataElementSelect, 
    setDataElementSelect
  } = useFormTeclado(
    form, 
    true, 
    {
      name: "[data-cancelar]",
      table: useRef(null)
    }
  )
  
  const obtenerTipoCancelacion = useCallback(() => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 71,
      params: {
        ID_TIPO_FILTRO: 2,
        FLG_ESTADO: true,
        DESCRIPCION: dataForm.SEARCH
      },
      fnOk: (resp) => {
        setData(resp.dataList)
        setLoader(false)
      }
    });  
  }, [dataForm.SEARCH, setLoader])

  const handleClickConfirmar = () => {
    setOpenModal(false)
    setOpenModalTarjeta(true)
  }

  useEffect(() => {
    obtenerTipoCancelacion()
  }, [obtenerTipoCancelacion])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA EL TIPO DE CANCELACIÓN DE PRODUCTOS</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={obtenerTipoCancelacion}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 200 }} ref={tableRef} className="scrollbar-box">
            <Table>
              <TableBody>
                {data &&
                  data.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell 
                        sx={{ padding: "2px", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el)
                          setTipoPago(el.DESCRIPCION)
                          if (document.querySelector(`[data-cancelar][style]`)) {
                            document
                              .querySelector(`[data-cancelar][style]`)
                              .removeAttribute("style");
                          }
                        }}
                        >
                          <Box
                          data-cancelar={JSON.stringify(el)} 
                          className={dataElementSelect && dataElementSelect === el ? "card-azul" : ""}
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                          >
                            <span>{el.DESCRIPCION}</span>
                          </Box>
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
              onClick={handleClickConfirmar}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
        nameInputFocus={nameInputFocus}
        setNameInputFocus={setNameInputFocus}
        form={dataForm}
        setForm={setDataForm}
        nameElementsScroll={nameElementsScroll}
        tableOverflow={tableRef}
        dataElementSelect={dataElementSelect}
        setDataElementSelect={setDataElementSelect}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalCortesias = ({ openModal, setOpenModal, setOpenModalTarjeta, setTipoPago }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  const { setLoader } = useContext(Context);
  const [dataCortesias, setDataCortesias] = useState([])
  const [form] = useState({ SEARCH_CORTESIA: "" })
  const {
    nameInputFocus, 
    setNameInputFocus, 
    handleInputTeclado, 
    dataForm, 
    setDataForm, 
    tableRef, 
    nameElementsScroll,
    dataElementSelect, 
    setDataElementSelect
  } = useFormTeclado(
    form, 
    true, 
    {
      name: "[data-cortesia]",
      table: useRef(null)
    }
  )

  const getCortesias = useCallback(() => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 74,
      params: { 
        DESCRIPCION: dataForm.SEARCH_CORTESIA,
        ID_TIPO_FILTRO: 2,
        FLG_ESTADO: 1
      },
      fnOk: (resp) => {
        setDataCortesias(resp.dataList)
        setLoader(false)
      }
    });  
  }, [dataForm.SEARCH_CORTESIA, setLoader])

  const handleClickConfirmar = () => {
    setOpenModal(false)
    setTipoPago(dataElementSelect.DESCRIPCION)
    setOpenModalTarjeta(true)
  }

  useEffect(() => {
    getCortesias()
  }, [getCortesias])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>SELECCIONA MOTIVO DE CORTESÍA</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CORTESIA"
            value={dataForm.SEARCH_CORTESIA}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH_CORTESIA")}
            onClickIcon={getCortesias}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} ref={tableRef} className="scrollbar-box">
            <Table>
              <TableBody>
                {dataCortesias &&
                  dataCortesias.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell 
                        sx={{ padding: "10px", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el)
                          if (document.querySelector(`[data-cortesia][style]`)) {
                            document
                              .querySelector(`[data-cortesia][style]`)
                              .removeAttribute("style");
                          }
                        }}
                        >
                          <Box
                            data-cortesia={JSON.stringify(el)}
                            className={dataElementSelect && dataElementSelect === el ? "card-azul" : ""}  
                            sx={{
                              padding: "10px 15px",
                              border: "solid 1px #ccc",
                              borderRadius: "5px",
                              position: "relative",
                              zIndex: "100",
                            }}
                          >
                            <Typography variant="subtitle2" component="span">{el.DESCRIPCION}</Typography>
                          </Box>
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
              onClick={handleClickConfirmar}
            />
          </Stack>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          nameElementsScroll={nameElementsScroll}
          tableOverflow={tableRef}
          dataElementSelect={dataElementSelect}
          setDataElementSelect={setDataElementSelect}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalNombreCliente = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);

  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const [openModalDatosCliente, setOpenModalDatosCliente] = useState(null)
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>INGRESA NOMBRE O DNI DE CLIENTE</h2>
          <Controls.InputSearchComponent
            label="Ingresa Texto de Búsqueda"
            name="SEARCH_CANCELAR"
            value={form.SEARCH_CANCELAR}
            icon={ICON.SEARCH}
            onClick={() => setNameInputFocus("SEARCH_CANCELAR")}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer sx={{ height: 190 }} className="scrollbar-box">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell sx={{ padding: "10px", position: "relative" }}>
                    <Stack direction="row" justifyContent="space-between">
                      <span>USUARIO NO ENCONTRADO</span>
                      <Controls.ButtonComponent 
                        title="AÑADIR CLIENTE"
                        icon={ICON.ACCOUNT}
                        className="button-secondary"
                        onClick={() => setOpenModalDatosCliente(true)}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={form}
          setForm={setForm}
        />
      )}

      {openModalDatosCliente && (
        <ModalDatosCliente
          openModal={openModalDatosCliente}
          setOpenModal={setOpenModalDatosCliente}
        />
      )}

      { openModalSuccess && <ModalSuccess openModal={openModalSuccess} setOpenModal={setOpenModalSuccess} /> }
    </Controls.ModalComponent>
  );
};

const ModalDatosCliente = ({ openModal, setOpenModal }) => {
  const [form, setForm] = useState({ DNI: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>COMPLETA DATOS DE CLIENTE</h2>
        </Grid>

        <br />

        <Grid item xs={12} sx={{ height: "200px", overflow: "auto" }} className="scrollbar-box">
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          onClick={() => setNameInputFocus("DNI")}
          >
            <Typography variant="subtitle1" component="b">DNI DEL CLIENTE</Typography>
            <Typography variant="subtitle2" component="div">{form.DNI}</Typography>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Typography variant="subtitle1" component="b">NOMBRES Y APELLIDOS</Typography>
            <Typography variant="subtitle2" component="div">Esre campo se cargará automáticamente</Typography>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Stack direction="row" justifyContent="space-between">
              <Box>
                <Typography variant="subtitle1" component="b">DIRECCION 1</Typography>
                <Typography variant="subtitle2" component="div">Ingresa la dirección de Cliente</Typography>
              </Box>

              <Controls.ButtonComponent
                icon={ICON.ADD}
                title="DIRECCIÓN"
              />
            </Stack>
          </Box>
          <br />
          <Box
          sx={{
            padding: "5px 15px",
            border: "solid 1px #ccc",
            borderRadius: "5px",
            position: "relative",
            zIndex: "100",
            background: "#FFF",
          }}
          >
            <Stack direction="row" justifyContent="space-between">
              <Box>
                <Typography variant="subtitle1" component="b">TELÉFONO 1</Typography>
                <Typography variant="subtitle2" component="div">Ingresa el teléfono de Cliente</Typography>
              </Box>

              <Controls.ButtonComponent
                icon={ICON.ADD}
                title="TELÉFONO"
              />
            </Stack>
          </Box>
        </Grid>
      </Grid>
           
      {nameInputFocus && (
          <TecladoAlfanumerico
            nameInputFocus={nameInputFocus}
            setNameInputFocus={setNameInputFocus}
            form={form}
            setForm={setForm}
          />
        )}
        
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
    </Controls.ModalComponent>
  );
}

const ModalSuccess = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>Operación realizada con éxito</h3>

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
              onClick={() => setOpenModal(false)}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};

const numbers = [
  { id: "NUMBER", value: "7" },
  { id: "NUMBER", value: "8" },
  { id: "NUMBER", value: "9" },
  { id: "NUMBER", value: "4" },
  { id: "NUMBER", value: "5" },
  { id: "NUMBER", value: "6" },
  { id: "NUMBER", value: "1" },
  { id: "NUMBER", value: "2" },
  { id: "NUMBER", value: "3" },
  { id: "NUMBER", value: "0" },
]

const ModalDinero = ({ openModal, setOpenModal, type = "decimal", saveTarjeta }) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const [, setMonto] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setEnteredNumber(numeroFinal)
      }
    }
  }

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1)
      setEnteredNumber(arrNumbers.join("") || "0")
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setEnteredNumber(numeroFinal)
    }
  }

  const closeModal = () => {
    setOpenModal(false)
  }

  const handleEnter = () => {
    setOpenModal(false)
    setMonto(enteredNumber)
    saveTarjeta({ CONSUMO: enteredNumber })
  }

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }, [type])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <div className="teclado__result">
        S/. {enteredNumber}
      </div>
      
      <div className="teclado__button-def">
        <div onClick={() => setEnteredNumber("10.00")} >S/. 10</div>
        <div onClick={() => setEnteredNumber("20.00")} >S/. 20</div>
        <div onClick={() => setEnteredNumber("50.00")} >S/. 50</div>
        <div onClick={() => setEnteredNumber("100.00")} >S/. 100</div>
      </div>

      <div className='tecladoNumerico'>
        <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}

const ModalTarjeta = ({ openModal, setOpenModal, type = "decimal", saveTarjeta }) => {
  const dataInitialTarjeta = { TARJETA: "", CONSUMO: "0.00", PROPINA: "0.00" }
  
  const [, setMonto] = useState();
  const [tipoPago, setTipoPago] = useState(1);
  const [nameInput, setNameInput] = useState("CONSUMO");

  const [form, setForm] = useState(dataInitialTarjeta)
  const [enteredNumber, setEnteredNumber] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal" && nameInput !== "TARJETA") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("")
  
        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(1, unirTodosNumeros.split("").length - 2).join("")
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint.slice(0, unirTodosNumeros.split("").length - 2).join("")
        }
  
        let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(unirTodosNumeros.split("").length - 2, unirTodosNumeros.split("").length).join("")
        let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint;
  
        setEnteredNumber(numeroFinal)
      } else {
        let numeroEntero = parseInt(enteredNumber) || ""
        setEnteredNumber(numeroEntero.toString() + number)
      }
    }
  }

  const handleDelete = () => {
    if (type === "number" || nameInput === "TARJETA") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1)
      setEnteredNumber(arrNumbers.join("") || "0")
    }

    if (type === "decimal" && nameInput !== "TARJETA") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint = unirTodosNumeros.split("").slice(0, longTotal - 3).join("") || "0"
  
      let separarNumerosAfterPoint = unirTodosNumeros.split("").slice(longTotal - 3, longTotal)
      separarNumerosAfterPoint.pop()
      let numeroFinal = separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");
      
      setEnteredNumber(numeroFinal)
    }
  }

  const closeModal = () => {
    setOpenModal(false)
  }

  const handleEnter = () => {
    if (!form["CONSUMO"] || parseFloat(form["CONSUMO"]) === 0.00) return MessageUtil("warning", "Advertencia!!", "Ingresa CONSUMO")
    if (!form["TARJETA"] || parseInt(form["TARJETA"]) === 0) return MessageUtil("warning", "Advertencia!!", "Ingresa numero de Tarjeta")
    setOpenModal(false)
    setMonto(enteredNumber)
    saveTarjeta(form)
    setForm(dataInitialTarjeta)
  }

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00")
    }
  }, [type])

  useEffect(() => {
    setForm({
      ...form,
      [nameInput]: enteredNumber
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enteredNumber])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Monto"}
    >
      <Controls.InputComponent 
        value={form.TARJETA}
        type="number"
        label="Ingresa referencia"
        onClick={() => {
          setTipoPago(null)
          setNameInput("TARJETA")
          setEnteredNumber(form["TARJETA"])
        }}
      />

      <br /><br />

      <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} >
            <Controls.ButtonComponent
              title="CONSUMO" 
              className={(tipoPago === 1 ? "button-secondary" : "button-light-blue")} 
              size={"medium"} 
              sx={{ width: '100%'}}
              onClick={() => {
                setTipoPago(1)
                setNameInput("CONSUMO")
                setEnteredNumber(form["CONSUMO"])
              }}
            />
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
            <Controls.ButtonComponent 
              title="PROPINA" 
              className={(tipoPago === 2 ? "button-secondary" : "button-light-blue")} 
              size={"medium"} 
              sx={{ width: '100%'}}
              onClick={() => {
                setTipoPago(2)
                setNameInput("PROPINA")
                setEnteredNumber(form["PROPINA"])
              }}
            />
        </Grid>
      </ButtonGroup>

      <div className="teclado__result" style={{marginTop: "5px"}}>
        { nameInput === "TARJETA" 
          ? "S/"+form["CONSUMO"] 
          : tipoPago === 1 
            ? "S/"+form["CONSUMO"] 
            : "S/"+form["PROPINA"]}
      </div>
      
      <div className="teclado__button-def">
        <div onClick={() => nameInput !== "TARJETA" && setEnteredNumber("10.00")} >S/. 10</div>
        <div onClick={() => nameInput !== "TARJETA" && setEnteredNumber("20.00")} >S/. 20</div>
        <div onClick={() => nameInput !== "TARJETA" && setEnteredNumber("50.00")} >S/. 50</div>
        <div onClick={() => nameInput !== "TARJETA" && setEnteredNumber("100.00")} >S/. 100</div>
      </div>

      <div className='tecladoNumerico'>
        <div className="teclado__delete tecladoNumerico__button" onClick={handleDelete}><span>{ICON.BACKSPACE}</span></div>
        
        <div className="teclado__numeros-proceso-pago teclado__numeros">
          { numbers && 
            numbers.map(el => 
            <div key={`number_${el.value}`} onClick={() => actionTeclas(el.id, el.value)} className="tecladoNumerico__button" >
              {el.value}
            </div>
          )}
        </div>

        <div className="teclado__enter tecladoNumerico__button" onClick={handleEnter}>
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  )
}