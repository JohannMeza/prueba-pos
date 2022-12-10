import React, { useEffect, useState, memo, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Context } from '../../../../framework/layout/ContainerLayout';
import Controls from '../../../../framework/components/Controls';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, Paper, Box } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import { DateUtil } from '../../../../util/DateUtil';
import { ModalSearchPresentaciones } from '../../modals/ModalPresentacion';
import { ConfiguracionComponent } from '../storage/ConfiguracionComponent';
import { FileUtil } from '../../../../util/FileUtil';

export const SolicitudCompraDetailPage = memo(() => {
    const { push } = useHistory();  
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    
    const initialValues = {
        ID_SOLICITUD_COMPRA: 0, 
        NRO_SOLICITUD_COMPRA: '', 
        ID_TIENDA: 0, 
        ID_AREA: 0, 
        ID_ESTADO: 0, 
        ESTADO: 'NUEVO', 
        USUARIO_ESTADO: '', 
        SOLICITUD_COMPRA_DETALLE: [],
        ID_ARTICULO: 0,
    };
    
    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('ID_AREA' in fieldValues){
            temp.ID_AREA = (fieldValues.ID_AREA == 0) ? 'Seleccionar Área!' : '';
        }

        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    //Hook general para los values, campos requeridos y el change
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
    
    const [ disabled ] = ConfiguracionComponent(data);

    const [ areas, setAreas ] = useState([]);
    const [ tiendas, setTiendas ] = useState([]);
    const [ productos, setProductos ] = useState([]);
    const [ proveedores, setProveedores ] = useState([]);
    const [ articuloSelect, setArticuloSelect ] = useState(0);
    const [ openModalMarcas, setOpenModalMarcas ] = useState(false);
    const [ openModalDocumentos, setOpenModalDocumentos ] = useState({open: false, param: 0});
    const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
    const [ presentacionSelect, setPresentacionSelect ] = useState({}); 
    const [ paramPresentacion, setParamPresentacion ] = useState({}); 


    const handleInputChange = (e) => {
        
        handleInputFormChange(e);
        const { name, value } = e.target;

        if(name == 'ID_TIENDA'){
            loadAreasByTienda(value);
        }
        if(name == 'ID_AREA'){
            loadProductosByTienda(data.ID_TIENDA, value);
        }
    }

    const addPresentacionSelect = () => {
        if(Object.keys(presentacionSelect).length > 0){
            const { ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, ID_PROVEEDOR, PROVEEDOR, EQUIVALENTE, ID_MONEDA, TIPO_DOCUMENTO, PRECIO } = presentacionSelect;
            const list = data.SOLICITUD_COMPRA_DETALLE.map(x => {
                if(x.ID == paramPresentacion.ID){
                    const {CANTIDAD, UNIDAD_MEDIDA} = paramPresentacion;
                    const EQUIVALENCIA = parseFloat(CANTIDAD * EQUIVALENTE).toFixed(2) + ' '  + UNIDAD_MEDIDA;
                    let new_obj = {...paramPresentacion, ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, ID_PROVEEDOR, PROVEEDOR, EQUIVALENTE, EQUIVALENCIA, ID_MONEDA, TIPO_DOCUMENTO, PRECIO, };
                    x = {...new_obj};
                }
                return x;
            })
            setData({...data, SOLICITUD_COMPRA_DETALLE: list});
            setOpenModalMarcas(false);
        }
        else{
            return MessageUtil('warning', 'Alerta!', 'Debe Seleccionar una Presentación!');
        }
    }

    const selectPresentacion = (row) => {
        setPresentacionSelect(row);
    }

    const handleOpenModalMarcas = (row) => {
        setOpenModalMarcas(!openModalMarcas);
        setParamPresentacion(row);
    }

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/compras/solicitud-compra/solicitud-compra-admin')

    const saveByEstados = (ID_ESTADO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 149,
            params: {...data, ID_ESTADO},
            fnOk: (resp) => {
                let message = resp?.message;

                if(ID_ESTADO == 3){
                    setOpenModalDocumentos({...openModalDocumentos, open: true, param: resp?.dataObject?.ID_SOLICITUD_COMPRA})
                }
                else{
                    if(resp?.error){
                        backUrl();
                        return MessageUtil("error","Ocurrió un Error", message);
                    } 
                    else {
                        backUrl();
                        return MessageUtil("success","En Hora buena!", message);
                    }
                }
            }
        }); 
    }

    const save = (ID_ESTADO) => {
        if(validate()){
            const cant_detalle = data?.SOLICITUD_COMPRA_DETALLE?.length;

            if(ID_ESTADO == 1){
                if( cant_detalle == 0 ){
                    return MessageUtil("warning","Alerta", "No es posible Guardar sin artículos agregados!");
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
                let array_cantidad = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.CANTIDAD <= 0);
                
                if( cant_detalle == 0 ){
                    return MessageUtil("warning","Alerta", "No es posible Generar sin artículos agregados!");
                }
                if( array_cantidad.length == cant_detalle ){
                    return MessageUtil("warning","Alerta", "No es Posible generar la solicitud sin cantidad requerida!");
                }
                else{
                    setConfirmDialog({
                        isOpen: true,
                        title: 'Los productos sin Cantidad se borrarán, ¿Deseas Generar de todos modos?',
                        subTitle: `Solicitud # ${data.NRO_SOLICITUD_COMPRA}`,
                        onConfirm: () => { 
                            if(data.SOLICITUD_COMPRA_DETALLE.length != 1){
                                data.SOLICITUD_COMPRA_DETALLE.map((x,idx) => {
                                    if(x.CANTIDAD == '' || x.CANTIDAD == 0){
                                        data.SOLICITUD_COMPRA_DETALLE.splice(idx, 1); 
                                    }
                                    x.ID = idx + 1;
                                })      
                                setData({...data, SOLICITUD_COMPRA_DETALLE: data.SOLICITUD_COMPRA_DETALLE}); 
                            }
                            saveByEstados(ID_ESTADO);
                        }
                    })
                    
                }
                
            }
    
            if(ID_ESTADO == 3){
                let array_cant_pres = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.ID_PRODUCTO_PRESENTACION == 0);
                if(array_cant_pres.length > 0){
                    return MessageUtil("warning","Alerta", "Todos los Artículos deben tener Marca y Presentación!");
                }

                let array_cant_prov = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.ID_PROVEEDOR == 0);
                if(array_cant_prov.length > 0){
                    return MessageUtil("warning","Alerta", "Todos los Productos deben tener Proveedor!");
                }

                let array_cantidad = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.CANTIDAD <= 0);
                if(array_cantidad.length > 0){
                    return MessageUtil("warning","Alerta", "Todas las cantidades deben ser mayores a 0!");
                }
    
                let array_fechas = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.FECHA_ENTREGA == '');
                if(array_fechas.length > 0){
                    return MessageUtil("warning","Alerta", "Todas los artículos deben tener Fecha de Entrega!");
                }

                let array_fechas_actual = data?.SOLICITUD_COMPRA_DETALLE?.filter( x => x.FECHA_ENTREGA < DateUtil.getDate);
                if(array_fechas_actual.length > 0){
                    return MessageUtil("warning","Alerta", "Todas las Fecha de Entrega no deben ser menor a la Fecha Actual!");
                }
    
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Procesar la Solicitud?',
                    subTitle: `# ${data.NRO_SOLICITUD_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
    
            }
    
            if(ID_ESTADO == 4){
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Anular la Solicitud?',
                    subTitle: `# ${data.NRO_SOLICITUD_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }

            if(ID_ESTADO == 5){
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Eliminar la Solicitud?',
                    subTitle: `# ${data.NRO_SOLICITUD_COMPRA}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }
        }
        
    }

    const handleInputTableChange = (e, index) => {
        const list = [...data.SOLICITUD_COMPRA_DETALLE];
        const { name, value, type, checked } = e?.target;
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        let equivalencia = list[index]["EQUIVALENTE"] * list[index]["CANTIDAD"]; 
        list[index]["EQUIVALENCIA"] = parseFloat(equivalencia).toFixed(3) + ' ' + list[index]["UNIDAD_MEDIDA"];
        setData({...data, SOLICITUD_COMPRA_DETALLE: list});
    };

    const add = () => {      
        if(articuloSelect !== 0){
            const objArticulo = productos.find(x => x.value == articuloSelect);
            const objProd = {
                ID: parseInt(data?.SOLICITUD_COMPRA_DETALLE?.length + 1), 
                ID_SOLICITUD_COMPRA_DETALLE: 0,
                ID_PRODUCTO: objArticulo.value,
                NOMBRE_PRODUCTO: objArticulo.label,
                CODIGO_PRODUCTO: objArticulo.CODIGO_PRODUCTO, 
                UNIDAD_MEDIDA: objArticulo.UNIDAD_MEDIDA, 
                ID_PRODUCTO_PRESENTACION: 0,
                DESCRIPCION_PRESENTACION: '',
                ID_PROVEEDOR: 0,
                ID_MONEDA: 0,
                EQUIVALENTE: 0,
                EQUIVALENCIA: '',
                CANTIDAD: 0,
                FECHA_ENTREGA: DateUtil.getDateFormat(),
                OBSERVACION: '',
                ESTADO: true,
                KEY: UserUtil.getKey(),
                TIPO_DOCUMENTO: ''
            }
            const list = [...data.SOLICITUD_COMPRA_DETALLE, objProd];
            setData({...data, SOLICITUD_COMPRA_DETALLE: list}); 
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
                const { ID_PRODUCTO, NOMBRE_PRODUCTO, CODIGO_PRODUCTO, UNIDAD_MEDIDA, ID_PRODUCTO_PRESENTACION, DESCRIPCION_PRESENTACION, ID_PROVEEDOR, ID_MONEDA, EQUIVALENTE, EQUIVALENCIA, CANTIDAD, FECHA_ENTREGA, OBSERVACION, ESTADO, TIPO_DOCUMENTO, ID } = row;
                const new_array = data.SOLICITUD_COMPRA_DETALLE.map(x => {
                    if(x.ID > ID){
                        x.ID = x.ID + 1;
                    }
                    return x;
                })
                const objProd = {
                    ID: parseInt(ID + 1), 
                    ID_SOLICITUD_COMPRA_DETALLE: 0,
                    ID_PRODUCTO,
                    NOMBRE_PRODUCTO,
                    CODIGO_PRODUCTO, 
                    UNIDAD_MEDIDA, 
                    ID_PRODUCTO_PRESENTACION,
                    DESCRIPCION_PRESENTACION,
                    ID_PROVEEDOR,
                    ID_MONEDA,
                    EQUIVALENTE,
                    EQUIVALENCIA,
                    CANTIDAD,
                    FECHA_ENTREGA,
                    OBSERVACION,
                    ESTADO,
                    KEY: UserUtil.getKey(),
                    TIPO_DOCUMENTO
                }

                const list = [...new_array, objProd];
                setData({...data, SOLICITUD_COMPRA_DETALLE: list.sort((a,b) => a.ID - b.ID)}); 
                MessageUtil('success','En Hora Buena!', 'Se Copió la linea Seleccionada!');
            }
        })
        
    }

    const deleteRow = (row) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Desea Eliminar esta línea?',
            subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
            onConfirm: () => { 
                data.SOLICITUD_COMPRA_DETALLE.map((x,idx) => {
                    if ( x.ID === row.ID  && x.ID_SOLICITUD_COMPRA_DETALLE === row.ID_SOLICITUD_COMPRA_DETALLE) {
                        data.SOLICITUD_COMPRA_DETALLE.splice(idx, 1); 
                    }
                    x.ID = idx + 1;
                })      
                setData({...data, SOLICITUD_COMPRA_DETALLE: data.SOLICITUD_COMPRA_DETALLE}); 

                if(row.ID_SOLICITUD_COMPRA_DETALLE != 0){
                    LoadUtil.loadByQueryId({
                        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                        queryId: 291,
                        params: {ID_SOLICITUD_COMPRA_DETALLE: row.ID_SOLICITUD_COMPRA_DETALLE},
                    });
                }

                MessageUtil('success','En Hora Buena!', 'Se Eliminó la linea Seleccionada!');
             }
        })
        
    }

    //Cargamos data de los combos
    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
                if(id == 'new'){
                    if (resp.dataList?.length === 1) {
                        setData({...data, ID_TIENDA: resp.dataList[0].value})
                    }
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
                setAreas(resp.dataList);
            }
        });
    }

    const loadProductosByTienda = (ID_TIENDA, ID_AREA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 163,
            params: {ID_TIENDA, ID_AREA},
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });
    }

    const loadProveedores = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 244,
            fnOk: (resp) => {
                setProveedores(resp.dataList);
            }
        });
    }

    const loadFile = (evt) => {
        setLoader(true);
        const [file] = evt?.target?.files;
        const reader = new FileReader();
    
        reader.onload = (evt) => {
            const data_file = FileUtil.readExcelFile(evt.target.result);
            
            const array_data = data_file.map(x => {
                return {
                    ...x,
                    CANT_REQ: parseFloat(x.CANT_REQ)
                }
            })
    
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
                queryId: 245,
                params: {JSON_DATA: array_data, ID_TIENDA: data.ID_TIENDA, ID_AREA: data.ID_AREA},
                fnOk: (resp) => {
                    const detalle = data.SOLICITUD_COMPRA_DETALLE;
                    let total_detalle = detalle.length;
                    const new_detalle = resp.dataList.map(x => {
                        
                        total_detalle++;
                        return {
                            ...x,
                            ID: total_detalle
                        }
                    })
                    setData({...data, SOLICITUD_COMPRA_DETALLE: [...detalle, ...new_detalle]});
                    setLoader(false);
                }
            });
    
        };
        reader.readAsBinaryString(file);
    }

    const loadSolicitudCompra = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 151,
            params:{ ID_SOLICITUD_COMPRA: (id === 'new' ? 0 : id) },
            fnOk: (resp) => {
                if(resp?.dataObject){
                    const ID_TIENDA = resp?.dataObject?.ID_TIENDA || 0;
                    const ID_AREA = resp?.dataObject?.ID_AREA || 0;

                    loadAreasByTienda(ID_TIENDA);
                    loadProductosByTienda(ID_TIENDA, ID_AREA);

                    setData({
                        ...data,
                        ...resp?.dataObject, 
                        SOLICITUD_COMPRA_DETALLE: JSON.parse(resp?.dataObject?.SOLICITUD_COMPRA_DETALLE)
                    })
                }
                else{
                   setData({...data})
                }
                
                setLoader(false);
            }
        });
    }

    useEffect( () => {
        loadTiendas();
        loadProveedores();
        loadSolicitudCompra();
    }, []);
    
    return (
        <>
            <Grid container spacing={2} >
                {/**Datos Generales del Proceso */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }}>
                        <Box >
                            <Controls.Title>Datos Generales del Proceso</Controls.Title>
                            <div className='div-header-new'>
                                <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data.NRO_SOLICITUD_COMPRA}  </div>
                                <div className='div-new-update'> { data.ESTADO } </div>
                            </div>  
                            <br/>    
                            <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} error={errors.ID_TIENDA} value={data.ID_TIENDA || 0} disabled={disabled.ID_TIENDA}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <Controls.SelectComponent label="Áreas" list={areas} name="ID_AREA" onChange={handleInputChange} error={errors.ID_AREA} value={data.ID_AREA || 0} disabled={disabled.ID_AREA}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <Controls.InputComponent name="USUARIO_ESTADO" onChange={handleInputChange} value={data.USUARIO_ESTADO || ''} disabled={disabled.USUARIO_ESTADO}/>
                                </Grid>  
                            </Grid>
                        </Box>
                    </Paper>
                </Grid>
                {/**Ingreso de Artículos */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        {
                            (disabled.GENERAL) &&
                            <Box>
                                <Controls.Title>Ingreso de Artículos</Controls.Title>
                                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <Stack direction="row" spacing={2} alignItems="center" justifyContent="flex-start">
                                            <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <Controls.SearchComponent
                                                    label="Ingrese Artículo"
                                                    list={productos || []}
                                                    value={articuloSelect || 0}
                                                    onChange={(ev) => setArticuloSelect(ev.target.value)}
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <Stack direction="row" spacing={2} alignItems="center" justifyContent="flex-start">
                                                    <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={add} />
                                                    <Controls.FileComponent title="IMPORTAR" className="button-secondary" icon={ICON.UPLOAD} onChange={loadFile} disabled={(data.ID_TIENDA == 0 || data.ID_AREA == 0 ) ? true : false} /> 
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
                                                    <TableCell>CÓDIGO</TableCell>
                                                    <TableCell>ARTÍCULO</TableCell>
                                                    <TableCell colSpan={2}>MARCA PRESENTACIÓN</TableCell>
                                                    <TableCell>PROVEEDOR</TableCell>
                                                    <TableCell>CANT. REQ.</TableCell>
                                                    <TableCell>EQUIVALENTE</TableCell>                                   
                                                    <TableCell>F. ESTIMADA ENTREGA</TableCell>
                                                    <TableCell>OBSERVACIÓN</TableCell>
                                                    {(disabled.GENERAL) && <TableCell align="center">ACCIONES</TableCell>}
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {(data.SOLICITUD_COMPRA_DETALLE?.length > 0) ? data.SOLICITUD_COMPRA_DETALLE?.map((row,i) => (
                                                    <TableRow key={`${row?.ID_SOLICITUD_COMPRA_DETALLE}_${i}`}>
                                                            <TableCell>{row?.CODIGO_PRODUCTO}</TableCell>
                                                            <TableCell>{row?.NOMBRE_PRODUCTO}</TableCell>
                                                            <TableCell>{row?.DESCRIPCION_PRESENTACION}</TableCell>
                                                            <TableCell> 
                                                                {(disabled.GENERAL) && <Controls.ButtonIconComponent title="Buscar Presentación" icon={ICON.SEARCH} onClick={() => handleOpenModalMarcas(row)}/>}
                                                            </TableCell>
                                                            <TableCell>
                                                                {(disabled.GENERAL) ? <Controls.SearchComponent className="input-table" list={proveedores} name="ID_PROVEEDOR" value={row?.ID_PROVEEDOR || 0} onChange={(ev) => handleInputTableChange(ev, i)} /> : row?.PROVEEDOR}
                                                            </TableCell>
                                                            <TableCell>
                                                                {(disabled.GENERAL) ? <Controls.InputComponent className="input-table" type="decimal" min={0} name="CANTIDAD" onChange={e => handleInputTableChange(e,i)} value={row?.CANTIDAD|| ''} error={errors[`CANTIDAD_${i}`]} /> : parseFloat(row?.CANTIDAD).toFixed(3)}      
                                                            </TableCell>
                                                            <TableCell>{row?.EQUIVALENCIA}</TableCell>
                                                            <TableCell>
                                                                {(disabled.GENERAL) ? <Controls.InputComponent className="input-table" type="date" name="FECHA_ENTREGA" min={DateUtil.getDate} onChange={e => handleInputTableChange(e,i)} value={row?.FECHA_ENTREGA || ''}/> : DateUtil.dateFormat(row?.FECHA_ENTREGA) }  
                                                            </TableCell>
                                                            <TableCell>
                                                                {(disabled.GENERAL) ? <Controls.InputComponent className="input-table" name="OBSERVACION" onChange={e => handleInputTableChange(e,i)} value={row?.OBSERVACION || ''} /> :  row?.OBSERVACION}  
                                                            </TableCell>
                                                            {
                                                                (disabled.GENERAL) &&
                                                                <TableCell align="center"> 
                                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                                        <Controls.ButtonIconComponent title="Copiar Linea" icon={ICON.ADD} onClick={() => copyLine(row) }/>
                                                                        <Controls.ButtonIconComponent title="Eliminar" color="error" icon={ICON.DELETE} onClick={() => deleteRow(row) }/>
                                                                    </Stack>
                                                                </TableCell>
                                                            }
                                                    </TableRow>
                                                )) : <></>}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
            <br/>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <Box >
                            <Controls.AuditoriaComponent value={data}/>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={() => {
                                    if(data.ID_ESTADO == 1 || data.ID_ESTADO == 2){
                                        setConfirmDialog({
                                            isOpen: true,
                                            title: 'Está seguro que desea volver a la pantalla Principal?',
                                            subTitle: `Primero deberá guardar los cambios realizados, en caso los tenga!`,
                                            onConfirm: () => { 
                                                backUrl(); 
                                            }
                                        })
                                    }
                                    else{
                                        backUrl();
                                    }
                                }}/>
                                {(disabled.BTN_ELIMINAR) && <Controls.ButtonComponent title="ELIMINAR" className="button-danger" icon={ICON.CANCEL} onClick={() => save(5)}/>}
                                {(disabled.BTN_ANULAR) && <Controls.ButtonComponent title="ANULAR" className="button-danger" icon={ICON.CANCEL} onClick={() => save(4)}/>}
                                {(disabled.BTN_GUARDAR) && <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={() => save(1)}/>}
                                {(disabled.BTN_GENERAR) && <Controls.ButtonComponent title="GENERAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(2)}/>}
                                {(disabled.BTN_PROCESAR) && <Controls.ButtonComponent title="PROCESAR" className="button-principal" icon={ICON.CHECK} onClick={() => save(3)}/>}
                            </Stack>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            <Controls.ConfirmComponent confirmDialog={confirmDialog} setConfirmDialog={setConfirmDialog}/>

            {(openModalMarcas) ? <ModalSearchPresentaciones handleOpen={openModalMarcas} handleClose={() => setOpenModalMarcas(!openModalMarcas)} params={paramPresentacion} selectPresentacion={selectPresentacion} addPresentacion={addPresentacionSelect}/> : null}

            {(openModalDocumentos.open) ? <ModalDocumentosGenerados handleOpen={openModalDocumentos.open} handleClose={() => setOpenModalDocumentos({...openModalDocumentos, open: false})} params={openModalDocumentos.param}/> : null}
        </>
    )
});

const ModalDocumentosGenerados = ({handleOpen, handleClose, params}) => {
        
    const { push } = useHistory();  
    const [ list, setList ] = useState([]);    
    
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

    const backUrl = () => push('/compras/solicitud-compra/solicitud-compra-admin'); 

    const headTable = [  
        { name: 'N° ORDEN COMPRA'},    
        { name: 'N° PRODUCTOS'},
        { name: 'PROVEEDOR'},
        { name: 'DETALLE'},
    ];

    const close = () => {
        handleClose();
        backUrl();
    }

    useEffect(() => {
        searchDocumentos();
    }, [])

    return (
        <>
            <Controls.ModalComponent handleOpen={handleOpen} handleClose={close} title="Lista de Ordenes de Compra Generadas" maxWidth="md">
                <Grid container spacing={2}>            
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <React.Fragment>
                                <Box sx={{ width: '100%' }}>  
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
                                                    <TableCell align="center">
                                                        <Controls.ButtonComponent title="Ver Detalle" className="button-primary" icon={ICON.SEARCH} onClick={() => push(`/compras/orden-compra/orden-compra/${row.ID_ORDEN_COMPRA}`)}/>
                                                    </TableCell>         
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
                                    <Controls.ButtonComponent title="Aceptar" className="button-primary" icon={ICON.CHECK} onClick={backUrl}/>
                                </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </Controls.ModalComponent>
        </>
    )
}