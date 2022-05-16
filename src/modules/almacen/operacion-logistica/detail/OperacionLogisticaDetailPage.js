import React, { useEffect, useState, memo, useContext } from 'react';
import moment from 'moment';
import { FormControlLabel } from "@mui/material";
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import * as XLSX from "xlsx";
import Controls from '../../../../framework/components/Controls';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, TablePagination, Paper, Box, Typography, Switch, Radio} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import { DateUtil } from '../../../../util/DateUtil';
import OperacionLogisticaOCompraDetailPage from './OperacionLogisticaOCompraDetailPage';
import UseOperacionLogisticaAdminPage from '../admin/UseOperacionLogisticaAdminPage';
import OperacionLogisticaHistorialDetailPage from './OperacionLogisticaHistorialDetailPage';
import PersonIcon from '@mui/icons-material/Person';
import { makeStyles } from '@material-ui/core/styles';
import ConfirmComponent from './ConfirmComponent';
import { FileUtil } from '../../../../util/FileUtil';

const useStyles = makeStyles({
  container: {
    width: 150,
    display: "flex",
    flexDirection: "row",
    alignItems: "center"
  },
  input: {
    width: 110,
    height: 'max-content',
    marginRight: "4px"
  },
});

export const OperacionLogisticaDetailPage = memo(() => {
  const { 
    loadList, 
    listTipoDocumento, 
    listMonedas, 
    listProveedores, 
    listAreas,
    listProductos,
    loadAreasByTienda,
    loadProductosByTienda,
    subTotal,
    setSubTotal,
    igv,
    setIgv,
    granSubTotal,
    setGranSubTotal,
    percepcion,
    setPercepcion,
    total,
    setTotal,
    searchOrdenCompra,
    listOrdenCompra,
    listOrdenCompraDetalle,
    formulario,
    setFormulario,
    paginationOrdenCompra,
    listTipoIngreso,
    areaCentral
  } = UseOperacionLogisticaAdminPage()

  const { push } = useHistory();  
  const { setLoader } = useContext(Context);

  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const [ data, setData ] = useState(
    {
      ID_OPERACION_LOGISTICA: 0, 
      NUMERACION: '', 
      SERIE: '',
      ID_TIPO_DOCUMENTO: '',
      ID_MONEDA: '',
      ID_TIENDA: 0, 
      ID_PROVEEDOR: 0,
      ID_AREA: 0, 
      ID_ESTADO: 0, 
      ID_TIPO_INGRESO: 0,
      DETRACCION: false,
      FLG_ESTADO: true,
      USERNAME: '',
      FECHA_EMITIDO: DateUtil.getDateFormat(),
      FECHA_RECEPCIONADO: DateUtil.getDateFormat(),
      FECHA_PROCESADO: DateUtil.getDateFormat(),
      USUARIO: '', 
      OPERACION_LOGISTICA_DETALLE: [] 
  });
  const [ listTiendas, setListTiendas ] = useState([]);
  const [ newData, setNewData ] = useState({});
  const [ newDataBack, setNewDataBack ] = useState({});
  const [ newDataConfirm, setNewDataConfirm ] = useState(false);
  const [ productsTable, setProductsTable ] = useState([]);
  const [ productsTableBack, setProductsTableBack ] = useState([]);
  const [ listHistorialProducts, setListHistorialProducts ] = useState([]);
  const [ listHistorialOrdenProducts, setListHistorialOrdenProducts ] = useState([]);
  const [ prefijo, setPrefijo ] = useState('');
  const [ proveedorSelect, setProveedorSelect ] = useState(0);
  const [ resultProveedorSelect, setResultProveedorSelect ] = useState(null);
  const [ productoSelect, setProductoSelect ] = useState(0);
  const [ viewOrdenCompra, setViewOrdenCompra ] = useState(false);
  const [ viewHistorialIngreso, setViewHistorialIngreso ] = useState(false);
  const [ fechaEmitido, setFechaEmitido ] = useState(DateUtil.getDateFormat(data?.FECHA_EMITIDO));
  const [ idProductDetalle, setIdProductDetalle ] = useState([]);
  const [ editFechaEmitido, setEditFechaEmitido ] = useState(false);
  const [ disableInputs, setDisableInputs ] = useState(false);
  const [ sumaOrdenCompra, setSumaOrdenCompra ] = useState(0);
  const [ sumaPercepcionOrdenCompra, setSumaPercepcionOrdenCompra ] = useState(0);
  const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ backConfirm, setBackConfirm ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ confirmForm, setConfirmForm ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ formConfirm, setFormConfirm ] = useState({});

  const id = UrlUtil.getLastPath(window.location.pathname);

  const backUrl = () => push('/almacen/operacion-logistica/operacion-logistica-admin'); 

  const stockProducto = (ID_TIENDA, ID_AREA, ID_PRODUCTO, obj, edit = []) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 214,
      params: {ID_TIENDA, ID_AREA, ID_PRODUCTO},
      fnOk: (resp) => {
        console.log(resp);
        let stock = resp?.dataList === null ? 0 : resp?.dataList[0]?.STOCK_ACTUAL;
        let promedio = resp?.dataList === null ? 0 : resp?.dataList[0]?.PRECIO_PROMEDIO;

        if (edit?.length > 0) {
          const newProductsTable = []
          edit?.filter(el => {
            if (el?.ID_PRODUCTO === ID_PRODUCTO) {
              newProductsTable.push( {
                ...el,
                PRECIO_PROMEDIO: promedio,
                STOCK_ACTUAL: stock,
              })
            }
          })
          setProductsTable((preValue) => [...preValue, ...newProductsTable])
          setProductsTableBack((preValue) => [...preValue, ...newProductsTable])

        } else {
          setProductsTable(productsTable => [
            ...productsTable,
            {
              ID_PEDIDO_INTERNO_DETALLE: 0,
              ID_OPERACION_LOGISTICA_DETALLE: 0,
              ID_AREA: data?.ID_AREA,
              ID_PRODUCTO: obj.value,
              CODIGO_PRODUCTO: obj.CODIGO_PRODUCTO,
              NOMBRE_PRODUCTO: obj.label,
              STOCK_ACTUAL: stock,
              C_RECIBIDA: 0,
              U_INVENTARIO: obj.UNIDAD_MEDIDA,
              ID_UNIDAD_MEDIDA: obj.ID_UNIDAD_MEDIDA,
              UNIDAD_COSTO: obj.UNIDAD_MEDIDA_CONSUMO,
              PRECIO_UNITARIO: 0,
              APLICA_PERCEPCION: obj.APLICA_PERCEPCION,
              // ...(percepcion && {
              P_IMPUESTO2: obj.PORCENTAJE_PERCEPCION || 0,
              // }),
              M_IMPUESTO2: 0,
              IGV: 0,
              TOTAL: 0,
              OBSERVACION: '',
              ESTADO: true,
              VARIACION_MAX: obj?.VARIACION_MAX,
              VARIACION_MIN: obj?.VARIACION_MIN,
              PRECIO_PROMEDIO: promedio
            }
          ])
        }
      }
    });
  }

  const backPage = () => {
    if ((JSON.stringify(data) === JSON.stringify(newDataBack)) && (JSON.stringify(productsTable) === JSON.stringify(productsTableBack))) {
      push('/almacen/operacion-logistica/operacion-logistica-admin'); 
    } else {
      setBackConfirm({
        isOpen: true,
        title: '¿Desea Guardar los cambios antes de Salir?',
        subTitle: `# ${data?.CORRELATIVO || ""}`,
        onConfirm: () => { 
          save(data?.ID_ESTADO)
        },
        noConfirm: () => {
          push('/almacen/operacion-logistica/operacion-logistica-admin'); 
        }
      })
    }
  }

  const loadListOperacionLogistica = async (queryId, id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ID_OPERACION_LOGISTICA: (id === 'new' ? 0 : id),
      },
      fnOk: async (resp) => {
        const productTable = resp?.dataObject.OPERACION_LOGISTICA_DETALLE
        let idTienda = resp?.dataObject.OPERACION_LOGISTICA[0].ID_TIENDA;
        let idArea = resp?.dataObject.OPERACION_LOGISTICA[0].ID_AREA;
        
        loadAreasByTienda(idTienda);
        loadProductosByTienda(idTienda, idArea);
        setNewData(resp?.dataObject.OPERACION_LOGISTICA[0]);
        setProveedorSelect(resp?.dataObject.OPERACION_LOGISTICA[0]?.ID_PROVEEDOR)
        prices(resp?.dataObject.OPERACION_LOGISTICA_DETALLE)
        setDisableInputs(resp?.dataObject?.OPERACION_LOGISTICA_DETALLE?.length > 0 ? true : false);
        // setProductsTableBack(resp?.dataObject.OPERACION_LOGISTICA_DETALLE)
        setNewDataConfirm(id === 'new' ? false : true);
        for (let i = 0; i < productTable.length; i++) {
         await stockProducto(idTienda, idArea, productTable[i].ID_PRODUCTO, {}, productTable)
        }
      },
    });
  };

  const prices = (dataList) => {
    let subTotalO = 0;
    let percep = 0;
    let granSubTotalV = 0
    setSubTotal(0);
    setIgv(0);
    setGranSubTotal(0);
    setPercepcion(0);
    setTotal(0);
    dataList.map( t => {
      subTotalO += t.C_RECIBIDA * t.PRECIO_UNITARIO
      percep += t.M_IMPUESTO2
      granSubTotalV += t.TOTAL * 1.18
      setSubTotal( subTotal => (subTotal + t.TOTAL));
      setIgv( igv => (igv + t.TOTAL * 0.18));
      setGranSubTotal( granSubTotal => (granSubTotal + t.TOTAL * 1.18));
      setPercepcion(percepcion => (percepcion + percep))
      // setTotal(total => (total + ((subTotalO * 1.18) + percep)));
    })
    setTotal(total => (total + (granSubTotalV + percep)));
  }

  const handleClose = () => {
    setViewOrdenCompra(false);
    setViewHistorialIngreso(false);
    setListHistorialProducts([]);
    setListHistorialOrdenProducts([]);
  }

  const handleInputChanges = ({ target }) => {
    setData({...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});

    if(target.name == 'ID_TIPO_DOCUMENTO'){
      setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value === target.value)[0].PREFIJO)
    }

    if(target.name == 'ID_TIENDA'){
      loadAreasByTienda(target.value);
    }

    if(target.name == 'ID_AREA'){
      loadProductosByTienda(data.ID_TIENDA, target.value);
    }

    if(target.name == 'FECHA_EMITIDO') {

      if (target.value > DateUtil.getDateFormat('YYYY-MM-DD')) {
        setData({...data, FECHA_EMITIDO: DateUtil.getDateFormat('YYYY-MM-DD')})
        return MessageUtil("warning","Alerta", "La fecha Tiene que ser actual o anterior");
      }

      if (!isNaN(parseInt(id, 10))) {
        setFechaEmitido(DateUtil.momentToValueFormat(target.value,'YYYY-MM-DD'));
        setEditFechaEmitido(true);
      }
    }

    if(target.name == 'SERIE') {
      if (target.value.length > 5) {
        setData({...data, SERIE: data?.SERIE.slice(0,5)})
        return MessageUtil("warning","Alerta", "Serie solo puede contener un maximo de 5 caracteres");
      }
    }

    if(target.name == 'NUMERACION') {
      if (target.value.length > 9) {
        setData({...data, NUMERACION: data?.NUMERACION.slice(0,9)})
        return MessageUtil("warning","Alerta", "Numeracion solo puede contener unmaximo de 9 caracteres");
      }
    }
  }

  const handleDeleteTable = (id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_DELETE_BASE(),
      queryId: 175,
      params: { ID_OPERACION_LOGISTICA_DETALLE: id },
      fnOk: (resp) => {
        // let message = resp?.message;
      },
    });
  };

  const saveByEstados = (ID_ESTADO, formConfirm, validation = 0) => {
    idProductDetalle.map(id => handleDeleteTable(id));
    console.log({
      ...data, 
      ID_PROVEEDOR: proveedorSelect, 
      ID_AREA_CENTRAL: areaCentral,
      ...(isNaN(parseInt(id, 10)) && {
        FECHA_EMITIDO: `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}`
      }),
      ...(!isNaN(parseInt(id, 10)) && {
        FECHA_EMITIDO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_EMITIDO}`),
        FECHA_MODIFICACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`
      }),
      // FECHA_PRUEBA: moment().format(data?.FECHA_EMITIDO, 'YYYY-MM-DD, HH:mm:ss'),
      ID_USER: UserUtil.getUserId(), 
      ID_ESTADO,
      OPERACION_LOGISTICA_DETALLE: productsTable,
      SUBTOTAL: subTotal,
      IGV: igv,
      GRAN_SUBTOTAL: granSubTotal,
      TOTAL: total,
      FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
      ...(ID_ESTADO === 3 && {
        PASSWORD: formConfirm?.PASSWORD,
        VALIDATION: validation,
      }),
    })

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 171,
      params: {
        ...data,
        ID_PROVEEDOR: proveedorSelect, 
        ID_AREA_CENTRAL: areaCentral,
        ...(isNaN(parseInt(id, 10)) && {
          FECHA_EMITIDO: `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}`,
        }),
        ...(!isNaN(parseInt(id, 10)) && {
          FECHA_EMITIDO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_EMITIDO}`),
          FECHA_MODIFICACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`
        }),
        ID_USER: UserUtil.getUserId(), 
        ID_ESTADO,
        OPERACION_LOGISTICA_DETALLE: JSON.stringify(productsTable),
        SUBTOTAL: subTotal,
        IGV: igv,
        GRAN_SUBTOTAL: granSubTotal,
        TOTAL: total,
        FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
        ...(ID_ESTADO === 3 && {
          PASSWORD: formConfirm?.PASSWORD,
          VALIDATION: validation,
        }),
      },
      fnOk: (resp) => {
        let message = resp?.message;    
        if (ID_ESTADO === 3) {
          if(message !== null){
              MessageUtil('success','En Hora Buena', message);
              return backUrl();
          } else {
              let error = JSON.parse(resp?.error);
              return MessageUtil(error.type,error.title, error.message);
          }
        }                

        if(resp?.error){
            backUrl();
            return MessageUtil("error","Ocurrió un Error", message);
        } 
        else {
            backUrl();
            return MessageUtil("success","En Hora buena!", message);
        }
      }
    }); 
  }

  const save = (ID_ESTADO) => {
    if(!proveedorSelect){
      return MessageUtil("warning","Alerta", "Debe Seleccionar un Proveedor!");
    }

    if(data?.ID_TIENDA == 0){
      return MessageUtil("warning","Alerta", "Debe Seleccionar Tienda!");
    }

    if(data?.ID_AREA == 0){
      return MessageUtil("warning","Alerta", "Debe Seleccionar Área!");
    }

    const cant_detalle = productsTable?.length;

    if(ID_ESTADO == 1){

      if( cant_detalle == 0 ){
        return MessageUtil("warning","Alerta", "No es posible Guardar sin productos agregados!");
      }

      saveByEstados(ID_ESTADO);
    }

    if(ID_ESTADO == 2){
      // setConfirmDialog({
      //   isOpen: true,
      //   title: 'Desea Generar la Orden?',
      //   subTitle: `# ${data?.CORRELATIVO}`,
      //   onConfirm: () => { 
      //     saveByEstados(ID_ESTADO);
      //   }
      // })
      saveByEstados(ID_ESTADO);
    }

    if(ID_ESTADO == 3){
      let validation = false;
      let nombre = ''
      let fluctuacion = 0;
      
      productsTable?.forEach(product => {
        fluctuacion = product.VARIACION_MAX;
        let valor = product.PRECIO_PROMEDIO * ( 1 + product.VARIACION_MAX / 100);
        let precio = product.PRECIO_UNITARIO;
        if (precio > valor && fluctuacion > 0 && product.PRECIO_PROMEDIO > 0) {
          validation = true;
          nombre = product.NOMBRE_PRODUCTO;
          return ;
        }
      });

      if (!validation) {

        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 181,
          params: {
            ORDEN_COMPRA: JSON.stringify(productsTable),
          },
          fnOk: (resp) => {
            // MessageUtil("success","En Hora buena!", 'La Cantidad Pendiente a sido Actualizada');
          }
        }); 

        saveByEstados(ID_ESTADO);

      } else {
        setConfirmForm({
          isOpen: true,
          onConfirm: (formConfirm) => { 
            saveByEstados(ID_ESTADO, formConfirm, 1);

            LoadUtil.loadByQueryId({
              url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
              queryId: 181,
              params: {
                ORDEN_COMPRA: JSON.stringify(productsTable),
                ID_ESTADO,
                ID_USER: UserUtil.getUserId(), 
                VALIDATION: 1
              },
              fnOk: (resp) => {
              }
            }); 
          }
        })
      }
    }

    if(ID_ESTADO == 4){
      setConfirmDialog({
        isOpen: true,
        title: 'Desea Anular el Ingreso de Mercaderia?',
        subTitle: `# ${data?.CORRELATIVO}`,
        onConfirm: () => { 
          saveByEstados(ID_ESTADO);
        }
      })
    }

    if(ID_ESTADO == 5){
      saveByEstados(ID_ESTADO);
    }
  }

  const handleChangeFormConfirm = ({ target }) => {
    setFormConfirm({...formConfirm,[ target.name ]: target.value});        
  }

  const loadListTienda = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 22,
      fnOk: (resp) => {
        setListTiendas(resp.dataList);
        if (resp.dataList?.length === 1) {
          setData({...data, ID_TIENDA: resp.dataList[0].value})
        }
      }
    });  
  }

  let disable = data?.ID_ESTADO >= 3 ? true : false
  
  useEffect(() => {
    if (!(id === 'new')) {
      setData(newData);
      setNewDataBack(newData);
    }
  }, [newData]);
