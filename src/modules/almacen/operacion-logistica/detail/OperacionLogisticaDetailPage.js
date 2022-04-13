import React, { useEffect, useState, memo, useContext } from 'react';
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
import { makeStyles } from '@material-ui/core/styles';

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
    listTiendas, 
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
    searchOrdenCompra,
    listOrdenCompra,
    listOrdenCompraDetalle,
    formulario,
    setFormulario,
    paginationOrdenCompra,
    listTipoIngreso,
    // data,
    // setData,
    // productsTable,
    // setProductsTable,
  } = UseOperacionLogisticaAdminPage()

  const { push } = useHistory();  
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
  const [ newData, setNewData ] = useState({});
  const [ newDataConfirm, setNewDataConfirm ] = useState(false);
  const [ productsTable, setProductsTable ] = useState([]);
  const [ listHistorialProducts, setListHistorialProducts ] = useState([]);
  const [ prefijo, setPrefijo ] = useState('');
  const [ proveedorSelect, setProveedorSelect ] = useState(0);
  const [ resultProveedorSelect, setResultProveedorSelect ] = useState(null);
  const [ productoSelect, setProductoSelect ] = useState(0);
  const [ viewOrdenCompra, setViewOrdenCompra ] = useState(false);
  const [ viewHistorialIngreso, setViewHistorialIngreso ] = useState(false);
  const [ fechaEmitido, setFechaEmitido ] = useState(DateUtil.getDateFormat(data?.FECHA_EMITIDO));
  const [ idProductDetalle, setIdProductDetalle ] = useState([]);
  const [ editFechaEmitido, setEditFechaEmitido ] = useState(false);
  const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });

  const id = UrlUtil.getLastPath(window.location.pathname);

  const backUrl = () => push('/almacen/operacion-logistica/operacion-logistica-admin'); 

  const loadListOperacionLogistica = (queryId, id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ID_OPERACION_LOGISTICA: (id === 'new' ? 0 : id),
      },
      fnOk: (resp) => {
        // console.log(resp?.dataObject.OPERACION_LOGISTICA);
        // console.log(resp?.dataObject.OPERACION_LOGISTICA_DETALLE);
        setNewData(resp?.dataObject.OPERACION_LOGISTICA[0]);
        setProductsTable(resp?.dataObject.OPERACION_LOGISTICA_DETALLE);
        prices(resp?.dataObject.OPERACION_LOGISTICA_DETALLE)
        setNewDataConfirm(id === 'new' ? false : true);
      },
    });
  };

  const prices = (dataList) => {
    setSubTotal(0);
    setIgv(0);
    setGranSubTotal(0);
    dataList.map( t => {
      setSubTotal( subTotal => (subTotal + t.TOTAL));
      setIgv( igv => (igv + t.TOTAL * 0.18));
      setGranSubTotal( granSubTotal => (granSubTotal + t.TOTAL * 1.18));
    })
  }

  const handleClose = () => {
    setViewOrdenCompra(false);
    setViewHistorialIngreso(false);
  }

  const handleInputChanges = ({ target }) => {
    setData({...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});

    if(target.name == 'ID_TIPO_DOCUMENTO'){
      setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value === target.value)[0].PREFIJO)
    }

    if(target.name == 'ID_TIENDA'){
      loadAreasByTienda(target.value);
      loadProductosByTienda(target.value);
    }

    if(target.name == 'FECHA_EMITIDO') {
      if (!isNaN(parseInt(id, 10))) {
        setFechaEmitido(DateUtil.momentToValueFormat(target.value,'YYYY-MM-DD'));
        setEditFechaEmitido(true);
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

  const saveByEstados = (ID_ESTADO) => {
    idProductDetalle.map(id => handleDeleteTable(id));
    console.log({
      ...data, 
      ID_PROVEEDOR: proveedorSelect, 
      ...(isNaN(parseInt(id, 10)) && {
        FECHA_EMITIDO: `${data?.FECHA_EMITIDO} ${DateUtil.getTime}`
      }),
      ...(!isNaN(parseInt(id, 10)) && {
        FECHA_EMITIDO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_EMITIDO} ${DateUtil.getTime}` : `${data?.FECHA_EMITIDO}`),
      }),
      ID_USER: UserUtil.getUserId(), 
      ID_ESTADO,
      OPERACION_LOGISTICA_DETALLE: productsTable,
      SUBTOTAL: subTotal,
      IGV: igv,
      GRAN_SUBTOTAL: granSubTotal,
    })

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 171,
      params: {
        ...data,
        ID_PROVEEDOR: proveedorSelect, 
        // FECHA_EMITIDO: `${data?.FECHA_EMITIDO.slice(0, 10)} ${DateUtil.getTime}`, 
        ...(isNaN(parseInt(id, 10)) && {
          FECHA_EMITIDO: `${data?.FECHA_EMITIDO} ${DateUtil.getTime}`
        }),
        ...(!isNaN(parseInt(id, 10)) && {
          FECHA_EMITIDO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_EMITIDO} ${DateUtil.getTime}` : `${data?.FECHA_EMITIDO}`),
        }),
        ID_USER: UserUtil.getUserId(), 
        ID_ESTADO,
        OPERACION_LOGISTICA_DETALLE: JSON.stringify(productsTable),
        SUBTOTAL: subTotal,
        IGV: igv,
        GRAN_SUBTOTAL: granSubTotal,
      },
      fnOk: (resp) => {
        let message = resp?.message;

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
      setConfirmDialog({
        isOpen: true,
        title: 'Desea Guardar la Solicitud?',
        subTitle: ``,
        onConfirm: () => { 
          saveByEstados(ID_ESTADO);
        }
      })
    }

    if(ID_ESTADO == 2){
      setConfirmDialog({
        isOpen: true,
        title: 'Desea Generar la Orden?',
        subTitle: `# ${data?.NUMERACION}`,
        onConfirm: () => { 
          saveByEstados(ID_ESTADO);
        }
      })
    }

    if(ID_ESTADO == 3){
      setConfirmDialog({
        isOpen: true,
        title: 'Desea Procesar la Solicitud?',
        subTitle: `# ${data?.NUMERACION}`,
        onConfirm: () => { 
          saveByEstados(ID_ESTADO);
        }
      })
    }

    if(ID_ESTADO == 4){
      setConfirmDialog({
        isOpen: true,
        title: 'Desea Anular la Solicitud?',
        subTitle: `# ${data?.NUMERACION}`,
        onConfirm: () => { 
          saveByEstados(ID_ESTADO);
        }
      })
    }
  }

  //Cargamos data de los imputs
  useEffect(() => {
    if (!(id === 'new')) {
      setData(newData);
    }
  }, [newDataConfirm]);
  
  useEffect(() => {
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
    // if(!isNaN(parseInt(id, 10))) {
    if(!(id === 'new')) {
      setFechaEmitido(DateUtil.momentToValueFormat(data?.FECHA_EMITIDO,'YYYY-MM-DD'));
      setPrefijo(listTipoDocumento.filter(tipoDoc => tipoDoc.value == data?.ID_TIPO_DOCUMENTO)[0]?.PREFIJO);
      loadAreasByTienda(data?.ID_TIENDA);
      loadProductosByTienda(data?.ID_TIENDA);
      listProveedores.filter( proveedor => {
        if(proveedor.value == data?.ID_PROVEEDOR)
         setProveedorSelect(proveedor.value)
         setResultProveedorSelect(proveedor)
      });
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
                  <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data?.NUMERACION} </div>
                  <div className='div-new-update'> { data?.D_ESTADO || "NUEVO"} </div>
                </div>  
                <br/>    
                <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.SelectComponent label="Tipo documento" list={listTipoDocumento} name="ID_TIPO_DOCUMENTO" value={data?.ID_TIPO_DOCUMENTO || 0} onChange={handleInputChanges} />
                  </Grid>  
                  <Grid item xs={12} sm={1} md={1} lg={1} xl={1} xxl={2}>
                      <Controls.InputComponent name="PREFIJO" onChange={handleInputChanges} value={prefijo || ''} disabled={true}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.InputComponent label="Serie" name="SERIE" onChange={handleInputChanges} value={data?.SERIE || ''}/>
                  </Grid> 
                  <Grid item xs={12} sm={6} md={4} lg={2.5} xl={2.5} xxl={2}>
                      <Controls.InputComponent label="Numeracion" name="NUMERACION" onChange={handleInputChanges} value={data?.NUMERACION || ''} />
                  </Grid> 
                  <Grid item xs={12} sm={6} md={4} lg={1.5} xl={1.5} xxl={2}>
                      <Controls.SelectComponent label="Moneda" list={listMonedas} name="ID_MONEDA" value={data?.ID_MONEDA || 0} onChange={handleInputChanges}/>
                      {/* <Controls.SelectComponent label="Moneda" list={listMonedas} name="ID_MONEDA" value={(isNaN(parseInt(id, 10)) ? monedaDefault : data?.ID_MONEDA || 0 ) || 0} onChange={handleInputChanges}/> */}
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={1} xl={1} xxl={2}>
                      <Controls.InputComponent label="T. Cambio" name="TIPO_CAMBIO" onChange={handleInputChanges} value={data?.TIPO_CAMBIO || 3.89} disabled={true}/>
                  </Grid>   
                  <Grid item xs={12} sm={6} md={4} lg={2} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Emitido el:" name="FECHA_EMITIDO" onChange={handleInputChanges} value={ !isNaN(parseInt(id, 10)) ? fechaEmitido : data?.FECHA_EMITIDO }/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Recepcionado el:" name="FECHA_RECEPCIONADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_RECEPCIONADO, 'YYYY-MM-DD') : data?.FECHA_RECEPCIONADO}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Controls.InputComponent type="date" label="Procesado el:" name="FECHA_PROCESADO" onChange={handleInputChanges} value={!isNaN(parseInt(id, 10)) ? DateUtil.momentToValueFormat(data?.FECHA_PROCESADO, 'YYYY-MM-DD') : data?.FECHA_PROCESADO}/>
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
                        <Controls.SelectComponent label="Tienda" list={listTiendas} name="ID_TIENDA" onChange={handleInputChanges} value={data?.ID_TIENDA || 0}/>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.SelectComponent label="Área" list={listAreas} name="ID_AREA" onChange={handleInputChanges} value={data?.ID_AREA} />
                      </Grid>  
                      <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                        <Controls.SelectComponent label="Tipo de ingreso" list={listTipoIngreso} name="ID_TIPO_INGRESO" onChange={handleInputChanges} value={data?.ID_TIPO_INGRESO}/>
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
            setViewHistorialIngreso={setViewHistorialIngreso}
            setListHistorialProducts={setListHistorialProducts}
            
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
                <Controls.AuditoriaComponent value={data}/>
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" >
                  <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backUrl} />
                  {(data.ID_ESTADO == 3) ? <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(4)} /> : null}
                  {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1 || data.ID_ESTADO == 2) ? <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={() => save(1)} /> : null}
                  {(data?.ID_ESTADO == 1) ? <Controls.ButtonComponent title="GENERAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(2)} /> : null}
                  {(data.ID_ESTADO == 2) ? <Controls.ButtonComponent title="PROCESAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(3)} /> : null}
                </Stack>
              </Box>
            </React.Fragment>
          </Paper>
        </Grid>
      </Grid>
      <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>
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
        data={data}
        listMonedas={listMonedas}
        formulario={formulario}
        setFormulario={setFormulario}
        paginationOrdenCompra={paginationOrdenCompra}
      />}
      {viewHistorialIngreso &&
      <OperacionLogisticaHistorialDetailPage
        handleOpen={viewHistorialIngreso}
        handleClose={handleClose}
        list={listHistorialProducts}
        setList={setListHistorialProducts}
      />}
    </>
  )
});

