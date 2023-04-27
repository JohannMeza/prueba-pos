import React, { useState, useContext, useEffect } from "react";
import { Box, Grid, Stack } from "@mui/material";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import EmisionCredito from "../../components/EmisionCredito";
import RealizarPago from '../../components/RealizarPago';
import BoletaElectronica from '../../components/BoletaElectronica';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { useParams } from "react-router";
import { useHistory } from "react-router";
import { UrlUtil } from '../../../../util/UrlUtil';
import { MessageUtil } from "../../../../util/MessageUtil";
import { FooterComponent } from "./FooterComponent";
import { parse } from "date-fns";
import ProcesoPago from "../../components/ProcesoPago";

export default function EmitirNotaCreditoPage() {
  const { setLoader } = useContext(Context);
  const [documento, setDocumento] = useState({});
  const [metodoPago, setMetodoPago] = useState({});
  const [productos, setProductos] = useState([]);
  const [isSend, setIsSend] = useState(null);
  const [dataCabecera, setDataCabecera] = useState({})
  const [precioPedido, setPrecioPedido] = useState({ SUBTOTAL: 0, TOTAL: 0, IGV: 0 })
  const estacion = JSON.parse(localStorage.getItem("Estacion") || '{}')
  const [viewPedido, setViewPedido] = useState(false);
  const [viewEmisionCredito, setViewEmisionCredito] = useState(false);
  const [viewBoleta, setViewBoleta] = useState(false);
  // const { id } = useParams();
  const id = UrlUtil.getLastPath(window.location.pathname);
  const [isPagado, setIsPagado] = useState(true)
  const { push, goBack } = useHistory();
  const toggleDrawer = () => goBack();

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer}>  { ICON.BACK } </Box> 
      <Box sx={{ textTransform: "uppercase" }}>EMISION NOTA DE CRÉDITO</Box>
  </Stack>;

  const agregarModificadores = (productosAñadidos = productos) => {
    if (productosAñadidos && productosAñadidos.length !== 0) {
      let arrProducts = productosAñadidos;

      arrProducts.forEach(product => {
        if (product.MODIFICADORES_ADD) {
          product.MODIFICADORES = JSON.parse(product.MODIFICADORES_ADD)
          
          product.MODIFICADORES.forEach(modificador => {
            modificador.VARIANTES = JSON.parse(modificador.VARIANTES);
          })
        };
      })   
      setProductos([...arrProducts]) 
    }
  }

  const getDataCabecera = (ID_PEDIDO) => {
    setLoader(true)
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 351,
        params: { ID_PEDIDO },
        fnOk: (resp) => {
          let idTienda = estacion?.ID_TIENDA;
          setDataCabecera({ ...resp.dataObject, ID_TIENDA: idTienda });
          setPrecioPedido({ SUBTOTAL: resp.dataObject.SUB_TOTAL, TOTAL: resp.dataObject.TOTAL, IGV: resp.dataObject.IGV });
          getProductos(resp.dataObject.ID_CANAL_VENTA, ID_PEDIDO)
          // setViewBoleta(true);

          delete dataCabecera.PRODUCTOS
        },
        fnError: (err) => {
          console.log(err)
          setViewBoleta(true);
        }
    });  
  }

  const getDocumento = (ID_PEDIDO = id) => {
    if (!parseInt(ID_PEDIDO)) {
      setViewBoleta(false);
      setViewPedido(true);
      setViewEmisionCredito(true);
      return;
    };

    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 413,
      params: { ID_PEDIDO },
      fnOk: (resp) => {
        setLoader(false);
        let { dataObject } = resp;
        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message)
        }

        if (dataObject) {
          if (dataObject.ID_ESTADO === 3) {
            getDataCabecera(id);
            setViewPedido(true);
            setViewBoleta(true);
            setViewEmisionCredito(false);
          } else {
            setViewBoleta(false);
            setViewPedido(true);
            setViewEmisionCredito(true);
            searchNotaCredito(dataObject.NRO_DOCUMENTO, dataObject.ID_TIPO_DOCUMENTO)
          }
        }
      },
      fnError: (err) => {
        console.log(err)
        setLoader(false)
      }
    });  
  }

  const getProductos = (idCanalVenta = dataCabecera.ID_CANAL_VENTA, ID_PEDIDO) => {
    setLoader(true)
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 369,
      params: { ID_PEDIDO, ID_CANAL_VENTA: idCanalVenta },
      fnOk: (resp) => {
        setProductos(resp.dataList || [])
        resp.dataList && setIsSend(Array.from(resp.dataList, el => el.FLG_ENVIADO === true).includes(false) ? false : true)
        agregarModificadores(resp.dataList)
        setLoader(false)
      },
      fnError: (err) => {
        console.log(err)
      }
    });  
  }

  const searchNotaCredito = (NUMERACION, ID_TIPO_DOCUMENTO) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 401,
      params: {
        NUMERACION,
        ID_TIPO_DOCUMENTO
      },
      fnOk: (resp) => {   
        let { dataObject } = resp;
        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message)
        }
        
        if (dataObject) {
          let { DATA, METODO_PAGO } = dataObject
          setDocumento(JSON.parse(DATA));
          setMetodoPago(JSON.parse(METODO_PAGO));
          getDataCabecera(JSON.parse(DATA).ID_PEDIDO);
          setViewPedido(true);
        }
      }
    });
  };

  const redigirPedidoPagado = () => {
    setIsPagado(true)
    return MessageUtil("success","En Hora Buena","Se actualizó con éxito");
  }

  useEffect(() => {
    if (id === 'new') {
      setViewEmisionCredito(true);
    } else {
      getDocumento(id)
      
    }
  }, []);
  
  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1} justifyContent="center" alignContent="center">
        <Grid item xs={12} >
          <Stack direction="row" alignItems="stretch" justifyContent="center">
            {viewPedido ? (
              <RealizarPago 
                productos={productos}
                setProductos={setProductos}
                dataCabecera={dataCabecera}
                precioPedido={precioPedido}
                isSend={isSend}
                disabled={true}
                vistaNotaCredito={false}
              />
            ):(
              <Grid item xs={6} sx={{ height: "80vh" }}></Grid>
            )}
            {viewEmisionCredito &&
              <EmisionCredito 
              searchNotaCredito={searchNotaCredito}
              setViewPedido={setViewPedido}
              documento={documento}
              setDocumento={setDocumento}
              metodoPago={metodoPago}
              setMetodoPago={setMetodoPago}
              estacion={estacion}
              setViewEmisionCredito={setViewEmisionCredito}
              setViewBoleta={setViewBoleta}
            />}

            {(viewBoleta && Object.entries(dataCabecera || {}).length !== 0 && isPagado === true) &&
              <BoletaElectronica 
                setIsPagado={setIsPagado} 
                dataCabecera={dataCabecera} 
                isPagado={isPagado}
                eliminado={false}
                getDocumento={getDocumento} 
              />
            }

            {
              ((viewBoleta && Object.entries(dataCabecera || {}).length !== 0) && isPagado === false) &&
              <ProcesoPago 
                precioPedido={precioPedido}
                dataCabecera={dataCabecera}
                setIsPagado={setIsPagado}
                getDataCabecera={getDataCabecera}
                redigirPedidoPagado={redigirPedidoPagado}
              />
            }

            

            {/* {(viewBoleta && Object.entries(dataCabecera || {}).length !== 0) &&
              <BoletaElectronica 
                setIsPagado={setIsPagado} 
                dataCabecera={dataCabecera} 
                isPagado={isPagado}
                eliminado={true}
                getDocumento={getDocumento}
              />
            } */}

            {/* {viewBoleta ? (
              <EmisionCredito 
              searchNotaCredito={searchNotaCredito}
              documento={documento}
              metodoPago={metodoPago}
              estacion={estacion}
            />
            ) : (
              <BoletaElectronica setIsPagado={setIsPagado} dataCabecera={dataCabecera} isPagado={isPagado}/>
            )
            } */}
          </Stack>
        </Grid>
      </Grid>
    </IndexLayout>
  );
}
