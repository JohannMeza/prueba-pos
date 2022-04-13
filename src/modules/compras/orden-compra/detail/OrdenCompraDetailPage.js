import React, { useEffect, useState, memo, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Context } from '../../../../framework/layout/ContainerLayout';
import * as XLSX from "xlsx";
import Controls from '../../../../framework/components/Controls';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, Paper, Box, Switch, Radio} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import { DateUtil } from '../../../../util/DateUtil';
import { ModalSearchPresentaciones } from '../../modals/ModalPresentacion';

export const OrdenCompraDetailPage = memo(() => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const initialValues = {
        ID_ORDEN_COMPRA: 0, 
        NRO_ORDEN_COMPRA: '', 
        ID_TIENDA: 0, 
        ID_AREA: 0, 
        ID_PROVEEDOR: 0, 
        RUC: '', 
        ID_MONEDA: 0, 
        ID_DOCUMENTO_COMPRA: 0, 
        FECHA_REGISTRO: '', 
        FECHA_PROCESO: '', 
        USUARIO_SOLICITANTE: '', 
        USUARIO_PROCESO: '', 
        ID_ESTADO: 0, 
        ESTADO: 'NUEVO', 
        MONTO_BRUTO: 0, 
        IGV: 0, 
        MONTO_TOTAL: 0, 
        USUARIO: '', 
        ORDEN_COMPRA_DETALLE: [],
        ID_ARTICULO: 0
    };
    
    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('ID_AREA' in fieldValues){
            temp.ID_AREA = (fieldValues.ID_AREA == 0) ? 'Seleccionar Área!' : '';
        }
        if ('ID_PROVEEDOR' in fieldValues){
            temp.ID_PROVEEDOR = (fieldValues.ID_PROVEEDOR == 0) ? 'Seleccionar Proveedor!' : '';
        }
        if ('ID_MONEDA' in fieldValues){
            temp.ID_MONEDA = (fieldValues.ID_MONEDA == 0) ? 'Seleccionar Moneda!' : '';
        }
        if ('ID_DOCUMENTO_COMPRA' in fieldValues){
            temp.ID_DOCUMENTO_COMPRA = (fieldValues.ID_MONEDA == 0) ? 'Seleccionar Tipo de Documento!' : '';
        }
        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
    const [ tiendas, setTiendas ] = useState([]);
    const [ areas, setAreas ] = useState([]);
    const [ productos, setProductos ] = useState([]);
    const [ proveedores, setProveedores ] = useState([]);       
    const [ monedas, setMonedas ] = useState([]);       
    const [ documentos, setDocumentos ] = useState([]);
    const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
    const [ openModalMarcas, setOpenModalMarcas ] = useState(false);
    const [ articuloSelect, setArticuloSelect ] = useState(0); 
    const [ presentacionSelect, setPresentacionSelect ] = useState({}); 
    const [ paramPresentacion, setParamPresentacion ] = useState({}); 
    const [ openModalHistorial, setOpenModalHistorial ] = useState({open: false, param: 0});

    const handleInputChange = (e) => {

        handleInputFormChange(e);

        const { name, value } = e.target;
    
        if(name == 'ID_TIENDA'){
            loadAreasByTienda(value);
            loadProductosByTienda(value);
            setData({...data, ID_TIENDA: value, ID_AREA: 0})
            setArticuloSelect(0);
        }
        if(name == 'ID_PROVEEDOR'){
            const objProv = proveedores.find(x => x.value == value);
            setData({...data, ID_PROVEEDOR: value, RUC: objProv?.RUC})
        }

    }

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/compras/orden-compra/orden-compra-admin'); 

    const saveByEstados = (ID_ESTADO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 165,
            params: {...data, ID_ESTADO, ORDEN_COMPRA_DETALLE: JSON.stringify(data?.ORDEN_COMPRA_DETALLE)},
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
        if (validate()) {
            const cant_detalle = data?.ORDEN_COMPRA_DETALLE?.length;
    
            if(ID_ESTADO == 1){
                if( cant_detalle == 0 ){
                    return MessageUtil("warning","Alerta", "No es posible Guardar sin artículos agregados!");
                }
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Guardar la Orden?',
                    subTitle: ``,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
                
            }
    
            if(ID_ESTADO == 2){
                let array_cantidad = data?.ORDEN_COMPRA_DETALLE?.filter( x => x.CANTIDAD == '' || x.CANTIDAD == 0);
                if( cant_detalle == 0 ){
                    return MessageUtil("warning","Alerta", "No es posible Generar sin artículos agregados!");
                }
                if( array_cantidad.length == cant_detalle ){
                    return MessageUtil("warning","Alerta", "No es Posible generar la Orden sin cantidad requerida!");
                }
                else{
                    data?.ORDEN_COMPRA_DETALLE.map((x,idx) => {
                        // if ( x.ID === row.ID  && x.ID_ORDEN_COMPRA_DETALLE === row.ID_ORDEN_COMPRA_DETALLE) {
                            if(x.CANTIDAD == '' || x.CANTIDAD == 0){
                                data?.ORDEN_COMPRA_DETALLE.splice(idx, 1); 
                            }
                        // }
                        x.ID = idx + 1;
                    })      
                    setData({...data, ORDEN_COMPRA_DETALLE: data?.ORDEN_COMPRA_DETALLE}); 
                }
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Generar la Orden?',
                    subTitle: `# ${data?.NRO_ORDEN_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }
    
            if(ID_ESTADO == 3){
                let array_cant_pres = data?.ORDEN_COMPRA_DETALLE?.filter( x => x.ID_PRODUCTO_PRESENTACION == 0);
                if(array_cant_pres >= 1){
                    return MessageUtil("warning","Alerta", "Todos los Artículos deben tener Marca y Presentación!");
                }
    
    
                let array_cantidad = data?.ORDEN_COMPRA_DETALLE?.filter( x => x.CANTIDAD == '' || x.CANTIDAD == 0);
                if(array_cantidad.length == cant_detalle){
                    return MessageUtil("warning","Alerta", "Todas las cantidades deben ser mayores a 0!");
                }
    
                let array_fechas = data?.ORDEN_COMPRA_DETALLE?.filter( x => x.FECHA_ESTIMADA_ENTREGA == '');
                if(array_fechas.length == cant_detalle){
                    return MessageUtil("warning","Alerta", "Todas los artículos deben tener Fecha Estimada de Entrega!");
                }
    
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Procesar la Orden?',
                    subTitle: `# ${data?.NRO_ORDEN_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
    
            }
    
            if(ID_ESTADO == 4){
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Anular la Orden?',
                    subTitle: `# ${data?.NRO_ORDEN_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }
        }
    }

    const handleInputTableChange = (e, index) => {
        const list = [...data?.ORDEN_COMPRA_DETALLE];
        const { name, value, type, checked } = e?.target;
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;

        let equivalencia = list[index]["EQUIVALENTE"] * list[index]["CANTIDAD"]; 
        let igv = list[index]["CANTIDAD"] * list[index]["PRECIO_UNITARIO"] * 0.18; 
        let sub_total = list[index]["CANTIDAD"] * list[index]["PRECIO_UNITARIO"] * 1.18;
        list[index]["EQUIVALENCIA"] = parseFloat(equivalencia).toFixed(3) + ' ' + list[index]["UNIDAD_MEDIDA"];
        list[index]["IGV"] = parseFloat(igv).toFixed(3);
        list[index]["SUB_TOTAL"] = parseFloat(sub_total).toFixed(3);
        setData({...data, ORDEN_COMPRA_DETALLE: list});
    };

    const add = () => {      
        if(articuloSelect != 0){
            const objArticulo = productos.find(x => x.value == articuloSelect);
            const objProd = {
                ID: parseInt(data?.ORDEN_COMPRA_DETALLE?.length + 1), 
                ID_ORDEN_COMPRA_DETALLE: 0,
                ID_PRODUCTO: objArticulo.value,
                NOMBRE_PRODUCTO: objArticulo.label,
                CODIGO_PRODUCTO: objArticulo.CODIGO_PRODUCTO, 
                UNIDAD_MEDIDA: objArticulo.UNIDAD_MEDIDA, 
                ID_PRODUCTO_PRESENTACION: 0,
                DESCRIPCION_PRESENTACION: '',
                CANTIDAD: 0,
                PRECIO_UNITARIO: 0,
                EQUIVALENTE: 0,
                EQUIVALENCIA: '',
                IGV: 0,
                SUB_TOTAL: 0,
                CANTIDAD_PENDIENTE: 0,
                FECHA_ESTIMADA_ENTREGA: DateUtil.getDateFormat(),
                OBSERVACIONES: '',
                ESTADO: true,
                KEY: UserUtil.getKey()
            }
            const list = [...data?.ORDEN_COMPRA_DETALLE, objProd];
            setData({...data, ORDEN_COMPRA_DETALLE: list});
            setArticuloSelect(0); 
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    }

    const copyLine = (row) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Desea Copiar esta línea?',
            subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
            onConfirm: () => { 
                const { ID_PRODUCTO, NOMBRE_PRODUCTO, CODIGO_PRODUCTO, UNIDAD_MEDIDA, ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, CANTIDAD, PRECIO_UNITARIO, EQUIVALENTE, EQUIVALENCIA, IGV, SUB_TOTAL, CANTIDAD_PENDIENTE, FECHA_ESTIMADA_ENTREGA, OBSERVACIONES, ESTADO } = row;
                const objProd = {
                    ID: parseInt(data?.ORDEN_COMPRA_DETALLE.length + 1), 
                    ID_ORDEN_COMPRA_DETALLE: 0,
                    ID_PRODUCTO,
                    NOMBRE_PRODUCTO,
                    CODIGO_PRODUCTO, 
                    UNIDAD_MEDIDA, 
                    ID_PRODUCTO_PRESENTACION, 
                    DESCRIPCION_PRESENTACION, 
                    CANTIDAD, 
                    PRECIO_UNITARIO, 
                    EQUIVALENTE, 
                    EQUIVALENCIA, 
                    IGV, 
                    SUB_TOTAL,
                    CANTIDAD_PENDIENTE, 
                    FECHA_ESTIMADA_ENTREGA, 
                    OBSERVACIONES,
                    ESTADO,
                    KEY: UserUtil.getKey()
                }

                const list = [...data?.ORDEN_COMPRA_DETALLE, objProd];
                setData({...data, ORDEN_COMPRA_DETALLE: list}); 
                return MessageUtil('success','En Hora Buena!', 'Se Copió la linea Seleccionada!');
            }
        })
        
    }

    const deleteRow = (row) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Desea Eliminar esta línea?',
            subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
            onConfirm: () => { 
                data?.ORDEN_COMPRA_DETALLE.map((x,idx) => {
                    if ( x.ID === row.ID  && x.ID_ORDEN_COMPRA_DETALLE === row.ID_ORDEN_COMPRA_DETALLE) {
                        data?.ORDEN_COMPRA_DETALLE.splice(idx, 1); 
                    }
                    x.ID = idx + 1;
                })      
                setData({...data, ORDEN_COMPRA_DETALLE: data?.ORDEN_COMPRA_DETALLE}); 
                MessageUtil('success','En Hora Buena!', 'Se Eliminó la linea Seleccionada!');
             }
        })
        
    }

    const addPresentacionSelect = () => {
        if(Object.keys(presentacionSelect).length > 0){
            const { ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, EQUIVALENTE, ID_MONEDA, PRECIO } = presentacionSelect;
            if(data?.ID_MONEDA == ID_MONEDA){
                const list = data?.ORDEN_COMPRA_DETALLE.map(x => {
                    if(x.ID == paramPresentacion.ID){
                        const {CANTIDAD, UNIDAD_MEDIDA} = paramPresentacion;
                        const EQUIVALENCIA = parseFloat(CANTIDAD * EQUIVALENTE).toFixed(3) + ' '  + UNIDAD_MEDIDA;
                        let new_obj = {...paramPresentacion, ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, EQUIVALENTE, EQUIVALENCIA, PRECIO_UNITARIO: PRECIO, };
                        x = {...new_obj};
                    }
                    return x;
                })
                setData({...data, ORDEN_COMPRA_DETALLE: list});
                setOpenModalMarcas(false);
            }
            else{
                return MessageUtil('warning', 'Alerta!', 'Debe Seleccionar una Presentación con la misma moneda seleccionada!');
            }
        }
        else{
            return MessageUtil('warning', 'Alerta!', 'Debe Seleccionar una Presentación!');
        }
    }

    const selectPresentacion = (row) => {
        setPresentacionSelect(row);
    }

    const handleOpenModalMarcas = (row) => {
        if(data?.ID_MONEDA == 0){
            return MessageUtil('warning','Alerta!', 'Debe seleccionar Moneda!');
        }
        setOpenModalMarcas(!openModalMarcas);
        setParamPresentacion(row);
    }

    //Cargamos data de los combos
    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });
    }

    const loadAreasByTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 166,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    }

    const loadProductosByTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 163,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });
    }

    const loadProveedores = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 104,
            fnOk: (resp) => {
                setProveedores(resp.dataList);
            }
        });
    }

    const loadMonedas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 136,
            fnOk: (resp) => {
                setMonedas(resp.dataList);
            }
        });
    }

    const loadDocumentoCompra = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 153,
            fnOk: (resp) => {
                setDocumentos(resp.dataList);
            }
        });
    }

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

    const loadOrdenCompra = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 162,
            params:{ ID_ORDEN_COMPRA: (id === 'new' ? 0 : id) },
            fnOk: (resp) => {
                const ID_TIENDA = resp?.dataObject?.ID_TIENDA;

                loadAreasByTienda(ID_TIENDA);
                loadProductosByTienda(ID_TIENDA);

                if(resp?.dataObject){
                    setData({...resp?.dataObject, ORDEN_COMPRA_DETALLE: JSON.parse(resp?.dataObject?.ORDEN_COMPRA_DETALLE)})
                }
                else{
                    setData({...data})
                }

                setContext({...context, loader: false});
            }
        });
    }

    const editable = (data?.ID_ESTADO == 3 || data?.ID_ESTADO == 4) ? true : false;


    useEffect( () => {
        loadTiendas();
        loadProveedores();
        loadMonedas();
        loadDocumentoCompra();
        loadOrdenCompra();

    }, []);


    return (
        <>
            <Grid container spacing={2} >
                {/**Datos Generales del Proceso */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <Controls.Title>Datos Generales del Proceso</Controls.Title>
                                <div className='div-header-new'>
                                    <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data?.NRO_ORDEN_COMPRA}  </div>
                                    <div className='div-new-update'> { data?.ESTADO } </div>
                                </div>  
                                <br/>    
                                <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} error={errors.ID_TIENDA} value={data?.ID_TIENDA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Áreas" list={areas} name="ID_AREA" onChange={handleInputChange} error={errors.ID_AREA} value={data?.ID_AREA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SearchComponent label="Proveedor" list={proveedores} name="ID_PROVEEDOR" onChange={handleInputChange} error={errors.ID_PROVEEDOR} value={data?.ID_PROVEEDOR}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Ruc" name="RUC" value={data?.RUC || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Moneda" list={monedas} name="ID_MONEDA" onChange={handleInputChange} error={errors.ID_MONEDA} value={data?.ID_MONEDA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Generado El" name="FECHA_REGISTRO" value={DateUtil.dateFormat(data?.FECHA_REGISTRO) || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Solicitado Por" name="USUARIO_SOLICITANTE" value={data?.USUARIO_SOLICITANTE || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Procesado El" name="FECHA_PROCESO" value={DateUtil.dateFormat(data?.FECHA_PROCESO) || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Procesado Por" name="USUARIO_PROCESO" value={data?.USUARIO_PROCESO || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tipo Documento" list={documentos} name="ID_DOCUMENTO_COMPRA" onChange={handleInputChange} error={errors.ID_DOCUMENTO_COMPRA} value={data?.ID_DOCUMENTO_COMPRA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent type="number" label="Tipo de Cambio" name="TIPO_CAMBIO" value={data?.TIPO_CAMBIO || ''} disabled={true}/>
                                    </Grid>  
                                </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
                {/**Ingreso de Artículos */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            {
                                (!editable) &&
                                <Box>
                                    <Controls.Title>Ingreso de Artículos</Controls.Title>
                                    <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                    <Controls.SearchComponent
                                                        label="Ingrese Artículo"
                                                        list={productos || []}
                                                        name="ID_ARTICULO"
                                                        value={articuloSelect}
                                                        onChange={e => setArticuloSelect(e.target.value)}
                                                    />
                                                </Grid>
                                                <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="start">
                                                        <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={add} />
                                                        <Controls.FileComponent title="IMPORTAR" className="button-secondary" icon={ICON.UPLOAD} onChange={loadFile} /> 
                                                    </Stack>
                                                </Grid>
                                            </Stack>                 
                                        </Grid>              
                                    </Grid>
                                </Box>
                            }
                            <br/>
                            <Box>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <TableContainer component={Paper}>
                                            <Table size="small">
                                                <TableHead className={"header-table"}>
                                                    <TableRow>
                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                        <TableCell align="center" sx={{minWidth: '200px !important'}}>ARTÍCULO</TableCell>
                                                        <TableCell align="center" colSpan={2}>MARCA PRESENTACIÓN</TableCell>
                                                        <TableCell align="center">CANT. REQ.</TableCell>
                                                        <TableCell align="center">EQUIVALENTE</TableCell>                                   
                                                        <TableCell align="center">PRECIO UNIT.</TableCell>
                                                        <TableCell align="center">IGV</TableCell>
                                                        <TableCell align="center">SUB TOTAL</TableCell>
                                                        <TableCell align="center">F. ESTIMADA ENTREGA</TableCell>
                                                        <TableCell align="center">OBSERVACIÓN</TableCell>
                                                        <TableCell align="center">CANT. PENDIENTE</TableCell>
                                                        <TableCell align="center">ACCIONES</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {(data?.ORDEN_COMPRA_DETALLE?.length > 0) ? data?.ORDEN_COMPRA_DETALLE?.map((row,i) => (
                                                            <TableRow key={`${row?.ID_ORDEN_COMPRA_DETALLE}_${i}`}>
                                                                <TableCell align="center">{row?.CODIGO_PRODUCTO}</TableCell>
                                                                <TableCell align="center">{row?.NOMBRE_PRODUCTO}</TableCell>
                                                                <TableCell align="center">{row?.DESCRIPCION_PRESENTACION}</TableCell>
                                                                <TableCell align="center"> 
                                                                    {(!editable) && <Controls.ButtonIconComponent title="Buscar Presentación" icon={ICON.SEARCH} onClick={() => handleOpenModalMarcas(row)}/>}
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    {(!editable) ? <Controls.InputComponent className="input-table" type="number" min="0" name="CANTIDAD" onChange={e => handleInputTableChange(e,i)} value={row?.CANTIDAD || ''} format="decimal" dec={3}/> : parseFloat(row?.CANTIDAD).toFixed(3)}       
                                                                </TableCell>
                                                                <TableCell align="center">{row?.EQUIVALENCIA}</TableCell>
                                                                <TableCell align="center">
                                                                    {(!editable) ? <Controls.InputComponent className="input-table" type="number" min="0" name="PRECIO_UNITARIO" onChange={e => handleInputTableChange(e,i)} value={row?.PRECIO_UNITARIO || ''} format="decimal" dec={3}/>  : parseFloat(row?.PRECIO_UNITARIO).toFixed(3) }      
                                                                </TableCell>
                                                                <TableCell align="center">{parseFloat(row?.IGV).toFixed(3)}</TableCell>
                                                                <TableCell align="center">{parseFloat(row?.SUB_TOTAL).toFixed(3)}</TableCell>
                                                                <TableCell align="center">
                                                                    {(!editable) ? <Controls.InputComponent className="input-table" type="date" name="FECHA_ESTIMADA_ENTREGA" onChange={e => handleInputTableChange(e,i)} value={row?.FECHA_ESTIMADA_ENTREGA || ''} /> : DateUtil.dateFormat(row?.FECHA_ESTIMADA_ENTREGA)} 
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    {(!editable) ? <Controls.InputComponent className="input-table" name="OBSERVACIONES" onChange={e => handleInputTableChange(e,i)} value={row?.OBSERVACIONES || ''} /> : row?.OBSERVACIONES}   
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    {(!editable) ? <Controls.InputComponent className="input-table" type="number" min="0" name="CANTIDAD_PENDIENTE" onChange={e => handleInputTableChange(e,i)} value={row?.CANTIDAD_PENDIENTE || ''} format="decimal" dec={3}/> : parseFloat(row?.CANTIDAD_PENDIENTE).toFixed(3)}      
                                                                </TableCell>
                                                                <TableCell align="center"> 
                                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                                        <Controls.ButtonIconComponent title="Historial" icon={ICON.HISTORY} onClick={() => setOpenModalHistorial({...openModalHistorial, open: true, param: row?.ID_PRODUCTO}) }/>
                                                                        { (!editable) && <Controls.ButtonIconComponent title="Copiar Linea" icon={ICON.ADD} onClick={() => copyLine(row) }/> }
                                                                        { (!editable) && <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteRow(row) }/> }
                                                                        { (!editable) && <Controls.ButtonIconComponent title="Listo" icon={ICON.CHECK} onClick={() => {}}/> }
                                                                    </Stack>
                                                                </TableCell>
                                                            </TableRow>
                                                    )) : <></>}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Grid>
                                </Grid>
                            </Box>
                            <br/>
                            <Box>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={3} lg={6} xl={6} xxl={6}> </Grid>  
                                    <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Sub Total" name="SUB_TOTAL" value={parseFloat(data?.MONTO_BRUTO).toFixed(3) || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                        <Controls.InputComponent label="IGV" name="IGV" value={parseFloat(data?.IGV).toFixed(3) || ''} disabled={true}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Total" name="TOTAL" value={parseFloat(data?.MONTO_TOTAL).toFixed(3) || ''} disabled={true}/>
                                    </Grid>  
                                </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
            <br/>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                            <Controls.AuditoriaComponent value={data}/>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backUrl} />
                                {(data?.ID_ESTADO != 0 && data?.ID_ESTADO != 4) ? <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CLOSE} onClick={() => save(4)} /> : null}
                                {(data?.ID_ESTADO == 0) ? <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={() => save(1)} /> : null}
                                {(data?.ID_ESTADO == 1) ? <Controls.ButtonComponent title="GENERAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(2)} /> : null}
                                {(data?.ID_ESTADO == 2) ? <Controls.ButtonComponent title="PROCESAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(3)} /> : null}
                            </Stack>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>

            <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>

            {(openModalMarcas) ? <ModalSearchPresentaciones handleOpen={openModalMarcas} handleClose={() => setOpenModalMarcas(!openModalMarcas)} params={paramPresentacion} selectPresentacion={selectPresentacion} addPresentacion={addPresentacionSelect}/> : null}

            {(openModalHistorial.open) ? <ModalHistorial handleOpen={openModalHistorial.open} handleClose={() => setOpenModalHistorial({...openModalHistorial, open: false})} params={openModalHistorial.param}/> : null}

        </>
    )
});


const ModalHistorial = ({handleOpen, handleClose, params}) => {
        
    const { push } = useHistory();  
    const [ list, setList ] = useState([]);    
    const [ list2, setList2 ] = useState([]);  
    
    const searchDocumentos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 158,
            params: {ID_SOLICITUD_COMPRA: params} ,
            fnOk: (resp) => {
                setList(resp.dataList);
            }
        });
    }


    const headTable = [  
        { name: 'FECHA'},    
        { name: 'N° ORDEN COMPRA'},
        { name: 'CÓDIGO ARTÍCULO'},
        { name: 'NOMBRE ARTÍCULO'},
        { name: 'MARCA Y PRESENTACIÓN'},
        { name: 'PROVEEDOR'},
        { name: 'MONEDA'},
        { name: 'CANTIDAD'},
        { name: 'PRECIO'},
        { name: 'VALOR'},
    ];

    const headTable2 = [  
        { name: 'FECHA Y HORA'},    
        { name: 'DOCUMENTO DE INGRESO'},
        { name: 'PROVEEDOR'},
        { name: 'PRESENTACIÓN'},
        { name: 'MONEDA'},
        { name: 'CANTIDAD'},
        { name: 'PRECIO'},
        { name: 'VALOR'},
    ];


    useEffect(() => {
        searchDocumentos();
    }, [])

    return (
        <>
            <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Historial de Producto" maxWidth="md">
                <Grid container spacing={2}>            
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <React.Fragment>
                                <Box sx={{ width: '100%' }}>  
                                    <Controls.Title>Historial de Compras del Producto</Controls.Title>
                                    <TableContainer component={Paper}>
                                        <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                                        <TableHead className={"header-table"}>
                                            <TableRow>
                                                {
                                                    headTable?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                                                }
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                        {(list?.length > 0) ? list.map((row,i) => {
                                            return(
                                                <TableRow key={row.ID_ORDEN_COMPRA}>                 
                                                    <TableCell align="center">{row.ORDEN_COMPRA}</TableCell>              
                                                    <TableCell align="center">{row.PRODUCTOS}</TableCell>
                                                    <TableCell align="center">{row.PROVEEDOR}</TableCell>    
                                                </TableRow>
                                                )
                                            }) : <></>}
                                        </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            </React.Fragment>
                        </Paper>

                        <br/>

                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <React.Fragment>
                                <Box sx={{ width: '100%' }}>  
                                    <Controls.Title>Historial de Ingresos</Controls.Title>
                                    <TableContainer component={Paper}>
                                        <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
                                        <TableHead className={"header-table"}>
                                            <TableRow>
                                                {
                                                    headTable2?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                                                }
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                        {(list2?.length > 0) ? list2.map((row,i) => {
                                            return(
                                                <TableRow key={row.ID_ORDEN_COMPRA}>                 
                                                    <TableCell align="center">{row.ORDEN_COMPRA}</TableCell>              
                                                    <TableCell align="center">{row.PRODUCTOS}</TableCell>
                                                    <TableCell align="center">{row.PROVEEDOR}</TableCell>     
                                                </TableRow>
                                                )
                                            }) : <></>}
                                        </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            </React.Fragment>
                        </Paper>
                                

                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2} sx={{ pl: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <React.Fragment>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="Volver" className="button-primary" icon={ICON.BACK} onClick={handleClose}/>
                                </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </Controls.ModalComponent>
        </>
    )
}