// }, [newDataConfirm]);
  
  useEffect(() => {
    loadListTienda()
    if (!(id === 'new')) {
      loadListOperacionLogistica(172, id);
    }
  }, []);

  useEffect(() => {
    let monedaSoles = listMonedas.filter(moneda => moneda.value === 115 ? moneda.value : null)[0]?.value
    if(id === 'new') {
      setData({...data, ID_MONEDA: monedaSoles})
    }
  }, [ listMonedas ])

  useEffect(() => {
    let tipoIngreso = listTipoIngreso.filter(tp => tp.value === 1 ? tp.value : null)[0]?.value
    setData({...data, ID_TIPO_INGRESO: tipoIngreso})
  }, [ listTipoIngreso ])

  useEffect(() => {
    if (!(id === 'new')) {
      if (listProveedores?.length > 0 && proveedorSelect != 0)
      setResultProveedorSelect(listProveedores.find( proveedor => proveedor.value == proveedorSelect));
    }
  }, [proveedorSelect, listProveedores])

  useEffect(() => {
    // if(!isNaN(parseInt(id, 10))) {
    if(!(id === 'new')) {
      setFechaEmitido(DateUtil.momentToValueFormat(data?.FECHA_EMITIDO,'YYYY-MM-DD'));
      setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value == data?.ID_TIPO_DOCUMENTO)[0]?.PREFIJO);
      // loadAreasByTienda(data?.ID_TIENDA);
      // loadProductosByTienda(data?.ID_TIENDA, data?.ID_AREA);
    }
  },[data?.ID_PROVEEDOR])
  
  return (
    <>
      <Grid container spacing={2} >
        {/**Datos del Documento de Ingreso */} 
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
            <React.Fragment>
              <Box >
                <Controls.Title>Datos del Documento de Ingreso</Controls.Title>
                <div className='div-header-new'>
                  <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data?.CORRELATIVO} </div>
                  <div className='div-new-update'> { data?.D_ESTADO || "NUEVO"} </div>
                </div>  
                <br/>    
                <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                    <Controls.SelectComponent label="Tipo documento" list={listTipoDocumento} name="ID_TIPO_DOCUMENTO" value={data?.ID_TIPO_DOCUMENTO || 0} onChange={handleInputChanges} disabled={disable || disableInputs} />
                  </Grid>  
                  <Grid item xs={12} sm={1} md={1} lg={1} xl={1} xxl={2}>
                    <Controls.InputComponent name="PREFIJO" onChange={handleInputChanges} value={prefijo || ''} disabled={true}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                    <Controls.InputComponent label="Serie" name="SERIE" onChange={handleInputChanges} value={data?.SERIE || ''} disabled={disable || disableInputs}/>
                  </Grid> 
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                    <Controls.InputComponent label="Numeracion" name="NUMERACION" onChange={handleInputChanges} value={data?.NUMERACION || ''}  disabled={disable || disableInputs} />
                  </Grid> 
                  <Grid item xs={12} sm={6} md={4} lg={1.5} xl={1.5} xxl={2}>
                    <Controls.SelectComponent label="Moneda" list={listMonedas} name="ID_MONEDA" value={data?.ID_MONEDA || 0} onChange={handleInputChanges}  disabled={disable || disableInputs}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={1} xl={1} xxl={2}>
                    <Controls.InputComponent label="T. Cambio" name="TIPO_CAMBIO" onChange={handleInputChanges} value={data?.TIPO_CAMBIO || 3.89} disabled={true}/>
                  </Grid>   
                  <Grid item xs={12} sm={6} md={4} lg={2} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Emitido el:" name="FECHA_EMITIDO" onChange={handleInputChanges} value={ !isNaN(parseInt(id, 10)) ? fechaEmitido : data?.FECHA_EMITIDO } disabled={disable}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Recepcionado el:" name="FECHA_RECEPCIONADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_RECEPCIONADO, 'YYYY-MM-DD') : data?.FECHA_RECEPCIONADO} disabled={disable}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Procesado el:" name="FECHA_PROCESADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_PROCESADO, 'YYYY-MM-DD') : data?.FECHA_PROCESADO} disabled={disable}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent label="Usuario que procesa" name="USUARIO" onChange={handleInputChanges} value={data?.USERNAME || ''} disabled={true}/>
                  </Grid> 
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2} display="flex" justifyContent="space-between" alignItems="center">
                    <FormControlLabel
                      label="DETRACCION:"
                      labelPlacement="start"
                      control={
                        <Switch
                          inputProps={{ "aria-label": "controlled" }}
                          name="DETRACCION"
                          checked={data?.DETRACCION}
                          onChange={handleInputChanges}
                          disabled={disable}
                        />
                      }
                    />
                    <span>{data?.DETRACCION ? "Activado" : "Desactivado"}</span>
                  </Grid>
                </Grid>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
        {/**Datos del Proveedor */} 
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px" }} >
            <React.Fragment>
              <Box>
                <Controls.Title>Datos del proveedor</Controls.Title>
                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                  <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                        <Controls.SearchComponent
                          label="Ingresa Proveedor"
                          list={listProveedores}
                          value={proveedorSelect}
                          onChange={(e, newva) => {
                            setProveedorSelect(e.target.value)
                            setResultProveedorSelect(listProveedores.find( proveedor => proveedor.value == e.target.value))
                          }}
                          disabled={disable || disableInputs}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
                        <Controls.InputComponent label="Codigo" name="CODIGO" value={resultProveedorSelect?.CODIGO || ''} disabled={true}/>
                      </Grid> 
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.InputComponent label="Ruc" name="RUC" value={resultProveedorSelect?.ID_TRIBUTARIO || ''} disabled={true}/>
                      </Grid> 
                    </Stack>                 
                  </Grid>              
                </Grid>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px"}} >
            <React.Fragment>
              <Box>
                <Controls.Title>Datos del Área</Controls.Title>
                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                  <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.SelectComponent label="Tienda" list={listTiendas} name="ID_TIENDA" onChange={handleInputChanges} value={data?.ID_TIENDA || 0} disabled={disable || disableInputs}/>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.SelectComponent label="Área" list={listAreas} name="ID_AREA" onChange={handleInputChanges} value={data?.ID_AREA} disabled={disable || disableInputs} />
                      </Grid>  
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.SelectComponent label="Tipo de ingreso" list={listTipoIngreso} name="ID_TIPO_INGRESO" onChange={handleInputChanges} value={data?.ID_TIPO_INGRESO} disabled={disable || disableInputs}/>
                      </Grid>
                    </Stack>                 
                  </Grid>              
                </Grid>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} >
          <TableProductos
            listProductos={listProductos}
            productoSelect={productoSelect}
            setProductoSelect={setProductoSelect}
            setViewOrdenCompra={setViewOrdenCompra}
            listAreas={listAreas}
            data={data}
            setData={setData}
            setConfirmDialog={setConfirmDialog}
            productsTable={productsTable}
            setProductsTable={setProductsTable}
            subTotal={subTotal}
            setSubTotal={setSubTotal}
            igv={igv}
            setIgv={setIgv}
            granSubTotal={granSubTotal}
            setGranSubTotal={setGranSubTotal}
            idProductDetalle={idProductDetalle}
            setIdProductDetalle={setIdProductDetalle}
            id={id}
            searchOrdenCompra={searchOrdenCompra}
            proveedorSelect={proveedorSelect}
            resultProveedorSelect={resultProveedorSelect}
            setViewHistorialIngreso={setViewHistorialIngreso}
            setListHistorialProducts={setListHistorialProducts}
            setListHistorialOrdenProducts={setListHistorialOrdenProducts}
            disable={disable}
            sumaOrdenCompra={sumaOrdenCompra}
            sumaPercepcionOrdenCompra={sumaPercepcionOrdenCompra}
            percepcion={percepcion}
            setPercepcion={setPercepcion}
            total={total}
            setTotal={setTotal}
            setDisableInputs={setDisableInputs}
            stockProducto={stockProducto}
            setLoader={setLoader}
            prices={prices}
            
            newData={newData}
            listMonedas={listMonedas}
            listTipoDocumento={listTipoDocumento}
            listTiendas={listTiendas}
            listProveedores={listProveedores}
          />
        </Grid>
      </Grid>
      <br/>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
            <React.Fragment>
              <Box >
                <AuditoriaComponent value={data}/>
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" >
                  {/* <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backUrl} /> */}
                  <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backPage} />
                  {(data.ID_ESTADO == 3) ? <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(4)} /> : null}
                  {(data.ID_ESTADO == 1) ? <Controls.ButtonComponent title="ELIMINAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(5)} /> : null}
                  {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1) ? <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={() => save(1)} /> : null}
                  {/* {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1 || data.ID_ESTADO == 2) ? <Controls.ButtonComponent title="GENERAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(2)} /> : null} */}
                  {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1) ? <Controls.ButtonComponent title="PROCESAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(3)} /> : null}
                </Stack>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
      </Grid>
      <Controls.FormConfirmComponent confirmForm={confirmForm} setConfirmForm={setConfirmForm} form={formConfirm}>                               
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>                           
            <React.Fragment>
              <Box >                                                                                                    
                <Grid container spacing={2} sx={{ paddingRight: 2}}>
                  <Grid item xs={12} sm={3} md={3} lg={3} xl={3} xxl={3}>
                    <PersonIcon style={{fontSize: '8.5rem'}}></PersonIcon>
                  </Grid>
                  <Grid item xs={12} sm={9} md={9} lg={9} xl={9} xxl={9}>
                    <Typography variant="subtitle2" gutterBottom  component="div">ESTE PROCEDIMIENTO REQUIERE VALIDAR TU IDENTIDAD</Typography>
                    <Controls.InputComponent type="password" name="PASSWORD" onChange={handleChangeFormConfirm} value={formConfirm.PASSWORD}/>
                  </Grid>
                </Grid>
              </Box>
            </React.Fragment>
          </Grid>
        </Grid>
      </Controls.FormConfirmComponent>
      <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>
      <ConfirmComponent confirmDialog={backConfirm} setConfirmDialog={setBackConfirm}/>
      {viewOrdenCompra &&
      <OperacionLogisticaOCompraDetailPage
        handleOpen={viewOrdenCompra}
        handleClose={handleClose}
        productoSelect={productoSelect}
        resultProveedorSelect={resultProveedorSelect}
        proveedorSelect={proveedorSelect}
        listOrdenCompra={listOrdenCompra}
        listOrdenCompraDetalle={listOrdenCompraDetalle}
        searchOrdenCompra={searchOrdenCompra}
        dataCabecera={data}
        listMonedas={listMonedas}
        formulario={formulario}
        setFormulario={setFormulario}
        paginationOrdenCompra={paginationOrdenCompra}
        productsTable={productsTable}
        setProductsTable={setProductsTable}
        setSumaOrdenCompra={setSumaOrdenCompra}
        setSumaPercepcionOrdenCompra={setSumaPercepcionOrdenCompra}
      />}
      {viewHistorialIngreso &&
      <OperacionLogisticaHistorialDetailPage
        handleOpen={viewHistorialIngreso}
        handleClose={handleClose}
        list={listHistorialProducts}
        listHistorialOrdenProducts={listHistorialOrdenProducts}
      />}
    </>
  )
});

