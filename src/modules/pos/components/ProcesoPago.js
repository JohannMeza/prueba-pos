import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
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
  RadioGroup,
  Radio,
} from "@mui/material";
import { ICON } from "../../../framework/components/form/icons/Icons";
import Controls from "../../../framework/components/Controls";
import TecladoAlfanumerico from "./TecladoAlfanumerico";
import TarjetaVisa from "../../../assets/img/tarjeta-visa.svg";
import TarjetaDinersClub from "../../../assets/img/tarjeta-diners-club.svg";
import TarjetaMasterCard from "../../../assets/img/tarjeta-mastercard.svg";
import TarjetaAmericanExpress from "../../../assets/img/tarjeta-american-express.svg";
import "./ProcesoPago.css";
import { Context } from "../../../framework/layout/ContainerLayout";
import { EnvConstants } from "../../../EnvConstants";
import { LoadUtil } from "../../../framework/util/LoadUtil";
import { useFormTeclado } from "../../../hooks/useFormTeclado";
import { ComponentsUtil } from "../../../util/ComponentsUtil";
import { MessageUtil } from "../../../util/MessageUtil";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { frontPath } from "../../../constants/path";
import { useHistory } from "react-router";
import useAdminContext from "../../../hooks/useAdminContext";
import { AccesoAdminModal } from "./AccesoAdminModal";

const dataInitial = {
  MONTO_INGRESADO: 0,
  MONTO_RESTANTE: 0,
  VUELTO: 0,
};

