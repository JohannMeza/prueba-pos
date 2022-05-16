import React, { useEffect, useState, memo, useContext } from 'react';
import moment from 'moment';
import { FormControlLabel } from "@mui/material";
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import Controls from '../../../../framework/components/Controls';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, TablePagination, Paper, Box, Typography, Switch, Radio } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import { DateUtil } from '../../../../util/DateUtil';
import DocumentosLogisticaDetailPage from './DocumentosLogisticaDetailPage';
import UseDocumentosAdminPage from '../admin/UseDocumentosAdminPage';
// import OperacionLogisticaHistorialDetailPage from './OperacionLogisticaHistorialDetailPage';
import PersonIcon from '@mui/icons-material/Person';
import { makeStyles } from '@material-ui/core/styles';
import TextField from '@mui/material/TextField';


const useStyles = makeStyles({
  container: {
      width: 150,
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
  },
  input: {
      width: 110,
      height: 'max-content',
      marginRight: "4px"
  },
  stylesTable: {
      padding: "4px",
      background: "#EBECFF",
      textAlign: "center"
  },
  inputMonto: {
      padding: "0px",
      background: "white",
  },
  monto: {
    background: "white",
  }
});

export const DocumentosDetailPage = memo(() => {
  const {
    listTipoDocumento,
    listMonedas,
    listProveedores,
    searchIngresoMercaderia,
    listTipoIngreso,
    ListIngresoMercaderiaCanje
  } = UseDocumentosAdminPage()

  const { push } = useHistory();
  //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
  const [data, setData] = useState(
      {
          ID_DOCUMENTO: 0,
          ID_ESTADO: 0,
          ID_MONEDA: '',
          ID_PROVEEDOR: 0,
          ID_TIENDA: 0,
          ID_TIPO_DOCUMENTO: '',
          RAZON_SOCIAL: '',
          NUMERACION: '',
          SERIE: '',
          DETRACCION: false,
          FLG_ESTADO: true,
          USERNAME: '',
          FECHA_EMITIDO: DateUtil.getDateFormat(),
          FECHA_RECEPCIONADO: DateUtil.getDateFormat(),
          FECHA_PROCESADO: DateUtil.getDateFormat(),
          USUARIO: '',
          CORRELATIVO: '',
          MONTO: 0.000,
          DOCUMENTO_DETALLE: []
      });
  const [listTiendas, setListTiendas] = useState([]);
  const [newData, setNewData] = useState({});
  const [newDataBack, setNewDataBack] = useState({});
  const [productsCanje, setProductsCanje] = useState([]);
  const [productsCanjeDetalle, setProductsCanjeDetalle] = useState([]);
  const [prefijo, setPrefijo] = useState('');
  const [proveedorSelect, setProveedorSelect] = useState(0);
  const [resultProveedorSelect, setResultProveedorSelect] = useState(null);
  const [viewIngresoMercaderia, setViewIngresoMercaderia] = useState(false);
  const [fechaEmitido, setFechaEmitido] = useState(DateUtil.getDateFormat(data?.FECHA_EMITIDO));
  const [editFechaEmitido, setEditFechaEmitido] = useState(false);
  const [disableInputs, setDisableInputs] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, title: '', subTitle: '' });
  const [canjeTotal, setCanjeTotal] = useState(0);
  const [seleccion, setSeleccion] = useState(false);
  const [ subTotal, setSubTotal ] = useState(0);
  const [ igv, setIgv ] = useState(0);
  const [ granSubTotal, setGranSubTotal ] = useState(0);
  const [ percepcion, setPercepcion ] = useState(0);
  const [ total, setTotal ] = useState(0);

  const id = UrlUtil.getLastPath(window.location.pathname);

  const backUrl = () => push('/almacen/documentos/documentos-admin');

  const backPage = () => {
      if ((JSON.stringify(data) === JSON.stringify(newDataBack))) {
          push('/almacen/documentos/documentos-admin');
      } else {
          setConfirmDialog({
              isOpen: true,
              title: '¿Desea Guardar los cambios antes de Salir?',
              subTitle: `# ${data?.CORRELATIVO || ""}`,
              onConfirm: () => {
                  push('/almacen/documentos/documentos-admin');
              }
          })
      }
  }

  const loadListDocumentos = async (queryId, id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ID_DOCUMENTO: (id === 'new' ? 0 : id),
      },
      fnOk: async (resp) => {
        console.log(resp)
        setNewData(resp?.dataObject.DOCUMENTO[0]);
        setProductsCanje(resp?.dataObject.DOCUMENTO_DETALLE);
        setProveedorSelect(resp?.dataObject.DOCUMENTO[0]?.ID_PROVEEDOR)
        totalTablaDetalles(resp?.dataObject.DOCUMENTO_DETALLE)
      },
    });
  };

  const loadListProductsCanje = async (queryId, id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        VALIDATION: 1,
        IDS: JSON.stringify(id),
      },
      fnOk: async (resp) => {
        console.log(resp)
        setSubTotal(0);
        setIgv(0);
        setPercepcion(0);
        setGranSubTotal(0);
        setTotal(0)
        let granSubtotalV = 0;
        let prodcutosDetalle = resp?.dataObject?.OPERACION_LOGISTICA_DETALLE;
        const newProducts = []
        const idProducts = []
         prodcutosDetalle.map(product => {
          if (!idProducts.includes(product.ID_PRODUCTO)) {
            idProducts.push(product.ID_PRODUCTO)
          }
        })

        idProducts.forEach(id => {
          let producto = {};
          let cantidad = 0;
          let precioUnitario = 0;
          let igv = 0;
          let precioTotal = 0;
          prodcutosDetalle.forEach(products => {
            if (products.ID_PRODUCTO === id) {
              producto = products
              cantidad += products.C_RECIBIDA; 
              precioUnitario += products.PRECIO_UNITARIO; 
              igv += products.IGV; 
              precioTotal += products.TOTAL; 
            }
          })
          newProducts.push(
            {
              ...producto, 
              C_RECIBIDA: cantidad, 
              PRECIO_UNITARIO: precioUnitario,
              IGV: igv,
              TOTAL: precioTotal
            })
        })

        newProducts.forEach(product => {
          granSubtotalV += product.TOTAL + product.IGV
          setSubTotal(subTotal => (subTotal + product.TOTAL));
          setIgv(igv => (igv + product.IGV));
          setPercepcion(percepcion => (percepcion + product.PERCEPCION));
        })
        setGranSubTotal(granSubTotal => (granSubTotal + granSubtotalV));
        setTotal(total => (total + canjeTotal));

        console.log(newProducts);
        setProductsCanjeDetalle(newProducts)
      },
    });
  };

  const totalTablaDetalles = (dataList) => {
    setCanjeTotal(0);
    dataList.map( document => {
      setCanjeTotal( canjeTotal => (canjeTotal + document.TOTAL));
    })
  }

  const handleClose = () => {
      setViewIngresoMercaderia(false);
  }

  const handleInputChanges = ({ target }) => {
      setData({ ...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value });

      if (target.name == 'ID_TIPO_DOCUMENTO') {
        setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value === target.value)[0].PREFIJO)
      }

      if (target.name == 'FECHA_EMITIDO') {

        if (target.value > DateUtil.getDateFormat('YYYY-MM-DD')) {
          setData({ ...data, FECHA_EMITIDO: DateUtil.getDateFormat('YYYY-MM-DD') })
          return MessageUtil("warning", "Alerta", "La fecha Tiene que ser actual o anterior");
        }

        if (!isNaN(parseInt(id, 10))) {
          setFechaEmitido(DateUtil.momentToValueFormat(target.value, 'YYYY-MM-DD'));
          setEditFechaEmitido(true);
        }
      }

      if (target.name == 'SERIE') {
        if (target.value.length > 5) {
          setData({ ...data, SERIE: data?.SERIE.slice(0, 5) })
          return MessageUtil("warning", "Alerta", "Serie solo puede contener un maximo de 5 caracteres");
        }
      }

      if (target.name == 'NUMERACION') {
        if (target.value.length > 9) {
          setData({ ...data, NUMERACION: data?.NUMERACION.slice(0, 9) })
          return MessageUtil("warning", "Alerta", "Numeracion solo puede contener unmaximo de 9 caracteres");
        }
      }
  }

  const saveByEstados = (ID_ESTADO, formConfirm, validation = 0) => {
    console.log({
      ...data,
      ID_PROVEEDOR: proveedorSelect,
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
      DOCUMENTO_DETALLE: productsCanje,
      FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
    })

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 260,
      params: {
          ...data,
          ID_PROVEEDOR: proveedorSelect,
          ...(isNaN(parseInt(id, 10)) && {
              FECHA_EMITIDO: `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}`,
          }),
          ...(!isNaN(parseInt(id, 10)) && {
              FECHA_EMITIDO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_EMITIDO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_EMITIDO}`),
              FECHA_MODIFICACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`
          }),
          ID_USER: UserUtil.getUserId(),
          ID_ESTADO,
          DOCUMENTO_DETALLE: JSON.stringify(productsCanje),
          FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
      },
      fnOk: (resp) => {
        let message = resp?.message;

        if (resp?.error) {
          backUrl();
          return MessageUtil("error", "Ocurrió un Error", message);
        }
        else {
          backUrl();
          return MessageUtil("success", "En Hora buena!", message);
        }
      }
    });
  }

  const save = (ID_ESTADO) => {
      if (!proveedorSelect) {
          return MessageUtil("warning", "Alerta", "Debe Seleccionar un Proveedor!");
      }

      if (data?.ID_TIENDA == 0) {
          return MessageUtil("warning", "Alerta", "Debe Seleccionar Tienda!");
      }

      // if (data?.ID_AREA == 0) {
      //     return MessageUtil("warning", "Alerta", "Debe Seleccionar Área!");
      // }

      const cant_detalle = productsCanje?.length;

      if (ID_ESTADO == 1) {
          saveByEstados(ID_ESTADO);
      }

      if (ID_ESTADO == 2) {
          saveByEstados(ID_ESTADO);
      }

  }

  const loadListTienda = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 22,
      fnOk: (resp) => {
        setListTiendas(resp.dataList);
        if (resp.dataList?.length === 1) {
          setData({ ...data, ID_TIENDA: resp.dataList[0].value })
        }
      }
    });
  }

  let disable = data?.ID_ESTADO == 1 ? true : false

  useEffect(() => {
      if (!(id === 'new')) {
          setData(newData);
          setNewDataBack(newData);
      }
  }, [newData]);

  useEffect(() => {
    loadListTienda()
    if (!(id === 'new')) {
      loadListDocumentos(261, id);
    }
  }, []);

  useEffect(() => {
      let monedaSoles = listMonedas.filter(moneda => moneda.value === 115 ? moneda.value : null)[0]?.value
      if (id === 'new') {
          setData({ ...data, ID_MONEDA: monedaSoles })
      }
  }, [listMonedas])

  useEffect(() => {
      let tipoIngreso = listTipoIngreso.filter(tp => tp.value === 1 ? tp.value : null)[0]?.value
      setData({ ...data, ID_TIPO_INGRESO: tipoIngreso })
  }, [listTipoIngreso])

  useEffect(() => {
    if (!(id === 'new')) {
      if (listProveedores?.length > 0 && proveedorSelect != 0)
      setResultProveedorSelect(listProveedores.find( proveedor => proveedor.value == proveedorSelect));
    }
  }, [proveedorSelect, listProveedores])

  useEffect(() => {
      if (!(id === 'new')) {
          setFechaEmitido(DateUtil.momentToValueFormat(data?.FECHA_EMITIDO, 'YYYY-MM-DD'));
          setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value == data?.ID_TIPO_DOCUMENTO)[0]?.PREFIJO);
      }
  }, [data?.ID_PROVEEDOR])

  useEffect(() => {
    let confirm = !(id === 'new') ? true : false

    if (productsCanje?.length > 0 && (seleccion || confirm)) {
      const ids = []
      productsCanje?.forEach(product => ids.push({ID_OPERACION_LOGISTICA: product?.ID_OPERACION_LOGISTICA}));
      console.log(ids);
      loadListProductsCanje(261, ids);
    }
    setSeleccion(false);
  }, [ productsCanje, seleccion ])
  

  return (
      <>
        <Grid container spacing={2} >
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
              <React.Fragment>
                <Box >
                  <Controls.Title>Datos del Documento de Ingreso</Controls.Title>
                  <div className='div-header-new'>
                      <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data?.CORRELATIVO} </div>
                      <div className='div-new-update'> {data?.D_ESTADO || "NUEVO"} </div>
                  </div>
                  <br />
                  <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                    <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.SelectComponent label="Tipo documento" list={listTipoDocumento} name="ID_TIPO_DOCUMENTO" value={data?.ID_TIPO_DOCUMENTO || 0} onChange={handleInputChanges} disabled={disable || disableInputs} />
                    </Grid>
                    <Grid item xs={12} sm={1} md={1} lg={1} xl={1} xxl={2}>
                      <Controls.InputComponent name="PREFIJO" onChange={handleInputChanges} value={prefijo || ''} disabled={true} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.InputComponent label="Serie" name="SERIE" onChange={handleInputChanges} value={data?.SERIE || ''} disabled={disable || disableInputs} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.InputComponent label="Numeracion" name="NUMERACION" onChange={handleInputChanges} value={data?.NUMERACION || ''} disabled={disable || disableInputs} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={1.5} xl={1.5} xxl={2}>
                      <Controls.SelectComponent label="Moneda" list={listMonedas} name="ID_MONEDA" value={data?.ID_MONEDA || 0} onChange={handleInputChanges} disabled={disable || disableInputs} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={1} xl={1} xxl={2}>
                      <Controls.InputComponent label="T. Cambio" name="TIPO_CAMBIO" onChange={handleInputChanges} value={data?.TIPO_CAMBIO || 3.89} disabled={true} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={2} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Emitido el:" name="FECHA_EMITIDO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? fechaEmitido : data?.FECHA_EMITIDO} disabled={disable} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Recepcionado el:" name="FECHA_RECEPCIONADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_RECEPCIONADO, 'YYYY-MM-DD') : data?.FECHA_RECEPCIONADO} disabled={disable} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Procesado el:" name="FECHA_PROCESADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_PROCESADO, 'YYYY-MM-DD') : data?.FECHA_PROCESADO} disabled={disable} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent label="Usuario que procesa" name="USUARIO" onChange={handleInputChanges} value={data?.USERNAME || ''} disabled={true} />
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
                              setResultProveedorSelect(listProveedores.find(proveedor => proveedor.value == e.target.value))
                            }}
                            disabled={disable || disableInputs}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
                          <Controls.InputComponent label="Codigo" name="CODIGO" value={resultProveedorSelect?.CODIGO || ''} disabled={true} />
                        </Grid>
                        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                          <Controls.InputComponent label="Ruc" name="RUC" value={resultProveedorSelect?.ID_TRIBUTARIO || ''} disabled={true} />
                        </Grid>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px" }} >
              <React.Fragment>
                <Box>
                  <Controls.Title>Datos de Tienda</Controls.Title>
                  <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                          <Controls.SelectComponent label="Tienda" list={listTiendas} name="ID_TIENDA" onChange={handleInputChanges} value={data?.ID_TIENDA || 0} disabled={disable || disableInputs} />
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
              proveedorSelect={proveedorSelect}
              setViewIngresoMercaderia={setViewIngresoMercaderia}
              data={data}
              searchIngresoMercaderia={searchIngresoMercaderia}
              disable={disable}
              handleInputChanges={handleInputChanges}
              productsCanje={productsCanje}
              canjeTotal={canjeTotal}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} >
            <TableProductosDetalles
              productsCanjeDetalle={productsCanjeDetalle}
              subTotal={subTotal}
              igv={igv}
              granSubTotal={granSubTotal}
              percepcion={percepcion}
              total={total}
            />
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
              <React.Fragment>
                <Box >
                  <AuditoriaComponent value={data} />
                  <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" >
                    <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backPage} />
                    {(data.ID_ESTADO == 1) ? <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(4)} /> : null}
                    {(data.ID_ESTADO == 0) ? <Controls.ButtonComponent title="CANJEAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(1)} /> : null}
                  </Stack>
                </Box>
              </React.Fragment>
            </Paper>
          </Grid>
        </Grid>
        <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog} />
        {viewIngresoMercaderia &&
          <DocumentosLogisticaDetailPage
            handleOpen={viewIngresoMercaderia}
            handleClose={handleClose}
            resultProveedorSelect={resultProveedorSelect}
            dataCabecera={data}
            listMonedas={listMonedas}
            ListIngresoMercaderiaCanje={ListIngresoMercaderiaCanje}
            canjeTotal={canjeTotal}
            setCanjeTotal={setCanjeTotal}
            productsCanje={productsCanje}
            setProductsCanje={setProductsCanje}
            setSeleccion={setSeleccion}
          />}
      </>
  )
});