const TableProductos = ({
  proveedorSelect,
  resultProveedorSelect,
  listProductos,
  productoSelect,
  setProductoSelect,
  setViewOrdenCompra,
  listAreas,
  data,
  setData,
  setConfirmDialog,
  productsTable,
  setProductsTable,
  subTotal,
  setSubTotal,
  igv,
  setIgv,
  granSubTotal,
  setGranSubTotal,
  percepcion,
  setPercepcion,
  total,
  setTotal,
  idProductDetalle,
  setIdProductDetalle,
  id,
  searchOrdenCompra,
  setViewHistorialIngreso,
  setListHistorialProducts,
  setListHistorialOrdenProducts,
  disable,
  sumaOrdenCompra,
  sumaPercepcionOrdenCompra,
  setDisableInputs,
  stockProducto,
  setLoader,
  prices
}) => {
const classes = useStyles();

const loadListHistorialProducts = (id) => {
  console.log(id);
  LoadUtil.loadByQueryId({
    url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    queryId: 186,
    params: {
      ID_PRODUCTO: id,
    },
    fnOk: (resp) => {
      console.log(resp);
      // setListHistorialProducts(resp.dataList);
      setListHistorialProducts(resp?.dataObject.HISTORIAL_INGRESO_PRODUCTO);
      setListHistorialOrdenProducts(resp?.dataObject.HISTORIAL_ORDEN_PRODUCTO);
    }
  });
};

// const stockProducto = (ID_TIENDA, ID_AREA, ID_PRODUCTO, obj) => {
//   LoadUtil.loadByQueryId({
//     url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
//     queryId: 214,
//     params: {ID_TIENDA, ID_AREA, ID_PRODUCTO},
//     fnOk: (resp) => {
//       let stock = resp.dataList == null ? 0 : resp.dataList[0].STOCK_ACTUAL;
//       let promedio = resp.dataList == null ? 0 : resp.dataList[0].PRECIO_PROMEDIO;
//       setProductsTable([
//         ...productsTable,
//         {
//           ID_OPERACION_LOGISTICA_DETALLE: 0,
//           ID_AREA: data?.ID_AREA,
//           ID_PRODUCTO: obj.value,
//           CODIGO_PRODUCTO: obj.CODIGO_PRODUCTO,
//           NOMBRE_PRODUCTO: obj.label,
//           STOCK_ACTUAL: stock,
//           C_RECIBIDA: 0,
//           U_INVENTARIO: obj.UNIDAD_MEDIDA,
//           ID_UNIDAD_MEDIDA: obj.ID_UNIDAD_MEDIDA,
//           UNIDAD_COSTO: obj.UNIDAD_COSTO,
//           PRECIO_UNITARIO: 0,
//           APLICA_PERCEPCION: obj.APLICA_PERCEPCION,
//           // ...(percepcion && {
//           P_IMPUESTO2: obj.PORCENTAJE_PERCEPCION || 0,
//           // }),
//           M_IMPUESTO2: 0,
//           IGV: 0,
//           TOTAL: 0,
//           OBSERVACION: '',
//           ESTADO: true,
//           VARIACION_MAX: obj?.VARIACION_MAX,
//           VARIACION_MIN: obj?.VARIACION_MIN,
//           PRECIO_PROMEDIO: promedio
//         }
//       ])
//     }
//   });
// }

const HeaderTableProducto = [
  { name: "CÓDIGO" },
  { name: "NOMBRE DE PRODUCTO" },
  { name: "C. RECIBIDA" },
  { name: "U. INVENTARIO" },
  { name: "PRECIO UNIT." },
  { name: "IGV" },
  { name: "PRECIO TOTAL" },
  { name: "ÁREA" },
  { name: "OBSERVACIÓN" },
  { name: "ACCIÓN" },
]

const loadFile = (evt) => {
  setLoader(true);
  const [file] = evt?.target?.files;
  const reader = new FileReader();

  reader.onload = (evt) => {
      const data_file = FileUtil.readExcelFile(evt.target.result);
      
      const array_data = data_file.map(x => {
        return {
          ...x,
          // C_RECIBIDA: parseFloat(x.C_RECIBIDA),  
          PRECIO_UNIT: parseFloat(x.PRECIO_UNIT),
          IGV: parseFloat(x.IGV),
          // PRECIO_TOTAL: parseFloat(x.PRECIO_TOTAL),
        }
      })
      console.log(array_data);

      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 252,
        params: {JSON_DATA: array_data, ID_TIENDA: data.ID_TIENDA, ID_AREA: data.ID_AREA},
        fnOk: async (resp) => {
          console.log(resp);
          const productTable = resp?.dataList
          // setProductsTable(resp.dataList);
          for (let i = 0; i < productTable.length; i++) {
            await stockProducto(data?.ID_TIENDA, data?.ID_AREA, productTable[i].ID_PRODUCTO, {}, productTable)
          }
          prices(resp.dataList)
          // setProductsTable(resp.dataList);
          setLoader(false);
        }
      });

  };
  reader.readAsBinaryString(file);
}