export default function ProcesoPago({
  precioPedido,
  dataCabecera,
  setIsPagado,
  getDataCabecera,
  redigirPedidoPagado
}) {
  const { isAdmin, openOptionsAdmin } = useAdminContext();

  const [openModal, setOpenModal] = useState(null);
  const [openModalCortesias, setOpenModalCortesias] = useState(null);
  const [openModalNombreCliente, setOpenModalNombreClientes] = useState(null);
  const [openModalDinero, setOpenModalDinero] = useState(null);
  const [openModalDineroDolar, setOpenModalDineroDolar] = useState(null);
  const [openModalTarjeta, setOpenModalTarjeta] = useState(null);

  const [dataProcesoPago, setDataProcesoPago] = useState([]);
  const [documentoDetalle, setDocumentoDetalle] = useState([]);

  const [tipoEmision, setTipoEmision] = useState(1);
  const [pagoEfectuado, setPagoEfectuado] = useState(null);
  const [tipoPago, setTipoPago] = useState(null);
  const [dataCliente, setDataCliente] = useState({});
  const { setLoader } = useContext(Context);

  const [tipoDocumentos, setTipoDocumentos] = useState([]);
  const [tipoCambio, setTipoCambio] = useState(null);

  const [openModalSearchCliente, setOpenModalSearchCliente] = useState(null);
  const [openModalCuentasCorrientes, setOpenModalCuentasCorrientes] = useState(null);
  const [isSave, setIsSave] = useState(null);
  const [dataPagoEfectuado, setDataPagoEfectuado] = useState(dataInitial);
  const [idTipoCancelacion, setIdTipoCancelacion] = useState(null)
  const estacion = JSON.parse(localStorage.getItem("Estacion"));
  const {push} = useHistory()
  const [formAccessAdmin, setFormAccessAdmin] = useState(false)
  const [options, setOptions] = useState("");


  // OTROS METODOS PAGOS
  const [isCuentasCobrar, setIsCuentasCobrar] = useState(false);

  const calcularPago = useCallback(() => {
    if (documentoDetalle.length === 0) return setDataPagoEfectuado(dataInitial);
    const montoIngresado = documentoDetalle
      .map((el) => parseFloat(el.MONTO_PAGADO))
      .reduce((prev, curr) => parseFloat(prev) + parseFloat(curr), 0);
    setDataPagoEfectuado({
      MONTO_INGRESADO: montoIngresado,
      MONTO_RESTANTE:
        precioPedido.TOTAL - montoIngresado > 0
          ? (precioPedido.TOTAL - montoIngresado).toFixed(2)
          : 0,
      VUELTO:
        montoIngresado > precioPedido.TOTAL
          ? Math.abs(montoIngresado - precioPedido.TOTAL).toFixed(2)
          : 0,
    });
  }, [documentoDetalle, precioPedido.TOTAL]);

  const saveTarjeta = (data) => {
    if (parseFloat(data.MONTO_PAGADO) === 0) return setTipoPago(null);
    data.TIPO_PAGO = tipoPago;
    data.MODO_PAGO = pagoEfectuado || 0;
    data.ID_TIPO_CANCELACION = idTipoCancelacion;
    setDocumentoDetalle([...documentoDetalle, data]);
    setTipoPago(null);
    setIdTipoCancelacion(null)
  };

  const getDocumentoDetalle = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 370,
      params: { ID_PEDIDO: dataCabecera.ID_PEDIDO },
      fnOk: (resp) => {
        let arrDocDetalle =
          resp.dataObject && resp.dataObject.DOCUMENTO_DETALLE
            ? JSON.parse(resp.dataObject.DOCUMENTO_DETALLE)
            : [];
        setDataCliente({
          ID_CLIENTE: resp.dataObject?.ID_CLIENTE,
          NOMBRE: resp.dataObject?.NOMBRE_CLIENTE,
        });
        setDataProcesoPago(resp.dataObject);
        setTipoDocumentos(JSON.parse(resp.dataObject?.TIPO_DOCUMENTOS || "[]"));
        setTipoEmision(
          resp.dataObject && resp.dataObject.TIPO_EMISION === "BOLETA"
            ? 1
            : resp.dataObject &&
              resp.dataObject.TIPO_EMISION === "BOLETA CON DNI"
            ? 2
            : resp.dataObject && resp.dataObject.TIPO_EMISION === "FACTURA"
            ? 3
            : 1
        );
        setDocumentoDetalle([...arrDocDetalle]);
        setIsCuentasCobrar(resp.dataObject?.FLG_CUENTAS_COBRAR)
        setLoader(false);
      },
      fnError: (err) => {
        console.log(err);
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  };

  let dataFactura = {
    Comprobante: {
      $: {
        xmlns: "http://facele.pe/docele/schemas/v11/Comprobante",
      },
      cpe: {
        tipoComprobante: "03",
        serie: "B001",
        correlativo: "100001",
        emisor: {
          ruc: "20601122406",
          razonSocial: "FACELE S.A.C.",
          codigoEstablecimientoSUNAT: "0000",
          domicilioFiscal: {
            ubigeo: "150101",
            direccionCompleta: "Las Orquideas 585",
            urbanizacion: " ",
            provincia: "LIMA",
            departamento: "LIMA",
            distrito: "San Isidro",
          },
        },
        adquiriente: {
          tipoIdentificacion: 1,
          numeroIdentificacion: "12345678",
          nombre: "NombreApellido",
          direccionFisica:
            "AV. LOS LAURELES MZA. A LOTE. 9 P.J. 3 DE OCTUBRE LIMA - LIMA - CHACLAC",
        },
        condiciones: {
          fechaEmision: "2019-01-01",
          moneda: "PEN",
        },
        detalle: {
          unidadMedida: "NIU",
          cantidadUnidades: "1",
          descripcion: "Chaqueta CAFE cuero swit",
          valorUnitario: "100.00",
          precioUnitario: "118.00",
          IgvMonto: "18.00",
          IgvTipo: "10",
          valorItem: "100.00",
        },
        totales: {
          subTotal: "100.00",
          valorOperacionesExportadas: "0.00",
          valorOperacionesGravadas: "100.00",
          valorOperacionesExoneradas: "0.00",
          valorOperacionesInafectas: "0.00",
          sumatoriaImpuesto: [
            {
              $: {
                tipo: "IGV",
              },
              montoBase: "100.00",
              factor: "0.18",
              valor: "18.00",
            },
            {
              $: {
                tipo: "ISC",
              },
              montoBase: "100.00",
              factor: "0.05",
              valor: "5.00",
            },
          ],
          propina: "10.00",
          importeTotal: "123.00",
        },
        referencias: {
          ordenCompra: {
            $: {
              serie: "G015",
            },
            _: 10,
          },
        },
        observacionAdicional: {
          nombre: "DIRSUCURSL",
          contenido: "SUCURSAL",
        },
      },
    },
  };

  // const convertJsonToXml = () => {
  //   LoadUtil.requestApi({
  //     url: EnvConstants.GET_FW_URL_CONVERT_XML(),
  //     method: "POST",
  //     params: dataFactura,
  //     fnOk: (resp) => {
  //       generarBoleta(resp);
  //     },
  //     fnError: (err) => {
  //       console.log(err);
  //     },
  //   });
  // };

  // const generarBoleta = (xml) => {
  //   LoadUtil.requestApi({
  //     url: EnvConstants.POST_URI_FALECE_DECLARAR(),
  //     method: "POST",
  //     params: {
  //       rucEmisor: "20601122406",
  //       tipoDocumento: "01",
  //       formato: "XMLv11",
  //       documento: xml,
  //     },
  //     fnOk: (resp) => {
  //       console.log(resp);
  //     },
  //     fnError: (err) => {
  //       console.log(err);
  //     },
  //   });
  // };

  const pagarPedido = () => {
    debugger;

    if (tipoEmision !== 1 && Object.entries(dataCliente).length === 0)
      return MessageUtil(
        "warning",
        "Advertencia!!",
        "No hay cliente ingresado"
      );
    if (dataPagoEfectuado.MONTO_INGRESADO < precioPedido.TOTAL)
      return MessageUtil(
        "warning",
        "Advertencia!!",
        "El dinero ingresado no es suficiente"
      );
    if (!tipoCambio)
      return MessageUtil(
        "warning",
        "Advertencia",
        "No se agregó tipo cambio"
      );
    if ([2,3].includes(tipoEmision) && !dataCliente.ID_CLIENTE)
      return MessageUtil(
        "warning",
        "Advertencia",
        "No se ha ingresado RUC o DNI del cliente"
      );

    let tipoDocumento =
      tipoEmision === 1 || tipoEmision === 2
        ? tipoDocumentos[1]
        : tipoEmision === 3
          ? tipoDocumentos[0]
          : null;
  
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 368,
      params: {
        CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
        CONCEPTO: "CONSUMO",
        ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
        TIPO_EMISION:
          tipoEmision === 1
            ? "BOLETA"
            : tipoEmision === 2
            ? "BOLETA CON DNI"
            : tipoEmision === 3
            ? "FACTURA"
            : "",
        MONTO_PAGAR: precioPedido.TOTAL,
        MONTO_INGRESADO: dataPagoEfectuado.MONTO_INGRESADO,
        DOCUMENTO_DETALLE: documentoDetalle,
        ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TIPO_CANCELACION: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TURNO: estacion.ID_TURNO,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        TIPO_CAMBIO: tipoCambio,
        ESTADO_FACTURACION: "Cancelado",
        FLG_CUENTAS_COBRAR: 0,
        FLG_CORTESIAS: 0,
        FLG_CUENTAS_CORRIENTES: 0,
      },
      fnOk: (resp) => {
        debugger;
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_URL_INVOICE() + 'Generar_Comprobante_Pago',
          queryId: 425,
          params: {
            ID_PEDIDO: dataCabecera.ID_PEDIDO,
            TIPO_EMISION: tipoEmision === 1 ? "BOLETA" : tipoEmision === 2? "BOLETA CON DNI" : tipoEmision === 3? "FACTURA" : "",
          },
          fnOk: (resp) => {
            console.log(resp)
            // setLoader(false);
            // redigirPedidoPagado()
          },
        });



        console.log(resp)
        setLoader(false);
        redigirPedidoPagado()
      },
    });
  };

  const pagarCuentasCobrar = () => {
    if (tipoEmision !== 1 && Object.entries(dataCliente).length === 0)
      return MessageUtil(
        "warning",
        "Advertencia!!",
        "No hay cliente ingresado"
      );
    if ([2,3].includes(tipoEmision) && !dataCliente.ID_CLIENTE)
      return MessageUtil(
        "warning",
        "Advertencia",
        "No se ha ingresado RUC o DNI del cliente"
      );

    let tipoDocumento =
      tipoEmision === 1 || tipoEmision === 2
        ? tipoDocumentos[1]
        : tipoEmision === 3
        ? tipoDocumentos[0]
        : null;

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 368,
      params: {
        CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
        CONCEPTO: "CONSUMO",
        ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
        TIPO_EMISION:
          tipoEmision === 1
            ? "BOLETA"
            : tipoEmision === 2
            ? "BOLETA CON DNI"
            : tipoEmision === 3
            ? "FACTURA"
            : "",
        MONTO_PAGAR: precioPedido.TOTAL,
        MONTO_INGRESADO: dataPagoEfectuado.MONTO_INGRESADO,
        DOCUMENTO_DETALLE: documentoDetalle,
        ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TIPO_CANCELACION: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TURNO: estacion.ID_TURNO,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        TIPO_CAMBIO: tipoCambio,
        ESTADO_FACTURACION: "Por Cobrar",
        FLG_CUENTAS_COBRAR: 1,
        FLG_CORTESIAS: 0,
        FLG_CUENTAS_CORRIENTES: 0,
      },
      fnOk: () => {
        setLoader(false);
        redigirPedidoPagado()
      },
    });
  }

  const pagarPedidoCortesias = () => {
    if ([2,3].includes(tipoEmision) && !dataCliente.ID_CLIENTE)
      return MessageUtil(
        "warning",
        "Advertencia",
        "No se ha ingresado RUC o DNI del cliente"
      );

    let tipoDocumento =
    tipoEmision === 1 || tipoEmision === 2
      ? tipoDocumentos[1]
      : tipoEmision === 3
      ? tipoDocumentos[0]
      : null;
      
/*
    console.log({
      CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
      CONCEPTO: "CONSUMO",
      ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
      TIPO_EMISION:
        tipoEmision === 1
          ? "BOLETA"
          : tipoEmision === 2
          ? "BOLETA CON DNI"
          : tipoEmision === 3
          ? "FACTURA"
          : "",
      MONTO_PAGAR: precioPedido.TOTAL,
      MONTO_INGRESADO: 0,
      DOCUMENTO_DETALLE: documentoDetalle,
      ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
      ID_TURNO: estacion.ID_TURNO,
      ID_ESTACION: estacion.ID_ESTACION,
      ID_TIENDA: estacion.ID_TIENDA,
      TIPO_CAMBIO: tipoCambio,
      ESTADO_FACTURACION: "Cancelado",
      FLG_CUENTAS_COBRAR: 0,
      FLG_CORTESIAS: 1,
      FLG_CUENTAS_CORRIENTES: 0
    })
*/
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 368,
      params: {
        CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
        CONCEPTO: "CONSUMO",
        ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
        TIPO_EMISION:
          tipoEmision === 1
            ? "BOLETA"
            : tipoEmision === 2
            ? "BOLETA CON DNI"
            : tipoEmision === 3
            ? "FACTURA"
            : "",
        MONTO_PAGAR: precioPedido.TOTAL,
        MONTO_INGRESADO: 0,
        DOCUMENTO_DETALLE: [],
        ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TURNO: estacion.ID_TURNO,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        TIPO_CAMBIO: tipoCambio,
        ESTADO_FACTURACION: "Cancelado",
        FLG_CUENTAS_COBRAR: 0,
        FLG_CORTESIAS: 1,
        FLG_CUENTAS_CORRIENTES: 0,
      },
      fnOk: () => {
        setLoader(false);
        redigirPedidoPagado()
      },
    });
  }

  const pagarCuentasCorrientes = (dataElementSelect) => {
    if ([2,3].includes(tipoEmision) && !dataCliente.ID_CLIENTE)
      return MessageUtil(
        "warning",
        "Advertencia",
        "No se ha ingresado RUC o DNI del cliente"
      );

    let tipoDocumento =
    tipoEmision === 1 || tipoEmision === 2
      ? tipoDocumentos[1]
      : tipoEmision === 3
      ? tipoDocumentos[0]
      : null;
/*
    console.log({
      CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
      CONCEPTO: "CONSUMO",
      ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
      ID_PEDIDO: dataCabecera.ID_PEDIDO,
      ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
      TIPO_EMISION:
        tipoEmision === 1
          ? "BOLETA"
          : tipoEmision === 2
          ? "BOLETA CON DNI"
          : tipoEmision === 3
          ? "FACTURA"
          : "",
      MONTO_PAGAR: precioPedido.TOTAL,
      MONTO_INGRESADO: 0,
      DOCUMENTO_DETALLE: documentoDetalle,
      ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
      ID_TURNO: estacion.ID_TURNO,
      ID_ESTACION: estacion.ID_ESTACION,
      ID_TIENDA: estacion.ID_TIENDA,
      TIPO_CAMBIO: tipoCambio,
      ESTADO_FACTURACION: "Cancelado",
      FLG_CUENTAS_COBRAR: 0,
      FLG_CORTESIAS: 0,
      FLG_CUENTAS_CORRIENTES: 1,
    })*/

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 368,
      params: {
        CODIGO: dataProcesoPago ? dataProcesoPago.CODIGO : null,
        CONCEPTO: "CONSUMO",
        ID_DOCUMENTO: dataProcesoPago ? dataProcesoPago.ID_DOCUMENTO : 0,
        ID_PEDIDO: dataCabecera.ID_PEDIDO,
        ID_CLIENTE: tipoEmision === 1 ? null : dataCliente.ID_CLIENTE,
        TIPO_EMISION:
          tipoEmision === 1
            ? "BOLETA"
            : tipoEmision === 2
            ? "BOLETA CON DNI"
            : tipoEmision === 3
            ? "FACTURA"
            : "",
        MONTO_PAGAR: precioPedido.TOTAL,
        MONTO_INGRESADO: 0,
        DOCUMENTO_DETALLE: [],
        ID_TIPO_DOCUMENTO: tipoDocumento.ID_TIPO_DOCUMENTO,
        ID_TURNO: estacion.ID_TURNO,
        ID_ESTACION: estacion.ID_ESTACION,
        ID_TIENDA: estacion.ID_TIENDA,
        TIPO_CAMBIO: tipoCambio,
        ESTADO_FACTURACION: "Cancelado",
        FLG_CUENTAS_COBRAR: 0,
        FLG_CORTESIAS: 0,
        FLG_CUENTAS_CORRIENTES: 1,
        ID_CLIENTE_LINEA_CREDITO: dataElementSelect.ID_CLIENTE
      },
      fnOk: () => {
        setLoader(false);
        redigirPedidoPagado()
      },
    });
  }

  const eliminarDocumentoDetalle = (id, value) => {
    if (value) {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 371,
        params: { ID_DOCUMENTO_DETALLE: id },
        fnOk: (resp) => {
          const arrDocDetalle = documentoDetalle.filter((el, index) => el.ID_DOCUMENTO_DETALLE !== id);
          setDocumentoDetalle(arrDocDetalle)
          setLoader(false);
        },
        fnError: (err) => {
          console.log(err);
        },
      });
    } else {
      const arrDocDetalle = documentoDetalle.filter((el, index) => index !== id);
      setDocumentoDetalle(arrDocDetalle)
    }
  };

  const accesoPagar = (options) => {
    if (options === "Cuentas Corrientes") {
      setOpenModalCuentasCorrientes(true);
      openOptionsAdmin({})
    } else if (options === "Cortesias") {
      setOpenModalCortesias(true);
      openOptionsAdmin({})
    } else if (options === "Cuentas por Cobrar") {
      setIsCuentasCobrar("Cuentas por Cobrar");
      openOptionsAdmin({})
    }
  }

  useEffect(() => {
    calcularPago();
  }, [calcularPago, documentoDetalle]);

  useEffect(() => {
    calcularPago();
    getDocumentoDetalle();
    setTipoCambio(dataCabecera?.TIPO_CAMBIO); // VALIDACION TIPO CAMBIO
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCabecera]);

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
          <ButtonGroup
            variant="contained"
            aria-label="outlined primary button group"
            sx={{
              width: "100%",
              textAlign: "center",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
              <Controls.ButtonComponent
                title="BOLETA"
                className={
                  tipoEmision === 1 ? "button-secondary" : "button-light-blue"
                }
                size={"medium"}
                sx={{ width: "100%" }}
                onClick={() => setTipoEmision(1)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
              <Controls.ButtonComponent
                title="BOLETA CON DNI"
                className={
                  tipoEmision === 2 ? "button-secondary" : "button-light-blue"
                }
                size={"medium"}
                sx={{ width: "100%" }}
                onClick={() => setTipoEmision(2)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
              <Controls.ButtonComponent
                title="FACTURA"
                className={
                  tipoEmision === 3 ? "button-secondary" : "button-light-blue"
                }
                size={"medium"}
                sx={{ width: "100%" }}
                onClick={() => setTipoEmision(3)}
              />
            </Grid>
          </ButtonGroup>

          <Controls.InputSearchComponent
            label="Ingresa Nombre o DNI de cliente"
            name="TEXTO_BUSQUEDA"
            icon={ICON.SEARCH}
            value={tipoEmision === 1 ? "varios" : dataCliente.NOMBRE}
            onClick={() =>
              isSave
                ? false
                : tipoEmision !== 1 && setOpenModalSearchCliente(true)
            }
            disabled={isSave ? true : false}
          />

          {/* value={form.TEXTO_BUSQUEDA} */}

          <Grid container>
            <Grid item xs={6}>
              <Button
                sx={{ width: "100%", border: "1px solid #ccc" }}
                className="button-blue"
              >
                EFECTIVO
              </Button>

              <Stack direction="row" flexWrap="wrap" sx={{ height: "119px" }}>
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalDinero(true);
                    setTipoPago("EFECTIVO");
                    setPagoEfectuado("EFECTIVO");
                  }}
                >
                  SOLES
                </Button>
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalDineroDolar(true);
                    setTipoPago("DOLARES");
                    setPagoEfectuado("EFECTIVO");
                  }}
                >
                  DÓLARES
                </Button>
                <Button
                  disabled={isCuentasCobrar ? true : documentoDetalle.length > 0 ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    if (!isAdmin) {
                      setOptions("Cortesias")
                      setFormAccessAdmin(true)
                      return
                    }

                    setOpenModalCortesias(true);
                  }}
                >
                  CORTESÍAS
                </Button>
                <Button
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                  }}
                  onClick={() => {
                    setPagoEfectuado("OTROS");
                    setOpenModal(true);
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
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalTarjeta(true);
                    setTipoPago("VISA");
                    setPagoEfectuado("TARJETA");
                  }}
                >
                  <img src={TarjetaVisa} alt="" />
                </Button>
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalTarjeta(true);
                    setTipoPago("American Express");
                    setPagoEfectuado("TARJETA");
                  }}
                >
                  <img src={TarjetaAmericanExpress} alt="" />
                </Button>
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalTarjeta(true);
                    setTipoPago("MasterCard");
                    setPagoEfectuado("TARJETA");
                  }}
                >
                  <img src={TarjetaMasterCard} alt="" />
                </Button>
                <Button
                  disabled={isCuentasCobrar ? true : false}
                  sx={{
                    width: "50%",
                    outline: "1px solid #ccc",
                    filter: isCuentasCobrar ? "grayscale(1)" : "none",
                  }}
                  onClick={() => {
                    setOpenModalTarjeta(true);
                    setTipoPago("Diners Club");
                    setPagoEfectuado("TARJETA");
                  }}
                >
                  <img src={TarjetaDinersClub} alt="" />
                </Button>
              </Stack>
            </Grid>
          </Grid>

          {/* METODOS DE PAGOS */}
          <Stack
            direction="column"
            spacing={2}
            sx={{ height: "180px", overflow: "auto" }}
            className="scrollbar-box"
          >
            {documentoDetalle &&
              documentoDetalle.length > 0 &&
              documentoDetalle.map((el, index) => (
                <Paper key={index}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    spacing={2}
                  >
                    <Stack direction="row" spacing={2}>
                      <span>{ICON.PERSON}</span>
                      <Typography variant="subtitle1" component="div">
                        {el.TIPO_PAGO}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={2}>
                      <Typography variant="subtitle1" component="div">
                        S/{ComponentsUtil.formatMoney(el.MONTO_PAGADO)}
                      </Typography>
                      <Controls.ButtonIconComponent
                        icon={ICON.DELETE}
                        title="Eliminar"
                        onClick={() =>
                          eliminarDocumentoDetalle(
                            el.ID_DOCUMENTO_DETALLE || index,
                            el.ID_DOCUMENTO_DETALLE ? true : false
                          )
                        }
                      />
                    </Stack>
                  </Stack>
                </Paper>
              ))}
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            {isCuentasCobrar ? (
              <TableBody>
                <TableRow 
                  onClick={() => {
                    setPagoEfectuado("OTROS");
                    setOpenModal(true);
                  }}
                >
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="right"
                  >
                    SELECCIONAR OTRO MEDIO DE PAGO
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    <span>{ICON.KEY_RIGHT}</span>
                  </TableCell>
                </TableRow>

                <TableRow 
                  sx={{ background: "#070942" }}
                  onClick={pagarCuentasCobrar}
                >
                  <TableCell
                    sx={{
                      padding: "8px 10px",
                      border: "1px solid #ccc",
                      color: "#fff",
                    }}
                    align="right"
                  >
                    CUENTA POR COBRAR
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    <Stack
                      direction="row"
                      justifyContent="center"
                      spacing={2}
                      alignItems="center"
                      sx={{ color: "#fff" }}
                    >
                      <span>
                        S/{ComponentsUtil.formatMoney(precioPedido.TOTAL || 0)}
                      </span>
                      <span>{ICON.KEY_RIGHT}</span>
                    </Stack>
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody>
                <TableRow>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="right"
                  >
                    MONTO INGRESADO
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    S/
                    {ComponentsUtil.formatMoney(
                      dataPagoEfectuado.MONTO_INGRESADO
                    )}
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="right"
                  >
                    MONTO RESTANTE
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    S/
                    {ComponentsUtil.formatMoney(
                      dataPagoEfectuado.MONTO_RESTANTE || 0
                    )}
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="right"
                  >
                    VUELTO
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    S/
                    {ComponentsUtil.formatMoney(dataPagoEfectuado.VUELTO || 0)}
                  </TableCell>
                </TableRow>

                <TableRow sx={{ background: "#070942" }}
                onClick={pagarPedido}
                >
                  <TableCell
                    sx={{
                      padding: "8px 10px",
                      border: "1px solid #ccc",
                      color: "#fff",
                    }}
                    align="right"
                  >
                    PAGAR
                  </TableCell>
                  <TableCell
                    sx={{ padding: "8px 10px", border: "1px solid #ccc" }}
                    align="center"
                  >
                    <Stack
                      direction="row"
                      justifyContent="center"
                      spacing={2}
                      alignItems="center"
                      sx={{ color: "#fff" }}
                    >
                      <span>
                        S/{ComponentsUtil.formatMoney(precioPedido.TOTAL || 0)}
                      </span>
                      <span>{ICON.KEY_RIGHT}</span>
                    </Stack>
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </Paper>

      {openModal && (
        <ModalCancelarProductos
          openModal={openModal}
          setOpenModal={setOpenModal}
          setOpenModalTarjeta={setOpenModalTarjeta}
          setTipoPago={setTipoPago}
          setIsCuentasCobrar={setIsCuentasCobrar}
          documentoDetalle={documentoDetalle}
          setIdTipoCancelacion={setIdTipoCancelacion}
          setFormAccessAdmin={setFormAccessAdmin}
          setOpenModalCuentasCorrientes={setOpenModalCuentasCorrientes}
          setOptions={setOptions}
        />
      )}

      {openModalCortesias && (
        <ModalCortesias
          openModal={openModalCortesias}
          setOpenModal={setOpenModalCortesias}
          setOpenModalTarjeta={setOpenModalTarjeta}
          setTipoPago={setTipoPago}
          saveTarjeta={saveTarjeta}
          pagarPedidoCortesias={pagarPedidoCortesias}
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

      {openModalDineroDolar && (
        <ModalDineroDolar
          openModal={openModalDineroDolar}
          setOpenModal={setOpenModalDineroDolar}
          saveTarjeta={saveTarjeta}
          tipoCambio={tipoCambio}
        />
      )}

      {openModalTarjeta && (
        <ModalTarjeta
          openModal={openModalTarjeta}
          setOpenModal={setOpenModalTarjeta}
          saveTarjeta={saveTarjeta}
        />
      )}

      {openModalSearchCliente && (
        <ModalSearchCliente
          openModal={openModalSearchCliente}
          setOpenModal={setOpenModalSearchCliente}
          data={dataCliente}
          setData={setDataCliente}
        />
      )}

      {openModalCuentasCorrientes && (
        <ModalCuentasCorrientes
          openModal={openModalCuentasCorrientes}
          setOpenModal={setOpenModalCuentasCorrientes}
          data={dataCliente}
          setData={setDataCliente}
          precioPedido={precioPedido}
          pagarCuentasCorrientes={pagarCuentasCorrientes}
        />
      )}

      <AccesoAdminModal openModal={formAccessAdmin} setOpenModal={setFormAccessAdmin} options={{ option: options }} callback={accesoPagar} />
    </Grid>
  );
}

const ModalSearchCliente = ({
  openModal,
  setOpenModal,
  setData,
  data,
  ModalSavePedido,
}) => {
  const dataInitial = { SEARCH: "" };
  const [openModalDireccion, setOpenModalDireccion] = useState(null);
  const { setLoader } = useContext(Context);
  const [clientes, setClientes] = useState([]);
  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
  } = useFormTeclado(dataInitial, true, {
    name: "[data-cliente]",
    table: useRef(null),
  });

  const searchClientes = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 326,
      params: { ...dataForm },
      fnOk: (resp) => {
        setClientes(resp.dataList);
        setLoader(false);
        resetNameInput();
      },
    });
  };

  const handleClickSelect = () => {
    if (!dataElementSelect || !(dataElementSelect instanceof Object))
      return setData({});
    setOpenModal(false);
    let { NOMBRE, DIRECCION, ID_CLIENTE } = dataElementSelect;
    setData({
      ...data,
      NOMBRE,
      DIRECCION,
      ID_CLIENTE,
    });
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={7}>
          <h2 style={{ textAlign: "center" }}>
            INGRESA NOMBRE O DNI DE CLIENTE
          </h2>
          <Controls.InputSearchComponent
            label="Ingrese el texto aquí"
            name="SEARCH"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={searchClientes}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 180 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {clientes && clientes.length !== 0 ? (
                  clientes.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px 0", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el);
                          if (document.querySelector(`[data-cliente][style]`)) {
                            document
                              .querySelector(`[data-cliente][style]`)
                              .removeAttribute("style");
                          }
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          className={
                            dataElementSelect &&
                            dataElementSelect.ID_CLIENTE === el.ID_CLIENTE
                              ? "card-azul"
                              : ""
                          }
                          alignItems="center"
                          spacing={3}
                          data-cliente={JSON.stringify(el)}
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <Box>
                            <Box>{el.NOMBRE}</Box>
                          </Box>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell sx={{ padding: "15px 0", position: "relative" }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={3}
                        data-cliente
                        sx={{
                          padding: "5px 15px",
                          border: "solid 1px #ccc",
                          borderRadius: "5px",
                          position: "relative",
                          zIndex: "100",
                          background: "#FFF",
                        }}
                      >
                        <Box>
                          <Box>USUARIO NO ENCONTRADO</Box>
                        </Box>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={3}
                          className="elemento-no-afectado"
                        >
                          <Controls.ButtonComponent
                            icon={ICON.ADD}
                            title="AÑADIR CLIENTE"
                            className="button-secondary"
                            onClick={() => setOpenModalDireccion(true)}
                          />
                        </Stack>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )}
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
              onClick={handleClickSelect}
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

      {openModalDireccion && (
        <ModalAñadirCliente
          openModal={openModalDireccion}
          setOpenModal={setOpenModalDireccion}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalCancelarProductos = ({
  openModal,
  setOpenModal,
  setOpenModalTarjeta,
  setTipoPago,
  setIsCuentasCobrar,
  documentoDetalle,
  setIdTipoCancelacion,
  setFormAccessAdmin,
  setOpenModalCuentasCorrientes,
  setOptions
}) => {
  const [form] = useState({ SEARCH: "" });
  const {setLoader} = useContext(Context);
  const [data, setData] = useState([]);
  const { isAdmin } = useAdminContext();

  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
    handleClickCard
  } = useFormTeclado(form, true, {
    name: "[data-cancelar]",
    table: useRef(null),
  });

  const obtenerTipoCancelacion = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 71,
      params: {
        ID_TIPO_FILTRO: 2,
        FLG_ESTADO: true,
        DESCRIPCION: dataForm.SEARCH,
      },
      fnOk: (resp) => {
        setLoader(false);
        setData(resp.dataList);
        resetNameInput()
      },
    });
  };

  const handleClickConfirmar = () => {    
    if (Object.entries(dataElementSelect).length === 0) return MessageUtil("warning", "Advertencia", "Todavia no se ha seleccionado un medio de pago")

    switch (dataElementSelect.DESCRIPCION) {
      case "Cuentas por Cobrar":
        if (!isAdmin) {
          setFormAccessAdmin(true)
          setOpenModal(false);
          setOptions("Cuentas por Cobrar")
          return
        }

        if (documentoDetalle.length > 0) {
          setOpenModal(false);
          return alert("Hay metodos de pagos agregados")
        }
        setIsCuentasCobrar(dataElementSelect.DESCRIPCION);
        setOpenModal(false);
        break;
      case "Cuentas Corrientes":
        if (!isAdmin) {
          setFormAccessAdmin(true)
          setOpenModal(false);
          setOptions("Cuentas Corrientes")
          return
        }

        if (documentoDetalle.length > 0) {
          setOpenModal(false);
          return alert("Hay metodos de pagos agregados")
        }
        setOpenModalCuentasCorrientes(true);
        setOpenModal(false);
        break;
      case "Efectivo":
        setIsCuentasCobrar(null);
        setOpenModal(false);
        break;
      default:
        setOpenModal(false);
        setTipoPago(dataElementSelect.DESCRIPCION);
        setOpenModalTarjeta(true);
        setIdTipoCancelacion(dataElementSelect.ID_TIPO_CANCELACION)
        setIsCuentasCobrar(null);
        break;
    }
  };

  useEffect(() => {
    obtenerTipoCancelacion();
  }, []);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>
            SELECCIONA EL TIPO DE CANCELACIÓN DE PRODUCTOS
          </h2>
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
          <TableContainer
            sx={{ height: 200 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {data &&
                  data.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "2px", position: "relative" }}
                        onClick={() => handleClickCard(el)}
                      >
                        <Box
                          data-cancelar={JSON.stringify(el)}
                          className={dataElementSelect && dataElementSelect === el ? "card-azul" : "" }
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

const ModalAñadirCliente = ({ openModal, setOpenModal }) => {
  const { setLoader } = useContext(Context);
  const dataCliente = {
    DNI: "",
    NOMBRE: "",
    LIST_DIRECCION: [
      {
        NOMBRE_DIRECCION: "",
        DIRECCION: "",
        DISTRITO: "",
        CIUDAD: "",
        ESTADO: true,
      },
    ],
    LIST_TELEFONO: [{ NOMBRE_TELEFONO: "", NUMERO_TELEFONO: "", ESTADO: true }],
  };
  const validate = (fieldValues = dataForm) => {
    let temp = { ...errors };
    if ("DNI" in fieldValues) {
      temp.DNI = fieldValues.DNI === "" ? "DNI de cliente es Requerido!" : "";
    }
    if ("NOMBRE" in fieldValues) {
      temp.NOMBRE =
        fieldValues.NOMBRE === "" ? "Nombre de cliente es Requerido!" : "";
    }

    setErrors({ ...temp });

    if (fieldValues === dataForm) {
      return Object.values(temp).every((x) => x === "");
    }
  };

  // const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const { data, setData, errors, setErrors, handleInputFormChange, resetForm } =
    useFormValidation(dataCliente);
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
  } = useFormTeclado(data);

  const handleFormDirecciones = (e, index) => {
    const list = [...data.LIST_DIRECCION];
    const { name, value, checked, type } = e?.target;
    list[index][name] = type == "checkbox" || type == "radio" ? checked : value;
    setData({ ...dataForm, LIST_DIRECCION: list });

    if (type === "radio") {
      dataForm.LIST_DIRECCION.forEach((el) => {
        el.ESTADO = false;
      });

      list[index][name] = !list[index][name];
      setData({ ...dataForm, LIST_DIRECCION: list });
    }
  };

  const handleFormTelefonos = (e, index) => {
    const list = [...data.LIST_TELEFONO];
    const { name, value, checked, type } = e?.target;
    list[index][name] = type == "checkbox" || type == "radio" ? checked : value;
    setData({ ...dataForm, LIST_TELEFONO: list });

    if (type === "radio") {
      dataForm.LIST_TELEFONO.forEach((el) => {
        el.ESTADO = false;
      });

      list[index][name] = !list[index][name];
      setData({ ...dataForm, LIST_TELEFONO: list });
    }
  };

  const addInputDynamic = (arr, name) => {
    setData({
      ...dataForm,
      [arr]: [...dataForm[arr], { ...dataCliente[arr][0], ESTADO: false }],
    });
  };

  useEffect(() => {
    setDataForm(data);
  }, [data, setDataForm]);

  //  --- PETICIONES

  const guardarDatosCliente = (e) => {
    e.preventDefault();
    if (validate()) {
      setLoader(true);
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 334,
        params: { ...dataForm },
        fnOk: (resp) => {
          const message = resp?.message;
          setLoader(false);
          MessageUtil("success", "En Hora buena!", message);
          setOpenModal(false);
        },
      });
    }
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <form onSubmit={guardarDatosCliente}>
        <Grid container spacing={2} direction="row" justifyContent="center">
          <Grid item xs={6}>
            <h2 style={{ textAlign: "center" }}>COMPLETA DATOS DE CLIENTE</h2>
          </Grid>

          <br />

          <Grid
            item
            xs={12}
            sx={{ height: 200, overflow: "auto" }}
            className="scrollbar-box"
          >
            <Grid container spacing={2} direction="column">
              <Grid item xs={12}>
                <Controls.InputComponent
                  name="DNI"
                  label="DNI DE CLIENTE"
                  onChange={handleInputFormChange}
                  onClick={() => handleInputTeclado("DNI")}
                  value={dataForm.DNI}
                  error={errors.DNI}
                />
              </Grid>

              <Grid item xs={12}>
                <Controls.InputComponent
                  name="NOMBRE"
                  label="NOMBRE Y APELLIDOS"
                  onChange={handleInputFormChange}
                  onClick={() => handleInputTeclado("NOMBRE")}
                  value={dataForm.NOMBRE}
                  error={errors.NOMBRE}
                />
              </Grid>

              <Grid item xs={12}>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  defaultValue="valor0"
                  name="radioButtonDireccion"
                  value=""
                >
                  <Grid container direction="column" spacing={2}>
                    {dataForm &&
                      dataForm.LIST_DIRECCION.map((el, index) => (
                        <React.Fragment key={index}>
                          <Grid item xs={12}>
                            <Stack direction="row" spacing={3}>
                              <Typography variant="h6" component="span">
                                DIRECCIÓN {index + 1}
                              </Typography>
                              <Radio
                                type="radio"
                                name="ESTADO"
                                checked={el.ESTADO}
                                onClick={(e) => handleFormDirecciones(e, index)}
                              />
                            </Stack>
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="NOMBRE_DIRECCION"
                              label="Nombre"
                              onChange={(e) => handleFormDirecciones(e, index)}
                              onClick={() =>
                                handleInputTeclado(
                                  "NOMBRE_DIRECCION",
                                  index,
                                  "LIST_DIRECCION"
                                )
                              }
                              value={el.NOMBRE_DIRECCION}
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="DIRECCION"
                              label="Dirección"
                              onChange={(e) => handleFormDirecciones(e, index)}
                              onClick={() =>
                                handleInputTeclado(
                                  "DIRECCION",
                                  index,
                                  "LIST_DIRECCION"
                                )
                              }
                              value={el.DIRECCION}
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="DISTRITO"
                              label="Distrito"
                              onChange={(e) => handleFormDirecciones(e, index)}
                              onClick={() =>
                                handleInputTeclado(
                                  "DISTRITO",
                                  index,
                                  "LIST_DIRECCION"
                                )
                              }
                              value={el.DISTRITO}
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="CIUDAD"
                              label="Ciudad"
                              onChange={(e) => handleFormDirecciones(e, index)}
                              onClick={() =>
                                handleInputTeclado(
                                  "CIUDAD",
                                  index,
                                  "LIST_DIRECCION"
                                )
                              }
                              value={el.CIUDAD}
                            />
                          </Grid>
                        </React.Fragment>
                      ))}
                  </Grid>
                </RadioGroup>

                <br />
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Controls.ButtonComponent
                    icon={ICON.ADD}
                    title="DIRECCIÓN"
                    className="button-secondary"
                    onClick={() =>
                      addInputDynamic("LIST_DIRECCION", "DIRECCION")
                    }
                  />
                </Box>
              </Grid>

              <Grid item xs={12}>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  defaultValue="valor0"
                  name="radioButtonDireccion"
                >
                  <Grid container direction="column" spacing={2}>
                    {dataForm &&
                      dataForm.LIST_TELEFONO.map((el, index) => (
                        <React.Fragment key={index}>
                          <Grid item xs={12}>
                            <Stack direction="row" spacing={3}>
                              <Typography variant="h6" component="span">
                                TELÉFONO {index + 1}
                              </Typography>
                              <Radio
                                name="ESTADO"
                                type="radio"
                                checked={el.ESTADO}
                                onClick={(e) => handleFormTelefonos(e, index)}
                              />
                            </Stack>
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="NOMBRE_TELEFONO"
                              label="Nombre"
                              onChange={(e) => handleFormTelefonos(e, index)}
                              value={el.NOMBRE_TELEFONO}
                              onClick={() =>
                                setNameInputFocus({
                                  input: "NOMBRE_TELEFONO",
                                  index,
                                  list: "LIST_TELEFONO",
                                })
                              }
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <Controls.InputComponent
                              required
                              name="NUMERO_TELEFONO"
                              label="Teléfono"
                              onChange={(e) => handleFormTelefonos(e, index)}
                              value={el.NUMERO_TELEFONO}
                              onClick={() =>
                                setNameInputFocus({
                                  input: "NUMERO_TELEFONO",
                                  index,
                                  list: "LIST_TELEFONO",
                                })
                              }
                            />
                          </Grid>
                        </React.Fragment>
                      ))}
                  </Grid>
                </RadioGroup>

                <br />
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Controls.ButtonComponent
                    icon={ICON.ADD}
                    title="TELEFONO"
                    className="button-secondary"
                    onClick={() => addInputDynamic("LIST_TELEFONO", "TELEFONO")}
                  />
                </Box>
              </Grid>
            </Grid>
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
                type="submit"
                className={"button-principal"}
              />
            </Stack>
          </Grid>
        </Grid>
      </form>

      {nameInputFocus && (
        <TecladoAlfanumerico
          nameInputFocus={nameInputFocus}
          setNameInputFocus={setNameInputFocus}
          form={dataForm}
          setForm={setDataForm}
          validate={validate}
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalCuentasCorrientes = ({openModal, setOpenModal, setData, data, precioPedido, pagarCuentasCorrientes}) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  const dataInitial = { SEARCH: "" };
  const [openModalDireccion, setOpenModalDireccion] = useState(null);
  const { setLoader } = useContext(Context);
  const [clientes, setClientes] = useState([]);

  const {
    nameInputFocus,
    setNameInputFocus,
    resetNameInput,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
  } = useFormTeclado(dataInitial, true, {
    name: "[data-cliente]",
    table: useRef(null),
  });

  const searchClientes = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 410,
      params: { ...dataForm },
      fnOk: (resp) => {
        setClientes(resp.dataList);
        setLoader(false);
        resetNameInput();
      },
    });
  };

  const handleClickSelect = () => {
    if (!dataElementSelect || !(dataElementSelect instanceof Object)) {
      return setData({});
    }

    if (dataElementSelect.LINEA_CREDITO <= precioPedido.TOTAL) {
      MessageUtil("warning", "Advertencia", "Tu linea de crédito no es suficiente");
      return;
    }

    setOpenModalSuccess(true)
  };

  const handleClickConfirmar = () => {
    pagarCuentasCorrientes(dataElementSelect)
    setOpenModalSuccess(false)
    setOpenModal(false)
  }

  useEffect(() => {
    searchClientes()
  }, [])

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={7}>
          <h2 style={{ textAlign: "center" }}>
            SELECCIONA LA CUENTA CORRIENTE
          </h2>
          <Controls.InputSearchComponent
            label="Ingrese el texto aquí"
            name="SEARCH"
            value={dataForm.SEARCH}
            icon={ICON.SEARCH}
            onClick={() => handleInputTeclado("SEARCH")}
            onClickIcon={searchClientes}
          />
        </Grid>

        <br />
        <br />

        <Grid item xs={12}>
          <TableContainer
            sx={{ height: 180 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {clientes && clientes.length !== 0 ? (
                  clientes.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px 0", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el);
                          if (document.querySelector(`[data-cliente][style]`)) {
                            document
                              .querySelector(`[data-cliente][style]`)
                              .removeAttribute("style");
                          }
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          className={
                            dataElementSelect &&
                            dataElementSelect.ID_CLIENTE === el.ID_CLIENTE
                              ? "card-azul"
                              : ""
                          }
                          alignItems="center"
                          spacing={3}
                          data-cliente={JSON.stringify(el)}
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <Box>
                            <Box>{el.NOMBRE}</Box>
                          </Box>
                          <Box>S/ {el.LINEA_CREDITO}</Box>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell sx={{ padding: "15px 0", position: "relative" }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={3}
                        data-cliente
                        sx={{
                          padding: "5px 15px",
                          border: "solid 1px #ccc",
                          borderRadius: "5px",
                          position: "relative",
                          zIndex: "100",
                          background: "#FFF",
                        }}
                      >
                        <Box>
                          <Box>CLIENTE NO ENCONTRADO</Box>
                        </Box>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )}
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
              onClick={handleClickSelect}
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

      {openModalDireccion && (
        <ModalAñadirCliente
          openModal={openModalDireccion}
          setOpenModal={setOpenModalDireccion}
        />
      )}

      {openModalSuccess && (
        <ModalSuccessOperacion
          openModal={openModalSuccess}
          setOpenModal={setOpenModalSuccess}
          callback={handleClickConfirmar}
          message="Consumo cargado con éxito"
        />
      )}
    </Controls.ModalComponent>
  );
}

const ModalCortesias = ({
  openModal,
  setOpenModal,
  setOpenModalTarjeta,
  setTipoPago,
  saveTarjeta,
  pagarPedidoCortesias,
  setIsCortesias
}) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);
  const { setLoader } = useContext(Context);
  const [dataCortesias, setDataCortesias] = useState([]);
  const [form] = useState({ SEARCH_CORTESIA: "" });
  const {
    nameInputFocus,
    setNameInputFocus,
    handleInputTeclado,
    dataForm,
    setDataForm,
    tableRef,
    nameElementsScroll,
    dataElementSelect,
    setDataElementSelect,
  } = useFormTeclado(form, true, {
    name: "[data-cortesia]",
    table: useRef(null),
  });

  const getCortesias = () => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 74,
      params: {
        DESCRIPCION: dataForm.SEARCH_CORTESIA,
        ID_TIPO_FILTRO: 2,
        FLG_ESTADO: 1,
      },
      fnOk: (resp) => {
        setDataCortesias(resp.dataList);
        setLoader(false);
      },
    });
  };

  const handleClickConfirmar = () => {
    setOpenModalSuccess(true)
  };

  useEffect(() => {
    getCortesias();
  }, []);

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
          <TableContainer
            sx={{ height: 190 }}
            ref={tableRef}
            className="scrollbar-box"
          >
            <Table>
              <TableBody>
                {dataCortesias &&
                  dataCortesias.map((el, index) => (
                    <TableRow key={index}>
                      <TableCell
                        sx={{ padding: "10px", position: "relative" }}
                        onClick={() => {
                          setDataElementSelect(el);
                          if (
                            document.querySelector(`[data-cortesia][style]`)
                          ) {
                            document
                              .querySelector(`[data-cortesia][style]`)
                              .removeAttribute("style");
                          }
                        }}
                      >
                        <Box
                          data-cortesia={JSON.stringify(el)}
                          className={
                            dataElementSelect && dataElementSelect === el
                              ? "card-azul"
                              : ""
                          }
                          sx={{
                            padding: "10px 15px",
                            border: "solid 1px #ccc",
                            borderRadius: "5px",
                            position: "relative",
                            zIndex: "100",
                          }}
                        >
                          <Typography variant="subtitle2" component="span">
                            {el.DESCRIPCION}
                          </Typography>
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

      {openModalSuccess && (
        <ModalSuccessOperacion
          openModal={openModalSuccess}
          setOpenModal={setOpenModalSuccess}
          callback={pagarPedidoCortesias}
          message="Operación realizada con éxito"
        />
      )}
    </Controls.ModalComponent>
  );
};

const ModalNombreCliente = ({ openModal, setOpenModal }) => {
  const [openModalSuccess, setOpenModalSuccess] = useState(null);

  const [form, setForm] = useState({ SEARCH_CANCELAR: "" }); // STATE DE INPUTS AL ESCRIBIR
  const [nameInputFocus, setNameInputFocus] = useState(null); // NAME DEL INPUT QUE ESTA EN FOCO
  const [openModalDatosCliente, setOpenModalDatosCliente] = useState(null);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth="lg"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <Grid item xs={6}>
          <h2 style={{ textAlign: "center" }}>
            INGRESA NOMBRE O DNI DE CLIENTE
          </h2>
          <Controls.InputSearchComponent
            label="Ingresa Nombre o DNI de Cliente"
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

      {openModalSuccess && (
        <ModalSuccessOperacion
          openModal={openModalSuccess}
          setOpenModal={setOpenModalSuccess}
          message="Operación realizada con éxito"
        />
      )}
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

        <Grid
          item
          xs={12}
          sx={{ height: "200px", overflow: "auto" }}
          className="scrollbar-box"
        >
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
            <Typography variant="subtitle1" component="b">
              DNI DEL CLIENTE
            </Typography>
            <Typography variant="subtitle2" component="div">
              {form.DNI}
            </Typography>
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
            <Typography variant="subtitle1" component="b">
              NOMBRES Y APELLIDOS
            </Typography>
            <Typography variant="subtitle2" component="div">
              Esre campo se cargará automáticamente
            </Typography>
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
                <Typography variant="subtitle1" component="b">
                  DIRECCION 1
                </Typography>
                <Typography variant="subtitle2" component="div">
                  Ingresa la dirección de Cliente
                </Typography>
              </Box>

              <Controls.ButtonComponent icon={ICON.ADD} title="DIRECCIÓN" />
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
                <Typography variant="subtitle1" component="b">
                  TELÉFONO 1
                </Typography>
                <Typography variant="subtitle2" component="div">
                  Ingresa el teléfono de Cliente
                </Typography>
              </Box>

              <Controls.ButtonComponent icon={ICON.ADD} title="TELÉFONO" />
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
};

const ModalSuccessOperacion = ({ openModal, setOpenModal, callback, message }) => {
  const handleClickContinuar = () => {
    setOpenModal(false);
    callback && callback();
  }
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => handleClickContinuar()}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }}>{message}</h3>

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
              onClick={() => handleClickContinuar()}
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
];