const TableProductos = ({
  proveedorSelect,
  setViewIngresoMercaderia,
  data,
  searchIngresoMercaderia,
  disable,
  handleInputChanges,
  productsCanje,
  canjeTotal
}) => {
  const classes = useStyles();
  const [ cero, setCero ] = useState(0)

  const headTable = [
      { name: 'N° INGRESO DE INVENTARIO' },
      { name: 'VALOR' }
  ];

  const headTableMonto = [
      { name: 'MONTO DEL DOCUMENTO' },
  ];

  return (
      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px" }} >
        <React.Fragment>
          <Box>
            <Controls.Title>Documentos de Canje</Controls.Title>
            <Grid container spacing={40}>
              <Grid item xs={12} sm={6}>
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {
                          headTable?.map(head => (<TableCell align="left" key={head.name} className={classes.stylesTable}>{head.name}</TableCell>))
                        }
                        <TableCell align="center" className={classes.stylesTable}>
                          <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD}
                            onClick={() => {
                              searchIngresoMercaderia(10, 0, proveedorSelect, data?.ID_TIENDA, data?.ID_MONEDA);
                              setViewIngresoMercaderia(proveedorSelect != 0 && data?.ID_MONEDA != 0 && data?.ID_TIENDA != 0 ? true : false);
                            }}
                            disabled={proveedorSelect != 0 && data?.ID_MONEDA != 0 && data?.ID_TIENDA != 0 ? false : true}
                            // disabled={true}
                          />
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                    {(productsCanje?.length > 0) ? productsCanje.map((row, i) => (
                      <TableRow key={row?.ID_OPERACION_LOGISTICA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell align="left">{row?.CORRELATIVO}</TableCell>
                        <TableCell align="left">{row?.TOTAL?.toFixed(3)}</TableCell>
                        <TableCell align="left" ></TableCell>
                      </TableRow>
                    )) : <></>}
                    {productsCanje?.length > 0 &&
                      <TableRow>
                        <TableCell align="left" className={classes.stylesTable}>TOTAL</TableCell>
                        <TableCell align="left" className={classes.stylesTable}>{canjeTotal?.toFixed(3)}</TableCell>
                        <TableCell className={classes.stylesTable}></TableCell>
                      </TableRow>}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {
                          headTableMonto?.map(head => (<TableCell align="left" key={head.name} className={classes.stylesTable}>{head.name}</TableCell>))
                        }
                        <TableCell align="center" className={classes.stylesTable}>
                          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <Controls.InputComponent label="Monto" name="MONTO" onChange={handleInputChanges} value={data?.MONTO || 0} className={classes.monto} />
                          </Grid> 
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    {productsCanje?.length > 0 &&
                    <TableBody>
                      <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell align="left">MONTO DE INGRESOS</TableCell>
                        <TableCell align="left">{canjeTotal?.toFixed(3)}</TableCell>
                      </TableRow>
                      <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell align="left">RESTANTE</TableCell>
                        <TableCell align="left">{(data?.MONTO - canjeTotal) > 0 ? (data?.MONTO - canjeTotal).toFixed(3) : cero.toFixed(3)}</TableCell>
                      </TableRow>
                      <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell align="left">EXCEDENTE</TableCell>
                        <TableCell align="left">{(data?.MONTO - canjeTotal) < 0 ? (canjeTotal - data?.MONTO).toFixed(3) : cero.toFixed(3)}</TableCell>
                      </TableRow>
                    </TableBody>}
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
        </React.Fragment>
      </Paper>
  );
};