const deleteRow = (row) => {

  if (!isNaN(parseInt(id, 10))) {
    const delet = productsTable.filter((product) => product?.ID_PRODUCTO == row?.ID_PRODUCTO ? product : null)
    setIdProductDetalle(idProductDetalle => ([...idProductDetalle, delet[0]?.ID_OPERACION_LOGISTICA_DETALLE]))
  }

  setConfirmDialog({
    isOpen: true,
    title: 'Desea Eliminar esta línea?',
    subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
    onConfirm: () => { 
      setSubTotal(0);
      setIgv(0);
      setGranSubTotal(0);
      setPercepcion(0);
      setTotal(0);

      const list = productsTable.filter((product) => product?.ID_PRODUCTO !== row?.ID_PRODUCTO)

      list.map( t => {
        setSubTotal( subTotal => (subTotal + Number(t.TOTAL)));
        setIgv( igv => (igv + Number(t.TOTAL) * 0.18));
        setGranSubTotal( granSubTotal => (granSubTotal + Number(t.TOTAL) * 1.18));
        setPercepcion( percepcion => (percepcion + Number(t.M_IMPUESTO2)));
        setTotal( total => (total + (Number(t.TOTAL * 1.18) + Number(t.M_IMPUESTO2))));
      })
      setProductsTable(list);
      setDisableInputs(list.length > 0 ? true : false)
    }
  })

}

