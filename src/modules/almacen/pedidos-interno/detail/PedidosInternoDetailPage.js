import React, { useEffect, useState, memo, useContext } from 'react';
import moment from 'moment';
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
import PersonIcon from '@mui/icons-material/Person';
import { makeStyles } from '@material-ui/core/styles';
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

export const PedidosInternoDetailPage = memo(() => {

  const { push } = useHistory();  

  const [ data, setData ] = useState(
    {
      ID_PEDIDO_INTERNO: 0, 
      ID_TIENDA: 0, 
      ID_AREA: 0, 
      ID_ESTADO: 0, 
      FLG_ESTADO: true,
      USERNAME: '',
      FECHA_PROCESADO: DateUtil.getDateFormat(),
      PEDIDO_INTERNO_DETALLE: [] 
  });
  const [ newDataBack, setNewDataBack ] = useState({});
  const [ productsTable, setProductsTable ] = useState([]);
  const [ productoSelect, setProductoSelect ] = useState(0);
  const [ disableInputs, setDisableInputs ] = useState(false);
  const [ listTiendas, setListTiendas ] = useState([]);
  const [ listAreas, setListAreas ] = useState([]);
  const [ areaCentral, setAreaCentral ] = useState(0);
  const [ listProductos, setListProductos ] = useState([]);
  const [ idProductDetalle, setIdProductDetalle ] = useState([]);
  const [ fechaEmitido, setFechaEmitido ] = useState(DateUtil.getDateFormat(data?.FECHA_PROCESADO));
  const [ editFechaEmitido, setEditFechaEmitido ] = useState(false);
  const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ confirmForm, setConfirmForm ] = useState({ isOpen: false, title: '', subTitle: '' });
  const [ formConfirm, setFormConfirm ] = useState({});
  const { setLoader } = useContext(Context);

  const id = UrlUtil.getLastPath(window.location.pathname);

  const backUrl = () => push('/almacen/pedido-interno/pedido-interno-admin'); 

  const backPage = () => {
    if ((JSON.stringify(data) === JSON.stringify(newDataBack))) {
      push('/almacen/pedido-interno/pedido-interno-admin'); 
    } else {
      setConfirmDialog({
        isOpen: true,
        title: 'Desea salir, se perderan los cambios no guardados',
        subTitle: `# ${data?.CORRELATIVO}`,
        onConfirm: () => { 
          push('/almacen/pedido-interno/pedido-interno-admin'); 
        }
      })
    }
  }

  const stockProducto = (ID_TIENDA, ID_AREA, ID_PRODUCTO, obj, edit) => {
    console.log(ID_AREA);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 214,
      params: {ID_TIENDA, ID_AREA, ID_PRODUCTO},
      fnOk: (resp) => {
        let stock = resp.dataList == null ? 0 : resp.dataList[0].STOCK_ACTUAL;
        let promedio = resp.dataList == null ? 0 : resp.dataList[0].PRECIO_PROMEDIO;

        if (edit?.length > 0) {
          const newProductsTable = []
          edit.filter(el => {
            if (el.ID_PRODUCTO === ID_PRODUCTO) {
              newProductsTable.push( {
                ...el,
                PRECIO_PROMEDIO: promedio,
                STOCK_ACTUAL: stock,
              })
            }
          })
          setProductsTable((productsTable) => [...productsTable, ...newProductsTable])
        } else {
          setProductsTable([
            ...productsTable,
            {
              ID_PEDIDO_INTERNO_DETALLE: 0,
              ID_PRODUCTO: obj?.value,
              CODIGO_PRODUCTO: obj?.CODIGO_PRODUCTO,
              NOMBRE_PRODUCTO: obj?.label,
              C_REQUERIDA: 0.000,
              C_ATENDIDA: 0.000,
              U_INVENTARIO: obj?.UNIDAD_MEDIDA,
              ID_UNIDAD_MEDIDA: obj?.ID_UNIDAD_MEDIDA,
              OBSERVACION: '',
              ESTADO: true,
              VARIACION_MAX: obj?.VARIACION_MAX,
              VARIACION_MIN: obj?.VARIACION_MIN,
              PRECIO_PROMEDIO: promedio,
              STOCK_ACTUAL: stock,
            }
          ])
        }
      }
    });
  }

  const loadListPedidoInterno = async (queryId, id) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: queryId,
      params: {
        ID_PEDIDO_INTERNO: (id === 'new' ? 0 : id),
      },
      fnOk: async (resp) => {
        const productTable = resp?.dataObject.PEDIDO_INTERNO_DETALLE
        let idTienda = resp?.dataObject.PEDIDO_INTERNO[0].ID_TIENDA;
        let idArea = resp?.dataObject.PEDIDO_INTERNO[0].ID_AREA;
        loadAreasByTienda(idTienda);       
        loadProductosByTienda(idTienda, idArea);
        setData(resp?.dataObject.PEDIDO_INTERNO[0]);
        setNewDataBack(resp?.dataObject.PEDIDO_INTERNO[0]);
        setDisableInputs(resp?.dataObject.PEDIDO_INTERNO_DETALLE.length > 0 ? true : false);
        // setProductsTable(resp?.dataObject.PEDIDO_INTERNO_DETALLE)
        for (let i = 0; i < productTable.length; i++) {
          await stockProducto(idTienda, 0, productTable[i].ID_PRODUCTO, {}, productTable)
        }
      },
    });
  };

  const handleInputChanges = ({ target }) => {
    setData({...data, [target.name]: (target.type == 'checkbox' || target.type == 'radio') ? target.checked : target.value});

    if(target.name == 'ID_TIENDA'){
      loadAreasByTienda(target.value);
    }

    if(target.name == 'ID_AREA'){
      loadProductosByTienda(data.ID_TIENDA, areaCentral);
    }

    if(target.name == 'FECHA_PROCESADO') {

      if (target.value > DateUtil.getDateFormat('YYYY-MM-DD')) {
        setData({...data, FECHA_PROCESADO: DateUtil.getDateFormat('YYYY-MM-DD')})
        return MessageUtil("warning","Alerta", "La fecha Tiene que ser actual o anterior");
      }
      
      if (!isNaN(parseInt(id, 10))) {
        setFechaEmitido(DateUtil.momentToValueFormat(target.value,'YYYY-MM-DD'));
        setEditFechaEmitido(true);
      }
    }
  }

  const handleDeleteTable = (ids) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_DELETE_BASE(),
      queryId: 197,
      params: { ID_PEDIDO_INTERNO_DETALLE: ids },
      fnOk: (resp) => {
        // let message = resp?.message;
      },
    });
  };

  const saveByEstados = (ID_ESTADO, formConfirm, validation = 0) => {
    idProductDetalle.map(id => handleDeleteTable(id));

    console.log({
      ...data,
      ID_USER: UserUtil.getUserId(), 
      ID_ESTADO,
      ID_AREA_CENTRAL: areaCentral,
        ...(isNaN(parseInt(id, 10)) && {
        FECHA_PROCESADO: `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}`,
      }),
      ...(!isNaN(parseInt(id, 10)) && {
        FECHA_PROCESADO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_PROCESADO.slice(0,10)} ${moment().format('HH:mm:ss')}`),
        // FECHA_PROCESADO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_PROCESADO}`),
        FECHA_MODIFICACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`
      }),
      FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
      PEDIDO_INTERNO_DETALLE: productsTable,
      ...(ID_ESTADO === 3 && {
        PASSWORD: formConfirm?.PASSWORD,
        VALIDATION: validation,
      }),
      ...(ID_ESTADO === 4 && {
        PASSWORD: formConfirm?.PASSWORD,
        VALIDATION: validation,
      }),
    });

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 195,
      params: {
        ...data,
        ID_USER: UserUtil.getUserId(), 
        ID_ESTADO,
        ID_AREA_CENTRAL: areaCentral,
        ...(isNaN(parseInt(id, 10)) && {
          FECHA_PROCESADO: `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}`,
        }),
        ...(!isNaN(parseInt(id, 10)) && {
          FECHA_PROCESADO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_PROCESADO.slice(0,10)} ${moment().format('HH:mm:ss')}`),
          // FECHA_PROCESADO: (!isNaN(parseInt(id, 10)) && editFechaEmitido ? `${data?.FECHA_PROCESADO} ${moment().format('HH:mm:ss')}` : `${data?.FECHA_PROCESADO}`),
          FECHA_MODIFICACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`
        }),
        FECHA_CREACION: `${DateUtil.getDateFormat()} ${moment().format('HH:mm:ss')}`,
        PEDIDO_INTERNO_DETALLE: JSON.stringify(productsTable),
        ...(ID_ESTADO === 3 && {
          PASSWORD: formConfirm?.PASSWORD,
          VALIDATION: validation,
        }),
        ...(ID_ESTADO === 4 && {
          PASSWORD: formConfirm?.PASSWORD,
          VALIDATION: validation,
        }),
      },
      fnOk: (resp) => {
        let message = resp?.message;
        // backUrl();
        if(ID_ESTADO == 1){
          backUrl();
          return MessageUtil("success", "Documento Guardar con exito!", "");
      }

        if(ID_ESTADO == 2){
          backUrl();
          return MessageUtil("success", "Documento Generado con exito!", "");
        }

        if(ID_ESTADO == 3){
          if(message !== null){
            MessageUtil('success','En Hora Buena', message);
            backUrl();
          } else {
            let error = JSON.parse(resp?.error);
            MessageUtil(error.type,error.title, error.message);
          }
        }

        if(ID_ESTADO == 4){
          if(message !== null){
            MessageUtil('success','', message);
            backUrl();
          } else {
            let error = JSON.parse(resp?.error);
            MessageUtil(error.type,error.title, error.message);
          }
        }

        if(resp?.error){
          return MessageUtil("error","Ocurrió un Error", message);
        } 

        // else {
        //   backUrl();
        //   return MessageUtil("success","En Hora buena!", message);
        // }
      }
    }); 
  }

  const save = (ID_ESTADO) => {
    let vacio = false;
    let canRequerida = false;
    let canAtendida = false;
    let negativo = false;
    let producto = '';

    if(data?.ID_TIENDA == 0){
      return MessageUtil("warning","Alerta", "Debe Seleccionar una Tienda!");
    }

    if(data?.ID_AREA == 0){
      return MessageUtil("warning","Alerta", "Debe Seleccionar un Área!");
    }

    productsTable?.forEach(product => {
      if (product?.C_ATENDIDA < 0 || product?.C_REQUERIDA < 0) {
        negativo = true;
        producto += product.NOMBRE_PRODUCTO;
      }

      if (product?.C_REQUERIDA > 0 ) {
        return canRequerida = true;
      }
      else 
        vacio = true;        
    });

    if (negativo) {
      return MessageUtil("warning","Alerta", `Ingresa una cantidad positiva al producto ${producto}!`)
    }
    
    if (vacio && !canRequerida) {
      return MessageUtil("warning","Alerta", `Ingresa una cantidad requerida!`)
    }

    const cant_detalle = productsTable?.length;

    if(ID_ESTADO == 1){
      if( cant_detalle == 0 ){
        return MessageUtil("warning","Alerta", "No es posible Guardar sin productos agregados!");
      }

      saveByEstados(ID_ESTADO);
    }

    if(ID_ESTADO == 2){
      if( cant_detalle == 0 ){
        return MessageUtil("warning","Alerta", "No es posible Generar sin productos agregados!");
      }
      saveByEstados(ID_ESTADO);
    }

    if(ID_ESTADO == 3){

      const newProductsTable = productsTable?.filter(product => {
        if (product?.C_REQUERIDA > 0 && product?.C_ATENDIDA > 0) {
          canAtendida = true
          return{
            ...product
          }
        } 
      })

      console.log(newProductsTable);

      if (!canAtendida) {
        return MessageUtil("warning","Alerta", `Ingresa una cantidad atendida!`)
      }
      setConfirmForm({
        isOpen: true,
        onConfirm: (formConfirm) => { 
          saveByEstados(ID_ESTADO, formConfirm, 1);
        }
      })
    }

    if(ID_ESTADO == 4){
      setConfirmForm({
        isOpen: true,
        onConfirm: (formConfirm) => { 
          saveByEstados(ID_ESTADO, formConfirm, 1);
        }
      })
      // setConfirmDialog({
      //   isOpen: true,
      //   title: 'Desea Anular el documento?',
      //   subTitle: `# ${data?.CORRELATIVO}`,
      //   onConfirm: () => { 
      //     saveByEstados(ID_ESTADO);
      //   }
      // })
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

  const loadAreasByTienda = (ID_TIENDA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 166,
      params: {ID_TIENDA},
      fnOk: (resp) => {
        const areas = resp.dataList.filter(area => area?.label != "Almacén Central")
        const almacenCentral = resp.dataList.find(area => area?.label == "Almacén Central")
        setListAreas(areas);
        setAreaCentral(almacenCentral.value)
      }
    });
  }

  const loadProductosByTienda = (ID_TIENDA, ID_AREA) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 251,
      // queryId: 163,
      params: {ID_TIENDA, ID_AREA},
      fnOk: (resp) => {
        setListProductos(resp.dataList);
      }
    });
  }
  
  let disable = data?.ID_ESTADO == 3 || data?.ID_ESTADO == 4 ? true : false

  useEffect(() => {
    setFechaEmitido(DateUtil.momentToValueFormat(data?.FECHA_PROCESADO,'YYYY-MM-DD'));
    // loadAreasByTienda(data?.ID_TIENDA);
    // loadProductosByTienda(data?.ID_TIENDA, data?.ID_AREA);
  }, [data?.ID_TIENDA]);

  useEffect(() => {
    loadListTienda();
    if (!(id === 'new')) {
      loadListPedidoInterno(196, id);
    }
  }, []);

  // useEffect(() => {
  //   if (!(id === 'new')) {
  //     setDisableInputs(productsTable.length > 0 ? true : false);
  //   }
  // }, [ productsTable ]);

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
                  <div className='div-new-update'> { data?.ESTADO || "NUEVO"} </div>
                </div>  
                <br/>    
                <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Tienda" list={listTiendas} name="ID_TIENDA" onChange={handleInputChanges} value={data?.ID_TIENDA || 0} disabled={disable || disableInputs}/>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.InputComponent type="date" label="Procesado el:" name="FECHA_PROCESADO" onChange={handleInputChanges} value={ !isNaN(parseInt(id, 10)) ? fechaEmitido : data?.FECHA_PROCESADO } disabled={disable || disableInputs}/>
                  </Grid>  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                    <Controls.SelectComponent label="Área" list={listAreas} name="ID_AREA" onChange={handleInputChanges} value={data?.ID_AREA} disabled={disable || disableInputs} />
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
            productsTable={productsTable}
            setProductsTable={setProductsTable}
            idProductDetalle={idProductDetalle}
            setIdProductDetalle={setIdProductDetalle}
            setConfirmDialog={setConfirmDialog}
            id={id}
            setDisableInputs={setDisableInputs}
            stockProducto={stockProducto}
            data={data}
            setLoader={setLoader}
            areaCentral={areaCentral}

            disable={disable}
            listAreas={listAreas}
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
                  <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backPage} />
                  {(data.ID_ESTADO == 3 && UserUtil.getUserId() === 1) ? <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(4)} /> : null}
                  {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1 || data.ID_ESTADO == 2) ? <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={() => save(1)} /> : null}
                  {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1 ) ? <Controls.ButtonComponent title="GENERAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(2)} /> : null}
                  {(data.ID_ESTADO == 2 && UserUtil.getUserId() === 1) ? <Controls.ButtonComponent title="PROCESAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(3)} /> : null}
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
    </>
  )
});