const TableProductos = ({
  proveedorSelect,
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
  idProductDetalle,
  setIdProductDetalle,
  id,
  searchOrdenCompra,
  setViewHistorialIngreso,
  setListHistorialProducts,
}) => {
const classes = useStyles();

const loadListHistorialProducts = (id) => {
  LoadUtil.loadByQueryId({
    url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    queryId: 186,
    params: {
      ID_PRODUCTO: id,
    },
    fnOk: (resp) => {
      setListHistorialProducts(resp.dataList);
    }
  });
};

const HeaderTableProducto = [
  { name: "CÓDIGO" },
  { name: "NOMBRE DE PRODUCTO" },
  { name: "C. RECIBIDA" },
  { name: "U. INVENTARIO" },
  { name: "PRECIO UNIT." },
  { name: "IGV" },
  { name: "PRECIO TOTAL" },
  { name: "ÁREA" },
  { name: "OBSEVACIÓN" },
  { name: "ACCIÓN" },
]

const loadFile = (evt) => {
  //LoadingUtil.loadShow();
  
  const [file] = evt?.target?.files;
  const reader = new FileReader();

  reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: "binary" });

      const { SheetNames, Sheets } = wb;  
      const sheetName = SheetNames[0];
      const woorSheet = Sheets[sheetName];
      //const data = XLSX.utils.sheet_to_csv(ws, { header: 1 });
      console.log(woorSheet);
      
      //LoadingUtil.loadHide();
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
      const list = productsTable.filter((product) => product?.ID_PRODUCTO !== row?.ID_PRODUCTO)
      setProductsTable(list);
    }
  })
}