const addProduct = () => {      
  if(productoSelect != 0){
    let existProduct = productsTable?.find((product) => product?.ID_PRODUCTO === productoSelect);
    const objArticulo = listProductos?.find(x => x.value == productoSelect);
    let percepcion = (resultProveedorSelect?.FLG_DETRACCION && objArticulo?.APLICA_PERCEPCION) ? true : false
    if (!existProduct) {
      stockProducto(data?.ID_TIENDA, data?.ID_AREA, objArticulo?.value, objArticulo);
      // setProductsTable([
      //   ...productsTable,
      //   {
      //     ID_OPERACION_LOGISTICA_DETALLE: 0,
      //     ID_AREA: data?.ID_AREA,
      //     ID_PRODUCTO: objArticulo.value,
      //     CODIGO_PRODUCTO: objArticulo.CODIGO_PRODUCTO,
      //     NOMBRE_PRODUCTO: objArticulo.label,
      //     C_RECIBIDA: 0,
      //     U_INVENTARIO: objArticulo.UNIDAD_MEDIDA,
      //     ID_UNIDAD_MEDIDA: objArticulo.ID_UNIDAD_MEDIDA,
      //     UNIDAD_COSTO: objArticulo.UNIDAD_COSTO,
      //     PRECIO_UNITARIO: 0,
      //     APLICA_PERCEPCION: objArticulo.APLICA_PERCEPCION,
      //     // ...(percepcion && {
      //     P_IMPUESTO2: objArticulo.PORCENTAJE_PERCEPCION || 0,
      //     // }),
      //     M_IMPUESTO2: 0,
      //     IGV: 0,
      //     TOTAL: 0,
      //     OBSERVACION: '',
      //     ESTADO: true,
      //     VARIACION_MAX: objArticulo?.VARIACION_MAX,
      //     VARIACION_MIN: objArticulo?.VARIACION_MIN,
      //   }
      // ])
      setDisableInputs(true)
      setProductoSelect(0);
    } else {
      MessageUtil(
        "warning",
        "Advertencia!",
        "El artículo ya se encuentra seleccionado."
      );
    }
  } else {
    MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
  }
}