const ModalDinero = ({
  openModal,
  setOpenModal,
  type = "decimal",
  saveTarjeta,
}) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const [, setMonto] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("");

        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(1, unirTodosNumeros.split("").length - 2)
            .join("");
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(0, unirTodosNumeros.split("").length - 2)
            .join("");
        }

        let separarNumerosAfterPoint = unirTodosNumeros
          .split("")
          .slice(
            unirTodosNumeros.split("").length - 2,
            unirTodosNumeros.split("").length
          )
          .join("");
        let numeroFinal =
          separarNumerosBeforePoint + "." + separarNumerosAfterPoint;

        setEnteredNumber(numeroFinal);
      }
    }
  };

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1);
      setEnteredNumber(arrNumbers.join("") || "0");
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint =
        unirTodosNumeros
          .split("")
          .slice(0, longTotal - 3)
          .join("") || "0";

      let separarNumerosAfterPoint = unirTodosNumeros
        .split("")
        .slice(longTotal - 3, longTotal);
      separarNumerosAfterPoint.pop();
      let numeroFinal =
        separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");

      setEnteredNumber(numeroFinal);
    }
  };

  const closeModal = () => {
    setOpenModal(false);
  };

  const handleEnter = () => {
    setOpenModal(false);
    setMonto(enteredNumber);
    saveTarjeta({
      MONEDA: "SOLES",
      MONTO_PAGADO: enteredNumber,
      MONTO_PAGADO_2: enteredNumber,
    });
  };

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  }, [type]);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <div className="teclado__result">S/. {enteredNumber}</div>

      <div className="teclado__button-def">
        <div onClick={() => setEnteredNumber("10.00")}>S/. 10</div>
        <div onClick={() => setEnteredNumber("20.00")}>S/. 20</div>
        <div onClick={() => setEnteredNumber("50.00")}>S/. 50</div>
        <div onClick={() => setEnteredNumber("100.00")}>S/. 100</div>
      </div>

      <div className="tecladoNumerico">
        <div
          className="teclado__delete tecladoNumerico__button"
          onClick={handleDelete}
        >
          <span>{ICON.BACKSPACE}</span>
        </div>

        <div className="teclado__numeros__proceso_pago">
          {numbers &&
            numbers.map((el) => (
              <div
                key={`number_${el.value}`}
                onClick={() => actionTeclas(el.id, el.value)}
                className="tecladoNumerico__button"
              >
                {el.value}
              </div>
            ))}
        </div>

        <div
          className="teclado__enter tecladoNumerico__button"
          onClick={handleEnter}
        >
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  );
};