const TableProductosDetalles = ({ 
    productsCanjeDetalle,
    subTotal,
    igv,
    granSubTotal,
    percepcion,
    total
  }) => {

  const HeaderTableProducto = [
    { name: "CÓDIGO" },
    { name: "NOMBRE DE PRODUCTO" },
    { name: "C. RECIBIDA" },
    { name: "U. INVENTARIO" },
    { name: "PRECIO UNIT." },
    { name: "IGV" },
    { name: "PRECIO TOTAL" }
  ]

  return (
      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', marginTop: "10px" }} >
        <React.Fragment>
          <Box>
            <Controls.Title>Resumen de Productos</Controls.Title>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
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
                      {productsCanjeDetalle?.length > 0 ? ( productsCanjeDetalle?.map((row, i) => (
                      <TableRow key={row?.ID_PRODUCTO}>
                        <TableCell align="left" >{row?.CODIGO_PRODUCTO}</TableCell>
                        <TableCell align="left">{`${row?.NOMBRE_PRODUCTO}`}</TableCell>
                        <TableCell align="left">{`${row?.C_RECIBIDA}`}</TableCell>
                        <TableCell align="left" >{`${row?.U_INVENTARIO}`}</TableCell>
                        <TableCell align="left" >{row?.PRECIO_UNITARIO?.toFixed(3)}</TableCell>
                        <TableCell align="left" >{`${(row?.IGV)?.toFixed(3)}`}</TableCell>
                        <TableCell align="left" >{`${(row?.TOTAL)?.toFixed(3)}`}</TableCell>
                      </TableRow>
                      ))) : (
                        <>
                        </>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            {productsCanjeDetalle?.length > 0 ? (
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
}

const AuditoriaComponent = memo(({ value }) => {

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
                      <h6 className='bg-base'>{(value?.FECHA_CREACION == undefined || value?.FECHA_CREACION == null || value?.FECHA_CREACION == '') ? timer : value?.FECHA_CREADA}</h6>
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
          <br />
      </>
  );
})