// const handleInputTableChange = (e, index) => {
//   setSubTotal(0);
//   setIgv(0);
//   setGranSubTotal(0);
//   setPercepcion(0);
//   setTotal(0);
//   const list = [...productsTable];
//   const { name, value, type, checked } = e?.target;
//   if (name == 'C_RECIBIDA' || name == 'PRECIO_UNITARIO') {
//     // list[index][name] = Number(value).toFixed(3)
//     list[index][name] = value
//   }

//   if (name == 'ID_AREA' || name == 'OBSERVACION') {
//     list[index][name] = value;
//   }
//   // list[index][name] = (name == 'C_RECIBIDA' || name == 'PRECIO_UNITARIO') ? Number(value).toFixed(3) : value;
//   // list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
//   let igvRow = (list[index]['C_RECIBIDA'] * list[index]['PRECIO_UNITARIO']) * 0.18;
//   let totalRow = list[index]['C_RECIBIDA'] * list[index]['PRECIO_UNITARIO'];
//   let mImpuesto2 = (totalRow + igvRow) * (list[index]['P_IMPUESTO2'] / 100);
//   list[index]['IGV'] = igvRow;
//   list[index]['TOTAL'] = totalRow;
//   list[index]['M_IMPUESTO2'] = mImpuesto2;