const ModalDineroDolar = ({
  openModal,
  setOpenModal,
  type = "decimal",
  saveTarjeta,
  tipoCambio,
}) => {
  const [enteredNumber, setEnteredNumber] = useState();
  const [, setMonto] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("");

        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(1, unirTodosNumeros.split("").length - 2)
            .join("");
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(0, unirTodosNumeros.split("").length - 2)
            .join("");
        }

        let separarNumerosAfterPoint = unirTodosNumeros
          .split("")
          .slice(
            unirTodosNumeros.split("").length - 2,
            unirTodosNumeros.split("").length
          )
          .join("");
        let numeroFinal =
          separarNumerosBeforePoint + "." + separarNumerosAfterPoint;

        setEnteredNumber(numeroFinal);
      }
    }
  };

  const handleDelete = () => {
    if (type === "number") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1);
      setEnteredNumber(arrNumbers.join("") || "0");
    }

    if (type === "decimal") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint =
        unirTodosNumeros
          .split("")
          .slice(0, longTotal - 3)
          .join("") || "0";

      let separarNumerosAfterPoint = unirTodosNumeros
        .split("")
        .slice(longTotal - 3, longTotal);
      separarNumerosAfterPoint.pop();
      let numeroFinal =
        separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");

      setEnteredNumber(numeroFinal);
    }
  };

  const closeModal = () => {
    setOpenModal(false);
  };

  const handleEnter = () => {
    if (!tipoCambio) {
      setOpenModal(false);
      return MessageUtil(
        "warning",
        "Advertencia!!",
        "No se agregó tipo cambio"
      );
    }

    let conversionSoles = enteredNumber * tipoCambio;
    setOpenModal(false);
    setMonto(conversionSoles);
    saveTarjeta({
      MONEDA: "DOLARES",
      MONTO_PAGADO: conversionSoles,
      MONTO_PAGADO_2: parseFloat(enteredNumber),
    });
  };

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  }, [type]);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Cantidad"}
    >
      <div className="teclado__result">$ {enteredNumber}</div>

      <div className="teclado__button-def">
        <div onClick={() => setEnteredNumber("10.00")}>$ 10</div>
        <div onClick={() => setEnteredNumber("20.00")}>$ 20</div>
        <div onClick={() => setEnteredNumber("50.00")}>$ 50</div>
        <div onClick={() => setEnteredNumber("100.00")}>$ 100</div>
      </div>

      <div className="tecladoNumerico">
        <div
          className="teclado__delete tecladoNumerico__button"
          onClick={handleDelete}
        >
          <span>{ICON.BACKSPACE}</span>
        </div>

        <div className="teclado__numeros__proceso_pago">
          {numbers &&
            numbers.map((el) => (
              <div
                key={`number_${el.value}`}
                onClick={() => actionTeclas(el.id, el.value)}
                className="tecladoNumerico__button"
              >
                {el.value}
              </div>
            ))}
        </div>

        <div
          className="teclado__enter tecladoNumerico__button"
          onClick={handleEnter}
        >
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  );
};