const TableProductos = ({
  listProductos,
  productoSelect,
  setProductoSelect,
  setConfirmDialog,
  productsTable,
  setProductsTable,
  idProductDetalle,
  setIdProductDetalle,
  id,
  disable,
  setDisableInputs,
  stockProducto,
  data,
  setLoader,
  areaCentral
}) => {
const classes = useStyles();

const HeaderTableProducto = [
  { name: "CÓDIGO" },
  { name: "PRODUCTO" },
  { name: "CANT. REQ." },
  { name: "UNID. INVENTARIO" },
  { name: "OBSEVACIÓN" },
  { name: "CANT. ATENDIDA" },
  { name: disable ? "" : "ACCIÓN" },
]

const loadFile = (evt) => {
  setLoader(true);
  const [file] = evt?.target?.files;
  const reader = new FileReader();

  reader.onload = (evt) => {
      const data_file = FileUtil.readExcelFile(evt.target.result);
      let lengthTable = productsTable.length
      const newProducts = []
      const codProducts = []
      productsTable.forEach(product => {
        if (!codProducts.includes(product.CODIGO_PRODUCTO)) {
          codProducts.push(product.CODIGO_PRODUCTO)
        }
      })

      data_file.forEach(product => {
        if (!codProducts.includes(product.ID_PRODUCTO)) {
          codProducts.push(product.ID_PRODUCTO)
        }
      })
      const unionProducts = [...productsTable, ...data_file]

      codProducts.forEach(codigo => {
        let producto = {};
        let cantidadRequerida = 0;
        let cantidadAtendida = 0;
        unionProducts.forEach((products, i) => {
          if (i < lengthTable) {
            if (products.CODIGO_PRODUCTO === codigo) {
              producto = {
                ID_PRODUCTO: products.CODIGO_PRODUCTO,
                OBSERVACION: products.OBSERVACION,
                ORDEN: i
              }
              cantidadRequerida += Number(products?.C_REQUERIDA); 
              cantidadAtendida += Number(products?.C_ATENDIDA); 
            }
          }else {
            if (products.ID_PRODUCTO === codigo) {
              producto = {...products, ORDEN: i}
              cantidadRequerida += Number(products?.CANT_REQ); 
              cantidadAtendida += Number(products?.CANT_ATENDIDA); 
            }
          }
        })
        newProducts.push(
          {
            ...producto, 
            CANT_REQ: cantidadRequerida, 
            CANT_ATENDIDA: cantidadAtendida
          })
      })

      console.log(codProducts);
      console.log(productsTable);
      console.log(data_file);
      console.log(unionProducts);
      console.log(newProducts);

      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 257,
        // params: {JSON_DATA: array_data, ID_TIENDA: data.ID_TIENDA, ID_AREA: areaCentral},
        params: {JSON_DATA: newProducts, ID_TIENDA: data.ID_TIENDA, ID_AREA: areaCentral},
        fnOk: async (resp) => {
          console.log(resp);
          const productTable = resp?.dataList
          setProductsTable([]);
          for (let i = 0; i < productTable.length; i++) {
            await stockProducto(data?.ID_TIENDA, areaCentral, productTable[i].ID_PRODUCTO, {}, productTable)
          }
          setLoader(false);
        }
      });

  };
  reader.readAsBinaryString(file);
}