//   list.map( t => {
//     setSubTotal( subTotal => (subTotal + t.TOTAL));
//     setIgv( igv => (igv + t.TOTAL * 0.18));
//     setGranSubTotal( granSubTotal => (granSubTotal + t.TOTAL * 1.18));
//     setPercepcion( percepcion => (percepcion + t.M_IMPUESTO2));
//     setTotal( total => (total + ((t.TOTAL * 1.18) + t.M_IMPUESTO2)));
//   })
//   setProductsTable(list)
// };

const handleInputTableChange = (e, index) => {
  setSubTotal(0);
  setIgv(0);
  setGranSubTotal(0);
  setPercepcion(0);
  setTotal(0);
  const list = [...productsTable];
  const { name, value, type, checked } = e?.target;
  if (name == 'C_RECIBIDA' || name == 'TOTAL') {
    list[index][name] = value
    // if (value.indexOf(".") == -1) {
    //   list[index][name] = list[index][name] + ".000"
      // console.log(list[index][name]);
    // }
    // if (list[index][name].indexOf(".") > 0) {
    //   index = list[index][name].indexOf(".")
    //   console.log("Ahi decimales");
    //   console.log(list[index][name].indexOf("."));
      
    //   console.log(list[index][name].slice(index, 3));
    // }
  }

  if (name == 'ID_AREA' || name == 'OBSERVACION') {
    list[index][name] = value;
  }

  list[index]['PRECIO_UNITARIO'] = list[index]['TOTAL'] / list[index]['C_RECIBIDA'];
  list[index]['IGV'] = list[index]['TOTAL'] * 0.18;
  let mImpuesto2 = (list[index]['TOTAL'] * 1.18) * (list[index]['P_IMPUESTO2'] / 100);
  list[index]['M_IMPUESTO2'] = mImpuesto2;

  list.map( t => {
    setSubTotal( subTotal => (subTotal + Number(t.TOTAL)));
    setIgv( igv => (igv + Number(t.TOTAL) * 0.18));
    setGranSubTotal( granSubTotal => (granSubTotal + Number(t.TOTAL) * 1.18));
    setPercepcion( percepcion => (percepcion + Number(t.M_IMPUESTO2)));
    setTotal( total => (total + (Number(t.TOTAL * 1.18) + Number(t.M_IMPUESTO2))));
  })
  setProductsTable(list)
};

useEffect(() => {
  let subTotalO = sumaOrdenCompra
  let percep = sumaPercepcionOrdenCompra
  setSubTotal(subTotal => (subTotal + subTotalO));
  setIgv(igv => (igv + (subTotalO * 0.18)));
  setGranSubTotal(granSubTotal => (granSubTotal + (subTotalO * 1.18)));
  setPercepcion(percepcion => (percepcion + percep))
  setTotal(total => (total + ((subTotalO * 1.18) + percep)));
}, [ sumaOrdenCompra ]);