const ModalTarjeta = ({
  openModal,
  setOpenModal,
  type = "decimal",
  saveTarjeta,
}) => {
  const dataInitialTarjeta = {
    TARJETA: "",
    PROPINA: "0.00",
    MONEDA: "SOLES",
    MONTO_PAGADO: "",
    MONTO_PAGADO_2: "",
  };

  const [, setMonto] = useState();
  const [tipoPago, setTipoPago] = useState(1);
  const [nameInput, setNameInput] = useState("MONTO_PAGADO");

  const [form, setForm] = useState(dataInitialTarjeta);
  const [enteredNumber, setEnteredNumber] = useState();

  const actionTeclas = (value, number) => {
    if (value === "NUMBER") {
      if (type === "decimal" && nameInput !== "TARJETA") {
        const unirTodosNumeros = enteredNumber.split(".").join("") + number;
        let separarNumerosBeforePoint = unirTodosNumeros.split("");

        if (separarNumerosBeforePoint[0] === "0") {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(1, unirTodosNumeros.split("").length - 2)
            .join("");
        } else {
          separarNumerosBeforePoint = separarNumerosBeforePoint
            .slice(0, unirTodosNumeros.split("").length - 2)
            .join("");
        }

        let separarNumerosAfterPoint = unirTodosNumeros
          .split("")
          .slice(
            unirTodosNumeros.split("").length - 2,
            unirTodosNumeros.split("").length
          )
          .join("");
        let numeroFinal =
          separarNumerosBeforePoint + "." + separarNumerosAfterPoint;

        setEnteredNumber(numeroFinal);
      } else {
        let numeroEntero = enteredNumber || "";
        setEnteredNumber(numeroEntero.toString() + number);
      }
    }
  };

  const handleDelete = () => {
    if (type === "number" || nameInput === "TARJETA") {
      const arrNumbers = enteredNumber.toString().split("");
      arrNumbers.splice(-1, 1);
      setEnteredNumber(arrNumbers.join("") || "");
    }

    if (type === "decimal" && nameInput !== "TARJETA") {
      const unirTodosNumeros = enteredNumber.split(".").join("");
      let longTotal = unirTodosNumeros.split("").length;
      let separarNumerosBeforePoint =
        unirTodosNumeros
          .split("")
          .slice(0, longTotal - 3)
          .join("") || "0";

      let separarNumerosAfterPoint = unirTodosNumeros
        .split("")
        .slice(longTotal - 3, longTotal);
      separarNumerosAfterPoint.pop();
      let numeroFinal =
        separarNumerosBeforePoint + "." + separarNumerosAfterPoint.join("");

      setEnteredNumber(numeroFinal);
    }
  };

  const closeModal = () => {
    setOpenModal(false);
  };

  const handleEnter = () => {
    if (!form["MONTO_PAGADO"] || parseFloat(form["MONTO_PAGADO"]) === 0.0)
      return MessageUtil("warning", "Advertencia!!", "Ingresa MONTO");
    if (!form["TARJETA"] || parseInt(form["MONTO_PAGADO"]) === 0)
      return MessageUtil(
        "warning",
        "Advertencia!!",
        "Ingrese número de referencia"
      );
    setOpenModal(false);
    setMonto(enteredNumber);
    setForm({ ...form, MONTO_PAGADO_2: form.MONTO_PAGADO });
    saveTarjeta({ ...form, MONTO_PAGADO_2: form.MONTO_PAGADO });
    setForm(dataInitialTarjeta);
  };

  useEffect(() => {
    if (type === "decimal") {
      setEnteredNumber("0.00");
    }
  }, [type]);

  useEffect(() => {
    setForm({
      ...form,
      [nameInput]: enteredNumber,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enteredNumber]);

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={closeModal}
      maxWidth="xs"
      title={"Ingresa Monto"}
    >
      <Controls.InputComponent
        value={form.TARJETA}
        label="Ingresa referencia"
        onClick={() => {
          setTipoPago(null);
          setNameInput("TARJETA");
          setEnteredNumber(form["TARJETA"]);
        }}
      />

      <br />
      <br />

      <ButtonGroup
        variant="contained"
        aria-label="outlined primary button group"
        sx={{
          width: "100%",
          textAlign: "center",
          display: "flex",
          flexDirection: "row",
        }}
      >
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
          <Controls.ButtonComponent
            title="CONSUMO"
            className={
              tipoPago === 1 ? "button-secondary" : "button-light-blue"
            }
            size={"medium"}
            sx={{ width: "100%" }}
            onClick={() => {
              setTipoPago(1);
              setNameInput("MONTO_PAGADO");
              setEnteredNumber(form["MONTO_PAGADO"]);
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
          <Controls.ButtonComponent
            title="PROPINA"
            className={
              tipoPago === 2 ? "button-secondary" : "button-light-blue"
            }
            size={"medium"}
            sx={{ width: "100%" }}
            onClick={() => {
              setTipoPago(2);
              setNameInput("PROPINA");
              setEnteredNumber(form["PROPINA"]);
            }}
          />
        </Grid>
      </ButtonGroup>

      <div className="teclado__result" style={{ marginTop: "5px" }}>
        {nameInput === "TARJETA"
          ? "S/" + form["MONTO_PAGADO"]
          : tipoPago === 1
          ? "S/" + form["MONTO_PAGADO"]
          : "S/" + form["PROPINA"]}
      </div>

      <div className="teclado__button-def">
        <div
          onClick={() => nameInput !== "TARJETA" && setEnteredNumber("10.00")}
        >
          S/. 10
        </div>
        <div
          onClick={() => nameInput !== "TARJETA" && setEnteredNumber("20.00")}
        >
          S/. 20
        </div>
        <div
          onClick={() => nameInput !== "TARJETA" && setEnteredNumber("50.00")}
        >
          S/. 50
        </div>
        <div
          onClick={() => nameInput !== "TARJETA" && setEnteredNumber("100.00")}
        >
          S/. 100
        </div>
      </div>

      <div className="tecladoNumerico">
        <div
          className="teclado__delete tecladoNumerico__button"
          onClick={handleDelete}
        >
          <span>{ICON.BACKSPACE}</span>
        </div>

        <div className="teclado__numeros-proceso-pago teclado__numeros">
          {numbers &&
            numbers.map((el) => (
              <div
                key={`number_${el.value}`}
                onClick={() => actionTeclas(el.id, el.value)}
                className="tecladoNumerico__button"
              >
                {el.value}
              </div>
            ))}
        </div>

        <div
          className="teclado__enter tecladoNumerico__button"
          onClick={handleEnter}
        >
          <span>ENTER </span>
          <span>{ICON.ENTER}</span>
        </div>
      </div>
    </Controls.ModalComponent>
  );
};