const deleteRow = (row) => {

  if (!isNaN(parseInt(id, 10))) {
    const delet = productsTable.filter((product) => product?.ID_PRODUCTO == row?.ID_PRODUCTO ? product : null)
    setIdProductDetalle(idProductDetalle => ([...idProductDetalle, delet[0]?.ID_PEDIDO_INTERNO_DETALLE]))
  }

  setConfirmDialog({
    isOpen: true,
    title: 'Desea Eliminar esta línea?',
    subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
    onConfirm: () => { 
      const list = productsTable.filter((product) => product?.ID_PRODUCTO !== row?.ID_PRODUCTO)
      setDisableInputs(list.length > 0 ? true : false)
      setProductsTable(list);
    }
  })
}

const addProduct = () => {      
  if(productoSelect != 0){
    let existProduct = productsTable?.find((product) => product?.ID_PRODUCTO === productoSelect);
    const objArticulo = listProductos?.find(x => x.value == productoSelect);
    if (!existProduct) {
      stockProducto(data?.ID_TIENDA, areaCentral, objArticulo?.value, objArticulo);

      // setProductsTable([
      //   ...productsTable,
      //   {
      //     ID_PEDIDO_INTERNO_DETALLE: 0,
      //     ID_PRODUCTO: objArticulo?.value,
      //     CODIGO_PRODUCTO: objArticulo?.CODIGO_PRODUCTO,
      //     NOMBRE_PRODUCTO: objArticulo?.label,
      //     C_REQUERIDA: 0.000,
      //     C_ATENDIDA: 0.000,
      //     U_INVENTARIO: objArticulo?.UNIDAD_MEDIDA,
      //     OBSERVACION: '',
      //     ESTADO: true,
      //   }
      // ])
      setDisableInputs(true);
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
  const list = [...productsTable];
  const { name, value, type, checked } = e?.target;
  list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;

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
                  disabled={disable}
                />
              </Grid>
              <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                <Stack direction="row" spacing={1} alignItems="start">
                  <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={addProduct} disabled={disable}/>
                  <Controls.FileComponent title="IMPORTAR" className="button-secondary" icon={ICON.UPLOAD} onChange={loadFile} disabled={(data?.ID_TIENDA == 0 || data?.ID_AREA == 0 || disable) ? true : false} />
                </Stack>
              </Grid>
            </Stack>                 
          </Grid>              
        </Grid>
      </Box>
      <Box>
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
                  {productsTable?.length > 0 ? ( productsTable?.map((row, i) => (
                  <TableRow key={row?.ID_PRODUCTO}>
                    <TableCell align="left" >{row?.CODIGO_PRODUCTO}</TableCell>
                    {/* <TableCell align="left" >{row?.NOMBRE_PRODUCTO}</TableCell> */}
                    <TableCell align="left" >{`${row?.NOMBRE_PRODUCTO} - DISP. ${row?.STOCK_ACTUAL.toFixed(3) || 0} ${row?.U_INVENTARIO}`}</TableCell>
                    <TableCell align="left">
                      <div className={classes.input}>
                        <Controls.InputComponent
                          type="number"
                          min="0"
                          name="C_REQUERIDA"
                          onChange={(e) => handleInputTableChange(e, i)}
                          value={`${ row?.C_REQUERIDA }`}
                          disabled={disable}
                        />
                      </div>
                    </TableCell>
                    <TableCell align="left" >{`${row?.U_INVENTARIO}`}</TableCell>
                    <TableCell align="left" >
                      <Controls.InputComponent label="Observación" name="OBSERVACION" onChange={e => handleInputTableChange(e,i)} value={row?.OBSERVACION || ''} disabled={disable}/>
                    </TableCell>
                    <TableCell align="left">
                      <div className={classes.input}>
                        <Controls.InputComponent
                          type='number'
                          min="0"
                          name="C_ATENDIDA"
                          value={`${row?.C_ATENDIDA }`}
                          onChange={(e) => handleInputTableChange(e, i)}
                          disabled={disable}
                        />
                      </div>
                    </TableCell>
                    {!disable && 
                    <TableCell align="left" >
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-star">
                        <Controls.ButtonIconComponent title="Delete" icon={ICON.DELETE} onClick={() => deleteRow(row)} disabled={disable}/>
                      </Stack>
                    </TableCell>}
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