return (
  <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px"}} >
    <React.Fragment>
      <Box>
        <Controls.Title>Carga de productos</Controls.Title>
        <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                <Controls.SearchComponent
                  label="Ingrese Producto"
                  list={listProductos || []}
                  value={productoSelect}
                  onChange={(e, newva) => {
                    setProductoSelect(e.target.value)
                  }}
                  disabled={disable}
                />
              </Grid>
              <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                <Stack direction="row" spacing={1} alignItems="start">
                  <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={addProduct} disabled={disable}/>
                  <Controls.ButtonComponent title="O. COMPRA" className="button-principal" icon={ICON.SEARCH} 
                    onClick={() => {
                      searchOrdenCompra(10, 0, proveedorSelect);
                      setViewOrdenCompra(proveedorSelect != 0 ? true : false);
                    }}
                    disabled={disable}

                  /> 
                  <Controls.FileComponent title="IMPORTAR" className="button-secondary" icon={ICON.UPLOAD} onChange={loadFile} disabled={(data.ID_TIENDA == 0 || data.ID_AREA == 0 || disable) ? true : false} />
                </Stack>
              </Grid>
            </Stack>                 
          </Grid>              
        </Grid>
      </Box>
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            {productsTable?.length > 0 &&
            <TableContainer component={Paper} style={{marginTop: "20px"}}>
              <Table size="small" >
                <TableHead className={"header-table"}>
                  <TableRow>
                    {
                      HeaderTableProducto?.map( head => ( <TableCell align="left" key={head.name}>{head.name}</TableCell> ))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productsTable?.length > 0 ? ( productsTable?.map((row, i) => (
                  <TableRow key={row?.ID_PRODUCTO}>
                    <TableCell align="left" >{row?.CODIGO_PRODUCTO}</TableCell>
                    {/* <TableCell align="left" >{`${row?.NOMBRE_PRODUCTO} - DISP. ${row?.STOCK_ACTUAL || 0} ${row?.U_INVENTARIO}`}</TableCell> */}
                    <TableCell align="left">{`${row?.NOMBRE_PRODUCTO}`}</TableCell>
                    <TableCell align="left">
                      <div className={classes.input}>
                        <Controls.InputComponent
                          type="number"
                          min="0"
                          name="C_RECIBIDA"
                          onChange={(e) => handleInputTableChange(e, i)}
                          value={`${ row?.C_RECIBIDA }`}
                          disabled={disable}
                        />
                      </div>
                    </TableCell>
                    <TableCell align="left" >{`${row?.U_INVENTARIO}`}</TableCell>
                    <TableCell align="left" >{row?.PRECIO_UNITARIO?.toFixed(3)}</TableCell>
                    <TableCell align="left" >{`${(row?.IGV)?.toFixed(3)}`}</TableCell>
                    <TableCell align="left">
                      <div className={classes.input}>
                        <Controls.InputComponent
                          type="number"
                          min="0"
                          name="TOTAL"
                          onChange={(e) => handleInputTableChange(e, i)}
                          value={`${row?.TOTAL}`}
                          disabled={disable}
                        />
                      </div>
                    </TableCell>
                    <TableCell align="left" >
                      <Controls.SelectComponent label="Área" list={listAreas} name="ID_AREA" onChange={(e) => handleInputTableChange(e, i)} value={row?.ID_AREA} disabled={disable} />
                    </TableCell>
                    <TableCell align="left" >
                      <Controls.InputComponent label="Observación" name="OBSERVACION" onChange={e => handleInputTableChange(e,i)} value={row?.OBSERVACION || ''} disabled={disable}/>
                    </TableCell>
                    <TableCell align="left" >
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonComponent title="HISTORIAL" className="button-secondary" icon={ICON.REPLAY} 
                          onClick={() => {
                            loadListHistorialProducts(row?.ID_PRODUCTO)
                            setViewHistorialIngreso(true);
                          }} 
                          disabled={disable}
                        />
                        <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} onClick={() => deleteRow(row)} disabled={disable}/>
                      </Stack>
                    </TableCell>
                  </TableRow>
                  ))) : (
                    <>
                    </>
                  )}
                </TableBody>
              </Table>
            </TableContainer>}
          </Grid>
        </Grid>
      </Box>
      <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
        {productsTable?.length > 0 ? (
        <Box my={6}>
          <Stack direction="row" spacing={4} alignItems="center" justifyContent="space-between" style={{width: "80%", marginLeft: "20%"}}>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="Subtotal" name="SUBTOTAL" value={subTotal.toFixed(3)} disabled={true}/>
            </Grid> 
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="IGV" name="IGV"  value={igv.toFixed(3)} disabled={true}/>
            </Grid> 
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="Gran Subtotal" name="GRAN_SUBTOTAL"  value={granSubTotal.toFixed(3)} disabled={true}/>
            </Grid> 
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="Percepción" name="PERCEPCION" value={percepcion.toFixed(3)} disabled={true}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="Total" name="TOTAL" value={total.toFixed(3)} disabled={true}/>
            </Grid>  
          </Stack>
        </Box>
        ) : (
        <></>
        )}
      </Grid>
    </React.Fragment>
  </Paper>
);
};

const AuditoriaComponent = memo(({value}) => {
    
  const [timer, setTimer] = useState('');
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    let counter;
    if (toggle) {
      counter = setInterval(() => setTimer(timer => timer = moment().format('DD/MM/YYYY hh:mm:ss a')), 1000);
    }
    return () => {
        clearInterval(counter);
    };
  }, [toggle]);

  return (
    <>    
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Creado por:</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1}>
          <h6 className='bg-base'>{value?.USERNAME || UserUtil.getUserAuth().username}</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6 className='h6-space'>Fecha Creación:</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
          <h6 className='bg-base'>{ (value?.FECHA_CREACION == undefined ||value?.FECHA_CREACION == null || value?.FECHA_CREACION == '') ? timer : value?.FECHA_CREADA }</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Fecha Modific:</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
          <h6 className='bg-base'>{value?.FECHA_MODIFICADA || ''}</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Modificado por:</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1} >
          <h6 className='bg-base'>{value?.USERNAME || ''}</h6>
        </Grid>
      </Grid>
    </Box>
    <br/>    
    </>    
  );
})