const addProduct = () => {      
  if(productoSelect != 0){
    let existProduct = productsTable?.find((product) => product?.ID_PRODUCTO === productoSelect);
    const objArticulo = listProductos?.find(x => x.value == productoSelect);
    if (!existProduct) {
      setProductsTable([
        ...productsTable,
        {
          // ID: parseInt(productsTable?.length + 1), 
          ID_OPERACION_LOGISTICA_DETALLE: 0,
          ID_AREA: '',
          ID_PRODUCTO: objArticulo.value,
          CODIGO_PRODUCTO: objArticulo.CODIGO_PRODUCTO,
          NOMBRE_PRODUCTO: objArticulo.label,
          C_RECIBIDA: 0,
          U_INVENTARIO: objArticulo.UNIDAD_MEDIDA,
          UNIDAD_COSTO: objArticulo.UNIDAD_COSTO,
          PRECIO_UNITARIO: 0,
          IGV: 0,
          TOTAL: 0,
          OBSERVACION: '',
          ESTADO: true,
          // KEY: UserUtil.getKey(),
        }
      ])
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

const handleInputTableChange = (e, index) => {
  setSubTotal(0);
  setIgv(0);
  setGranSubTotal(0);
  const list = [...productsTable];
  const { name, value, type, checked } = e?.target;
  list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
  // list[index][name] = (name === 'C_RECIBIDA') ? parseInt(value) : value;
  let igv = (list[index]['C_RECIBIDA'] * list[index]['PRECIO_UNITARIO']) * 0.18;
  let total = list[index]['C_RECIBIDA'] * list[index]['PRECIO_UNITARIO'];
  console.log(total);
  list[index]['IGV'] = igv;
  list[index]['TOTAL'] = total;

  list.map( t => {
    setSubTotal( subTotal => (subTotal + t.TOTAL));
    setIgv( igv => (igv + t.TOTAL * 0.18));
    setGranSubTotal( granSubTotal => (granSubTotal + t.TOTAL * 1.18));
  })
  setProductsTable(list)
};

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
                />
              </Grid>
              <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                <Stack direction="row" spacing={1} alignItems="start">
                  <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={addProduct}/>
                  <Controls.ButtonComponent title="O. COMPRA" className="button-principal" icon={ICON.SEARCH} 
                    onClick={() => {
                      searchOrdenCompra(10, 0, proveedorSelect);
                      setViewOrdenCompra(proveedorSelect != 0 ? true : false);
                    }}
                  /> 
                  <Controls.FileComponent title="IMPORTAR" className="button-secondary" icon={ICON.UPLOAD} onChange={loadFile}/>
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
                      HeaderTableProducto?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                    }
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productsTable?.length > 0 ? ( productsTable?.map((row, i) => (
                  <TableRow key={row?.ID_PRODUCTO}>
                    <TableCell align="center" >{row?.CODIGO_PRODUCTO}</TableCell>
                    <TableCell align="center" >{row?.NOMBRE_PRODUCTO}</TableCell>
                    <TableCell align="center">
                      <div className={classes.input}>
                        <Controls.InputComponent
                          type="number"
                          min="0"
                          name="C_RECIBIDA"
                          onChange={(e) => handleInputTableChange(e, i)}
                          value={row?.C_RECIBIDA}
                        />
                      </div>
                    </TableCell>
                    <TableCell align="center" >{`${'Kilos'}`}</TableCell>
                    <TableCell align="center">
                      <article className={classes.container}>
                        <div className={classes.input}>
                          <Controls.InputComponent
                            type='number'
                            name="PRECIO_UNITARIO"
                            value={`${row?.PRECIO_UNITARIO }`}
                            onChange={(e) => handleInputTableChange(e, i)}
                          />
                        </div>
                        <span>{row?.UNIDAD_COSTO}</span>
                      </article>
                    </TableCell>
                    <TableCell align="center" >{`${((row?.C_RECIBIDA * row?.PRECIO_UNITARIO) * 0.18).toFixed(3)}`}</TableCell>
                    <TableCell align="center" >{`${(row?.C_RECIBIDA * row?.PRECIO_UNITARIO).toFixed(3)}`}</TableCell>
                    <TableCell align="center" >
                      <Controls.SelectComponent label="Área" list={listAreas} name="ID_AREA"  onChange={(e) => handleInputTableChange(e, i)} value={row?.ID_AREA} />
                    </TableCell>
                    <TableCell align="center" >
                      <Controls.InputComponent label="Observación" name="OBSERVACION" onChange={e => handleInputTableChange(e,i)} value={row?.OBSERVACION || ''}/>
                    </TableCell>
                    <TableCell align="center" >
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonComponent title="HISTORIAL" className="button-secondary" icon={ICON.REPLAY} 
                          onClick={() => {
                            loadListHistorialProducts(row?.ID_PRODUCTO)
                            setViewHistorialIngreso(true);
                          }} 
                        />
                        <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} onClick={() => deleteRow(row)} />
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
              <Controls.InputComponent label="Percepción" name="PERCEPCION" value={0} disabled={true}/>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={1.5} xxl={2}>
              <Controls.InputComponent label="Total" name="TOTAL" value={0} disabled={true}/>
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
