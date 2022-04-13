import React, { memo, useState, useEffect, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import { Save } from "@material-ui/icons";
import { Add } from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Button, Paper, Box, Grid, FormControlLabel, Switch, Typography, Stack, Table, TableCell, TableHead, TableBody, TableRow, TableContainer, Tab, Autocomplete, TextField } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import SearchComponent from '../../../../framework/components/form/search/SearchComponent';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import DeleteIcon from '@mui/icons-material/Delete';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import IconButton from '@mui/material/IconButton';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AuditoriaComponent from '../../../../framework/components/form/footer/AuditoriaComponent';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import RadioComponent from '../../../../framework/components/form/radio/RadioComponent';

export const ProductosDetailPage = memo(({params}) => {
    const [value, setValue] = React.useState('1');
    const { push } = useHistory();
    const param = JSON.parse(localStorage.getItem('param'));
    const [ openModalMarcas, setOpenModalMarcas ] = useState(false);
    const [ familias, setFamilias] = useState([]);
    const [ subFamilias, setSubFamilias] = useState([]);
    const [ articulos, setArticulos] = useState([]);
    const [ articulosNoVenta, setArticulosNoVenta ] = useState([]);
    const [ tiendas, setTiendas] = useState([]);
    const [ dataArticulo, setDataArticulo] = useState({});
    const [ dataArticuloReceta, setDataArticuloReceta] = useState({});
    const [ areas, setAreas] = useState([]);
    const [ dataAreasReceta, setDataAreasReceta ] = useState({})
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    
    const [ data, setData ] = useState({ 
        CODIGO_PRODUCTO: '', 
        ID_FAMILIA: param.ID_FAMILIA, 
        ID_SUB_FAMILIA: param.ID_SUB_FAMILIA, 
        NOMBRE_PRODUCTO: '', 
        OBSERVACIONES: '', 
        NOMBRE_CORTO: '', 
        CODIGO_SAP:'', 
        ID_UNIDAD_KARDEX: 0, 
        ID_UNIDAD_COSTO: 0, 
        FACTOR_CONVERSION: 0, 
        ID_TIPO_PRODUCTO: param.ID_TIPO_PRODUCTO,
        USUARIO_CREACION: '', 
        FECHA_CREACION: '', 
        USUARIO_MODIFICACION: '', 
        FECHA_MODIFICACION: '', 
        ESTADO: true, 
        CONTROL_DIARIO: true, 
        APLICA_PERCEPCION: false, 
        PORCENTAJE_PERCEPCION: 0,  
        TIPO_PROCESAMIENTO: 0,  
        TIPO_PRODUCTO_VENTA: 0,      
        ARTICULOS: [], 
        ARTICULOS_RECETA: [], 
        COSTO_TOTAL_INSUMOS: 0, 
        OBJ_UNIDAD_KARDEX: {}, 
        OBJ_UNIDAD_COSTO: {},
        PRODUCTO_PRESENTACIONES: [],
        PRODUCTO_TIENDAS: [],
        PRODUCTO_TIENDA_AREAS: [],
        TIENDAS: [],
        AREAS: [],
        ID_PRODUCTO_TIENDA: 0
    } );    
    
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ unidades, setUnidades ] = useState([]);
    const [ proveedor, setProveedor ] = useState([]);
    const [ moneda, setMoneda ] = useState([]);


    // const gridPorciones = useRef([]);
    const handleInputChange = ({ target }) => {    
        setData({ ...data, [ target.name ]: ((target.type === 'checkbox') ? target.checked : target.value) });
    }
    
    const handleInputTableChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.ARTICULOS];
        list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
        setData({...data, ARTICULOS: list});
    };

    const handleInputTableRecetaChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.ARTICULOS_RECETA];
        list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
        list[index]["SUB_TOTAL"] = list[index]["CANTIDAD"] * list[index]["PRECIO_UNIDAD"];
        let sum = 0;
        list.forEach(x => sum += x.SUB_TOTAL);
        setData({...data, ARTICULOS_RECETA: list, COSTO_TOTAL_INSUMOS: parseFloat(sum).toFixed(3)});

    };

    const handleInputTableMarcasChange = (e, index, name_object = null) => {
        const list = [...data.PRODUCTO_PRESENTACIONES];
        if(e?.target){
            const { name, value } = e?.target;
            list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
        }
        else{
            list[index][name_object] = e || {};
            if(name_object === 'OBJ_PROVEEDOR'){
                list[index]["ID_PROVEEDOR"] = e?.value;
                list[index]["PROVEEDOR"] = e?.label;
            }
            else if(name_object === 'OBJ_MONEDA'){
                list[index]["ID_MONEDA"] = e?.value;
                list[index]["MONEDA"] = e?.label;
            }
        }
        setData({...data, PRODUCTO_PRESENTACIONES: list});
    };

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/almacen/productos/productos-admin'); 

    const save = () => {
        if(data.NOMBRE_PRODUCTO == ''){
          return MessageUtil('warning', 'Alerta!', 'Descripción de Artículo es requerido!');
        }
        if(data.NOMBRE_CORTO == ''){
          return MessageUtil('warning', 'Alerta!', 'Descripción Resumida es requerido!');
        }
        if(data.ID_UNIDAD_KARDEX == ''){
          return MessageUtil('warning', 'Alerta!', 'La unidad de Inventario es requerido!')
        }
        if(data.ID_UNIDAD_COSTO == ''){
          return MessageUtil('warning', 'Alerta!', 'La unidad de Costos es requerido!');
        }
        if(data.FACTOR_CONVERSION == ''){
          return MessageUtil('warning', 'Alerta!', 'El Factor de conversión es requerido!')
        }

        if(data.TIPO_PROCESAMIENTO == 3){
            if(data.ARTICULOS_RECETA.length > 0){
                let articulos_cero = data.ARTICULOS_RECETA.filter( x => x.CANTIDAD == 0);
                if(articulos_cero.length > 0){
                    return MessageUtil('warning', 'Alerta!', 'Tiene productos de receta con cantidad 0!')
                }
            }
            else{
                return MessageUtil('warning', 'Alerta!', 'El tipo de procesamiento es receta base, por favor agrege las artículos.')
            }
        }
        
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 56,
            params: {...data, ID_PRODUCTO: (id === 'new' ? 0 : id), ARTICULOS_PORCIONAMIENTO: JSON.stringify(data.ARTICULOS), ARTICULOS_RECETA: JSON.stringify(data.ARTICULOS_RECETA), OBJ_UNIDAD_KARDEX: '', OBJ_UNIDAD_COSTO:'', PRODUCTO_PRESENTACIONES: JSON.stringify(data.PRODUCTO_PRESENTACIONES)},
            fnOk: (resp) => {
                let message = resp?.message;
                backUrl()
                MessageUtil('success', 'En hora buena!', message) 
            }
        });
    }
    const cargarFamilias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            fnOk: (resp) => {
                setFamilias(resp.dataList);
            }
        });
    }

    const cargarSubFamilias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 95,
            fnOk: (resp) => {
                setSubFamilias(resp.dataList);
            }
        });
    }

    const cargarUnidades = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 93,
            fnOk: (resp) => {
                setUnidades(resp.dataList);
            }
        });
    }

    const cargarArticulos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 92,
            fnOk: (resp) => {
                setArticulos(resp.dataList);
            }
        });
    }
    const cargarArticulosNoVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 135,
            fnOk: (resp) => {
                setArticulosNoVenta(resp.dataList);
            }
        });
    }

    const cargarTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });
    }

    const cargarAreas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 90,
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    }

    const cargarProveedor = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 104,
            fnOk: (resp) => {
                setProveedor(resp.dataList);
            }
        });
    }
    const cargarMoneda = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 136,
            fnOk: (resp) => {
                setMoneda(resp.dataList);
            }
        });
    }

    const loadProducto = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 57,
            params:{ ID_PRODUCTO: (id === 'new' ? 0 : id) },
            fnOk: (resp) => {
                if(resp?.dataObject){
                    setData({...resp.dataObject, 
                        ID_TIPO_PRODUCTO: param.ID_TIPO_PRODUCTO,
                        OBJ_UNIDAD_KARDEX: {value: resp?.dataObject?.ID_UNIDAD_KARDEX, label: resp?.dataObject?.UNIDAD_KARDEX}, 
                        OBJ_UNIDAD_COSTO: {value: resp?.dataObject?.ID_UNIDAD_COSTO, label: resp?.dataObject?.UNIDAD_COSTO},
                        ARTICULOS: JSON.parse(resp.dataObject?.ARTICULOS),
                        ARTICULOS_RECETA: JSON.parse(resp.dataObject?.ARTICULOS_RECETA),
                        PRODUCTO_PRESENTACIONES: JSON.parse(resp.dataObject?.PRODUCTO_PRESENTACIONES) || [],
                        PRODUCTO_TIENDAS: JSON.parse(resp.dataObject?.PRODUCTO_TIENDAS) || [],
                        PRODUCTO_TIENDA_AREAS: [],
                        AREAS: [],
                        TIENDAS: [],
                        ID_PRODUCTO_TIENDA: 0
    
                    })
                }
                else{
                    setData({...data, ID_FAMILIA: param.ID_FAMILIA, ID_SUB_FAMILIA: param.ID_SUB_FAMILIA, ID_TIPO_PRODUCTO: param.ID_TIPO_PRODUCTO})
                }
                
                setContext({...context, loader: false});
            }
        });
    }

    const cargarTipoProducto = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 105,
            fnOk: (resp) => {
                setTipoProducto(resp.dataList);
            }
        });
    }

    const addArticulo = () => {
        if(Object.keys(dataArticulo).length > 0){
            let IS_Repetido = data?.ARTICULOS?.filter(x => x.ID_PRODUCTO == dataArticulo.id) || [];
            if(IS_Repetido.length == 0){
                // setData({ARTICULOS: [...data.ARTICULOS, []]})
                setData({...data, ARTICULOS: [...data?.ARTICULOS || [], 
                        {
                            ID_ARTICULO_PORCIONAMIENTO: 0,
                            ID_PRODUCTO: dataArticulo.id, 
                            CODIGO_PRODUCTO: dataArticulo.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: dataArticulo.label, 
                            UNIDAD_MEDIDA: dataArticulo.UNIDAD_MEDIDA, 
                            UNIDAD_COSTO: dataArticulo.UNIDAD_COSTO, 
                            ID: (data?.ARTICULOS?.length + 1), 
                            FLG_NUEVO: true,
                            FLG_ESTADO: true
                        } 
                    ]
                })
            } else {

                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }            
        } else {
             MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
        setDataArticulo({})
    }

    const addArticuloReceta = () => {
        if(Object.keys(dataArticuloReceta).length > 0){
            let IS_Repetido = data?.ARTICULOS_RECETA?.filter(x => x.ID_PRODUCTO == dataArticuloReceta.id) || [];
            if(IS_Repetido.length == 0){
                setData({...data, ARTICULOS_RECETA: [...data?.ARTICULOS_RECETA || [], 
                        {
                            ID_ARTICULO_RECETA: 0,
                            ID_PRODUCTO: dataArticuloReceta.id, 
                            CODIGO_PRODUCTO: dataArticuloReceta.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: dataArticuloReceta.label, 
                            ID_SUB_ALMACEN: dataAreasReceta.value,
                            SUB_ALMACEN: dataAreasReceta.label,
                            UNIDAD_MEDIDA: dataArticuloReceta.UNIDAD_MEDIDA, 
                            ID: (data?.ARTICULOS_RECETA?.length + 1), 
                            FLG_NUEVO: true,
                            CANTIDAD: 0,
                            PRECIO_UNIDAD: 0,
                            SUB_TOTAL: 0
                        } 
                    ]
                })
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }            
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
        setDataArticuloReceta({})
        setDataAreasReceta({})
    }
    const ModalMarcas = ({handleOpen, handleClose}) => {
        const [ dataMarcas, setDataMarcas ] = useState({ 
            ID_PRODUCTO_PRESENTACION: 0,
            CODIGO_MARCA: '', 
            DESCRIPCION_MARCA: '', 
            DESCRIPCION_PRESENTACION: '', 
            EQUIVALENTE: 0, 
            OBSERVACION: '', 
            ID_PROVEEDOR: 0, 
            ID_MONEDA: 115,
            MONEDA: '',
            PRECIO: 0, 
            ESTADO: true, 
            OBJ_PROVEEDOR: {},
            OBJ_MONEDA: { value: 115, label: 'S/.'}
        } );    

        const handleInputMarcasChange = ({ target }) => {    
            setDataMarcas({ ...dataMarcas, [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value) });
        }

        const addMarca = () => {
            if(dataMarcas.DESCRIPCION_PRESENTACION == ''){
              return MessageUtil('warning', 'Alerta!', 'Presentación es requerido!');
            }
            if(dataMarcas.EQUIVALENTE == ''){
              return MessageUtil('warning', 'Alerta!', 'Equivalencia es requerido!');
            }
            if(dataMarcas.EQUIVALENTE == 0){
                return MessageUtil('warning', 'Alerta!', 'Equivalencia debe ser mayor a 0');
            }

            let IS_Repetido = data?.PRODUCTO_PRESENTACIONES?.filter(x => x.DESCRIPCION_MARCA == dataMarcas.DESCRIPCION_MARCA) || [];
            if(IS_Repetido.length == 0){
                handleClose()
                setData({...data, PRODUCTO_PRESENTACIONES: [...data?.PRODUCTO_PRESENTACIONES || [], dataMarcas ]})
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }  
            
        }

        const generaCodigoMarcas = () => {
            const cant = data?.PRODUCTO_PRESENTACIONES?.length + 1;
            let correlativo = '';
            if(cant > 0 && cant < 10){
                correlativo = '000' + cant;
            }
            else if(cant >= 10 && cant <= 99 ){
                correlativo = '00' + cant;
            }
            else if(cant >= 100 && cant <= 999 ){
                correlativo = '0' + cant;
            }

            setDataMarcas({...dataMarcas, CODIGO_MARCA: correlativo});
        }
        
        useEffect(() => {
            generaCodigoMarcas();
        }, [])
    
        return (
            <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Marca Y Presentación">
                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        REFERENCIAS DE ARTÍCULO
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                        <InputComponent label="Código Artículo" name="CODIGO_PRODUCTO" value={data.CODIGO_PRODUCTO || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                        <InputComponent label="Descripción Artículo" name="NOMBRE_PRODUCTO" value={data.NOMBRE_PRODUCTO || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        AÑADIR MARCA Y PRESENTACIÓN
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                        <InputComponent label="Código Marca" name="CODIGO_MARCA" onChange={handleInputMarcasChange} value={dataMarcas.CODIGO_MARCA || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                        <InputComponent label="Descripción de Marca" name="DESCRIPCION_MARCA" onChange={handleInputMarcasChange} value={dataMarcas.DESCRIPCION_MARCA || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <InputComponent label="Descripción de Presentación" name="DESCRIPCION_PRESENTACION" onChange={handleInputMarcasChange} value={dataMarcas.DESCRIPCION_PRESENTACION || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <InputComponent label="Equivalente" name="EQUIVALENTE" onChange={handleInputMarcasChange} value={dataMarcas.EQUIVALENTE || ''} type="number"/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                <Typography>Estado: </Typography>
                            </Grid>
                            <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                <Switch name="ESTADO" checked={dataMarcas.ESTADO ? dataMarcas.ESTADO : false} onChange={handleInputMarcasChange}/>
                            </Grid>
                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                <Typography>{ (dataMarcas.ESTADO) ? ' Activado' : '    Desactivado'}</Typography>
                            </Grid>
                        </Stack>                 
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                        <SearchComponent list={proveedor} value={dataMarcas.OBJ_PROVEEDOR} label="Buscar Proveedor" onChange={(e, value) => setDataMarcas({...dataMarcas, ID_PROVEEDOR: value.value, PROVEEDOR: value.label, OBJ_PROVEEDOR: value }) } />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                <Typography>Precio: </Typography>
                            </Grid>
                            <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                <InputComponent label="" name="PRECIO" onChange={handleInputMarcasChange} value={dataMarcas.PRECIO || ''} type="number"/>
                            </Grid>
                        </Stack>
                    </Grid> 
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <SearchComponent list={moneda} value={dataMarcas.OBJ_MONEDA} label="Moneda" onChange={(e, value) => setDataMarcas({...dataMarcas, ID_MONEDA: value.value, MONEDA: value.label, OBJ_MONEDA: value }) } />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <InputComponent label="Observación" name="OBSERVACION" onChange={handleInputMarcasChange} value={dataMarcas.OBSERVACION || ''}/>
                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2} sx={{ pl: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <React.Fragment>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon />} size="small" onClick={handleClose}> Volver </Button>
                                    <Button className="button-principal" variant="contained" startIcon={<Save />} size="small" onClick={addMarca}> Guardar </Button>
                                </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </ModalComponent>
        )
    }

    const loadProductoTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 110,
            params: {ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDAS: resp?.dataList, TIENDAS: []});
            }
        });
    }

    const saveProductoTiendas = (tiendas) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 109,
            params: {ID_PRODUCTO: id, PRODUCTO_TIENDAS: JSON.stringify(tiendas)},
            fnOk: (resp) => {
                let message = resp?.message;  
                loadProductoTiendas()       
                // cargarData();
                // handleClose();
            }
        });
    }

    const deleteProductoTiendas = (id_producto_tienda) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 111,
            params: {ID_PRODUCTO_TIENDA: id_producto_tienda},
            fnOk: (resp) => {
                let message = resp?.message;  
                MessageUtil('success', 'Alerta','Tienda eliminada correctamente!')
                loadProductoTiendas()       
            }
        });
    }

    const addProductoTiendas = () => {
        let array_tiendas = JSON.parse(data?.TIENDAS).map(x => { 
            return {ID_PRODUCTO_TIENDA: 0, ID_TIENDA: x.value} 
        })
        
        if(data.PRODUCTO_TIENDAS.length == 0){
            saveProductoTiendas(array_tiendas)
        }
        else{
            let new_array_tiendas = [];
            array_tiendas.map(art => {
                if(data.PRODUCTO_TIENDAS.find( a => a.ID_TIENDA == art.ID_TIENDA)){
                    MessageUtil('warning','Alerta','Ya Existe la tienda seleccionada')
                }
                else{
                    new_array_tiendas = [...new_array_tiendas, {ID_PRODUCTO_TIENDA: 0, ID_TIENDA: art.ID_TIENDA}]
                }
            })
            saveProductoTiendas(new_array_tiendas);
        }
    }

    const loadProductoTiendaAreas = (id_producto_tienda) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 112,
            params: {ID_PRODUCTO_TIENDA: id_producto_tienda},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDA_AREAS: resp?.dataList, ID_PRODUCTO_TIENDA: id_producto_tienda, AREAS: []});
                
            }
        });
    }

    const saveProductoTiendaAreas = (areas) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 113,
            params: {PRODUCTO_TIENDA_AREAS: JSON.stringify(areas)},
            fnOk: (resp) => {
                let message = resp?.message;  
                loadProductoTiendaAreas(data.ID_PRODUCTO_TIENDA)      
                // cargarData();
                // handleClose();
            }
        });
    }

    const desactivarProductoTiendaArea = (id_producto_tienda_area, estado) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 114,
            params: {ID_PRODUCTO_TIENDA_AREA: id_producto_tienda_area, ESTADO: estado},
            fnOk: (resp) => {
                loadProductoTiendaAreas(data.ID_PRODUCTO_TIENDA)       
            }
        });
    }

    const addProductoTiendaAreas = () => {
        const id_producto_tienda = data.ID_PRODUCTO_TIENDA;
        let array_areas = JSON.parse(data?.AREAS).map(x => { 
            return {ID_PRODUCTO_TIENDA_AREA: 0, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_AREA: x.value} 
        })
        
        if(data.PRODUCTO_TIENDA_AREAS?.length == 0){
            saveProductoTiendaAreas(array_areas)
        }
        else{
            let new_array_areas = [];
            array_areas.map(art => {
                if(data.PRODUCTO_TIENDA_AREAS?.find( a => a.ID_AREA == art.ID_AREA)){
                    MessageUtil('warning','Alerta','Ya Existe el Área seleccionada')
                }
                else{
                    new_array_areas = [...new_array_areas, {ID_PRODUCTO_TIENDA_AREA: 0, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_AREA: art.ID_AREA}]
                }
            })
            saveProductoTiendaAreas(new_array_areas);
        }
    }


    useEffect(() => {
        cargarFamilias();
        cargarSubFamilias();
        cargarTipoProducto();
        cargarUnidades();
        cargarArticulos();
        cargarArticulosNoVenta();
        loadProducto();
        cargarTiendas();
        cargarAreas();
        cargarProveedor();
        cargarMoneda();
    }, []);

    const tabHandleChange = (event, newValue) => {
      setValue(newValue);
    };

    const tipoProcesamiento = [
        {value: 1, label: 'Ninguno'},
        {value: 2, label: 'Porcionable'},
        {value: 3, label: 'Receta Base'},
        {value: 4, label: 'Producto Venta'},
    ]

    const tipoProductoVenta = [
        {value: 1, label: 'Descarga Directa'},
        {value: 2, label: 'Descarga por Receta'},
    ]

    const configurarProductoVenta = (TIPO_PRODUCTO_VENTA) => {
        push(`/almacen/productos/producto-venta/${id}`);
        localStorage.setItem("TIPO_PRODUCTO_VENTA", TIPO_PRODUCTO_VENTA)
    } 

    return (
        <>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={tabHandleChange}>
                        <Tab label="DATOS GENERALES" value="1" />
                        <Tab label="MARCA Y PRESENTACIONES" value="2" disabled={id == 'new' ? true : false}/>
                        <Tab label="DISTRIBUCIÓN ALMACÉN" value="3" disabled={id == 'new' ? true : false}/>
                    </TabList>
                    </Box>
                    <TabPanel value="1">
                        <Grid container spacing={2} >
                            {/**DATOS GENERALES */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>DATOS GENERALES</Title>
                                            <div className='div-header-new'>
                                                <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data.CODIGO_PRODUCTO}  </div>
                                                <div className='div-new-update'> {(id === 'new') ? 'NUEVO' : 'EDICIÓN'} </div>
                                            </div>  
                                            <br/>    
                                            <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <SelectComponent label="Familia" list={familias} name="ID_FAMILIA" onChange={handleInputChange} value={param.ID_FAMILIA ? param.ID_FAMILIA : '0'} disabled={true}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <SelectComponent label="Sub Familia" list={subFamilias} name="ID_SUB_FAMILIA" onChange={handleInputChange} value={param.ID_SUB_FAMILIA ? param.ID_SUB_FAMILIA : '0'} disabled={true}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <SelectComponent label="Tipo de Producto" list={tipoProducto} name="ID_TIPO_PRODUCTO" onChange={handleInputChange} value={data.ID_TIPO_PRODUCTO ? data.ID_TIPO_PRODUCTO : '0'} disabled={true}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={8} xl={8} xxl={8}>
                                                    <InputComponent label="Ingresa la Descripción del Artículo" name="NOMBRE_PRODUCTO" onChange={handleInputChange} value={data.NOMBRE_PRODUCTO || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <InputComponent label="Código migración de SAP" name="CODIGO_SAP" onChange={handleInputChange} value={data.CODIGO_SAP || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                    <InputComponent label="Descripción Resumida" name="NOMBRE_CORTO" onChange={handleInputChange} value={data.NOMBRE_CORTO || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                    <InputComponent label="Código de Barras" name="CODIGO_BARRAS" onChange={handleInputChange} value={data.CODIGO_BARRAS || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <InputComponent label="Observaciones" name="OBSERVACIONES" onChange={handleInputChange} value={data.OBSERVACIONES || ''}/>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                            {/**UNIDADES DE MEDIDA */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>UNIDADES DE MEDIDA</Title>
                                            <br/>    
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                    <SearchComponent label="Ingrese Unidad de Inventario" list={unidades} name="ID_UNIDAD_KARDEX" value={data.OBJ_UNIDAD_KARDEX} onChange={(val, newVal) => setData({...data, OBJ_UNIDAD_KARDEX: newVal, ID_UNIDAD_KARDEX: newVal.value })}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                    <SearchComponent label="Ingrese Unidad de Costo" list={unidades} name="ID_UNIDAD_COSTO" value={data.OBJ_UNIDAD_COSTO} onChange={(val, newVal) => setData({...data, OBJ_UNIDAD_COSTO:  newVal, ID_UNIDAD_COSTO: newVal.value })}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                    <InputComponent label="Factor de Conversión" name="FACTOR_CONVERSION" onChange={handleInputChange} value={data.FACTOR_CONVERSION || ''} type="number"/>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                            {/**PROPIEDADES */}                    
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>PROPIEDADES</Title>
                                            <br/>    
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            <Typography>Estado: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.ESTADO) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            <Typography>Control Diario: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="CONTROL_DIARIO" checked={data.CONTROL_DIARIO ? data.CONTROL_DIARIO : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.CONTROL_DIARIO) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            <Typography>Aplica Percepción: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="APLICA_PERCEPCION" checked={data.APLICA_PERCEPCION ? data.APLICA_PERCEPCION : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.APLICA_PERCEPCION) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <RadioComponent label="Tipo de Procesamiento de Artículo" list={tipoProcesamiento} name="TIPO_PROCESAMIENTO" value={data.TIPO_PROCESAMIENTO || ''} onChange={handleInputChange} row/> 
                                                    </Stack>                 
                                                </Grid>
                                                
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={7} sm={7} md={7} lg={7} xl={7} xxl={7}>
                                                            <Typography>Porcentaje de Percepción: </Typography>
                                                        </Grid>
                                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                                            <InputComponent label="" name="PORCENTAJE_PERCEPCION" onChange={handleInputChange} value={data.PORCENTAJE_PERCEPCION || ''} type="number" min={0} disabled={(data.APLICA_PERCEPCION) ? false : true}/>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Typography>%</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                            {   /**PORCIONAMIENTO */
                                (data.TIPO_PROCESAMIENTO == 2) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Title>Porcionamiento</Title>
                                                <br/>    
                                                <Box >
                                                    <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                        <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                            <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                                                                El Artículo se proporcionará en:
                                                            </Typography>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                            <SearchComponent list={articulosNoVenta} onChange={(e, value) => setDataArticulo(value)} value={dataArticulo}/>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                            <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
                                                                <Button className="button-blue" variant="contained" startIcon={<AddIcon />} onClick={addArticulo}> AÑADIR </Button>
                                                            </Stack>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                                <br/>
                                                <Box >
                                                    <Grid container spacing={2}>
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small" aria-label="a dense table" >
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                                        <TableCell align="center">NOMBRE ARTÍCULO PORCIONADO</TableCell>
                                                                        <TableCell align="center">UNID. KARDEX</TableCell>
                                                                        <TableCell align="center">UNID. COSTO</TableCell>
                                                                        <TableCell align="center">ESTADO</TableCell>
                                                                        <TableCell align="center">ACCIONES</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.ARTICULOS?.length > 0) && data.ARTICULOS?.map((row, i) => (
                                                                    <TableRow key={row.ID + i}>                                        
                                                                        <TableCell align="center" key={row.CODIGO_PRODUCTO}>{row.CODIGO_PRODUCTO}</TableCell>
                                                                        <TableCell align="center" key={row.NOMBRE_PRODUCTO}>{row.NOMBRE_PRODUCTO}</TableCell>
                                                                        <TableCell align="center" key={row.UNIDAD_MEDIDA}>{row.UNIDAD_MEDIDA}</TableCell>
                                                                        <TableCell align="center" key={row.UNIDAD_COSTO}>{row.UNIDAD_COSTO}</TableCell>    
                                                                        <TableCell align="center" key={row.FLG_ESTADO}>
                                                                            <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_ESTADO" checked={row.FLG_ESTADO ? row.FLG_ESTADO : false} onChange={e => handleInputTableChange(e,i)}/> 
                                                                            { (row.FLG_ESTADO) ? ' Activado' : '    Desactivado'} 
                                                                        </TableCell> 
                                                                        <TableCell align="center"> 
                                                                            <IconButton aria-label="delete" 
                                                                                onClick={() => {
                                                                                    if(row.FLG_NUEVO){
                                                                                        data.ARTICULOS.map((x,idx) => {
                                                                                            if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID && x.FLG_NUEVO == true) {
                                                                                                data.ARTICULOS.splice(idx, 1); 
                                                                                            }
                                                                                            x.ID = idx + 1;
                                                                                        })                                                               
                                                                                    }
                                                                                    setData({...data,ARTICULOS: [...data.ARTICULOS]})
                                                                                }}
                                                                            >
                                                                                <DeleteIcon color="error"/>
                                                                            </IconButton>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </TableContainer>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            }      
                            {   /**RECETA BASE */
                                (data.TIPO_PROCESAMIENTO == 3) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Title>Receta Base</Title>
                                                <br/>    
                                                <Box >
                                                    <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                        <Grid item xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                                                            <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                                                                La receta del artículo esta formada por:
                                                            </Typography>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                            <SearchComponent list={articulos} onChange={(e, value) => setDataArticuloReceta(value)} value={dataArticuloReceta} label="Seleccione Artículos"/>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={6} lg={2} xl={2} xxl={2}>
                                                            <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
                                                                <Button className="button-blue" variant="contained" startIcon={<AddIcon />} onClick={addArticuloReceta}> AÑADIR </Button>
                                                            </Stack>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                            <div style={{width: '276px', height: '60px'}}>
                                                                <div style={{float: 'left'}}> 
                                                                    <IconButton color="primary" aria-label="bag" style={{fontSize: '25px'}}>
                                                                        <ShoppingBagIcon size="large"/>
                                                                    </IconButton>
                                                                </div>
                                                                <div style={{float: 'right', textAlign: 'center'}}> COSTO TOTAL DE INSUMOS <br/> S/ {(isNaN(parseFloat(data.COSTO_TOTAL_INSUMOS).toFixed(3)) ? 0 : parseFloat(data.COSTO_TOTAL_INSUMOS).toFixed(3)) || 0}  </div>
                                                            </div>  
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                                <Box >
                                                    <Grid container spacing={2} sx={{p: 2}}>
                                                        <Grid item xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                                                            <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                                                                La receta se producirá en:
                                                            </Typography>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                                                            <SearchComponent list={areas} onChange={(e, value) => setDataAreasReceta(value)} value={dataAreasReceta} label="Seleccione Área"/>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                                <br/>
                                                <Box >
                                                    <Grid container spacing={2}>
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small" aria-label="a dense table" >
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                                        <TableCell align="center">NOMBRE ARTÍCULO</TableCell>
                                                                        <TableCell align="center">SUB ALMACÉN DESCARGA</TableCell>
                                                                        <TableCell align="center">CANTIDAD</TableCell>
                                                                        <TableCell align="center">UNID. MED.</TableCell>
                                                                        <TableCell align="center">PRECIO. UNID.</TableCell>
                                                                        <TableCell align="center">SUB TOTAL</TableCell>
                                                                        <TableCell align="center">ACCIONES</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.ARTICULOS_RECETA?.length > 0) && data.ARTICULOS_RECETA?.map((row, i) => (
                                                                    <TableRow key={row.ID + i}>                                        
                                                                        <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                                                        <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                        <TableCell align="center">
                                                                            <SelectComponent name="ID_SUB_ALMACEN" list={areas} onChange={e => handleInputTableRecetaChange(e,i)} value={row.ID_SUB_ALMACEN}/>    
                                                                        </TableCell>    
                                                                        <TableCell align="center">
                                                                            <InputComponent type="number" min="1" name="CANTIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.CANTIDAD || ''} />    
                                                                        </TableCell>    
                                                                        <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                                                        <TableCell align="center">
                                                                            <InputComponent type="number" name="PRECIO_UNIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.PRECIO_UNIDAD || ''} />    
                                                                        </TableCell>    
                                                                        <TableCell align="center" key={row.SUB_TOTAL}> {parseFloat(row.SUB_TOTAL).toFixed(3)} </TableCell>    
                                                                        <TableCell align="center"> 
                                                                            <IconButton aria-label="delete" 
                                                                            onClick={() => {
                                                                                if(row.FLG_NUEVO){
                                                                                    data.ARTICULOS_RECETA.map((x,idx) => {
                                                                                        if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID && x.FLG_NUEVO == true) {
                                                                                            data.ARTICULOS_RECETA.splice(idx, 1); 
                                                                                        }
                                                                                        x.ID = idx + 1;
                                                                                    })                                                               
                                                                                }
                                                                                setData({...data,ARTICULOS_RECETA: [...data.ARTICULOS_RECETA]})
                                                                            }}
                                                                            >
                                                                                <DeleteIcon color="error"/>
                                                                            </IconButton>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </TableContainer>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            }
                            {   /**PRODUCTO VENTA */
                                (data.TIPO_PROCESAMIENTO == 4) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Title>Producto Venta</Title>
                                                <br/>    
                                                <Box >
                                                    <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                        <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                            <RadioComponent list={tipoProductoVenta} name="TIPO_PRODUCTO_VENTA" value={data.TIPO_PRODUCTO_VENTA || ''} onChange={handleInputChange} row/>              
                                                        </Grid>
                                                        {
                                                            ((data.TIPO_PRODUCTO_VENTA !=0) && id != 'new') && 
                                                            <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                                <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
                                                                    <Button className="button-secondary" variant="contained" startIcon={<SettingsIcon />} onClick={() => configurarProductoVenta(data.TIPO_PRODUCTO_VENTA)}> CONFIGURACIÓN DE VENTA </Button>
                                                                </Stack>
                                                            </Grid>
                                                        }
                                                        
                                                    </Grid>
                                                </Box>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            }      
                        </Grid>
                    </TabPanel>
                    <TabPanel value="2" >
                        <Grid container spacing={2} >
                            {   /**MARCAS Y PRESENTACION */
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Title>Marcas y Presentaciones</Title>
                                                
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <Stack spacing={2} direction="row" alignItems="center" justifyContent="flex-end">
                                                        <Button className="button-primary" variant="contained" startIcon={<AddIcon />} size="small" onClick={() => setOpenModalMarcas(!openModalMarcas)}> AÑADIR </Button>
                                                    </Stack>
                                                </Grid>
                                                <br/>    
                                                <Box >
                                                    <Grid container spacing={2}>
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small">
                                                                <TableHead className="header-table">
                                                                    <TableRow>
                                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                                        <TableCell align="center">MARCA</TableCell>
                                                                        <TableCell align="center">PRESENTACIÓN</TableCell>
                                                                        <TableCell align="center">PROVEEDOR</TableCell>
                                                                        <TableCell align="center">MONEDA</TableCell>
                                                                        <TableCell align="center">PRECIO </TableCell>
                                                                        <TableCell align="center">EQUIVALENTE</TableCell>
                                                                        <TableCell align="center">OBSERVACIÓN</TableCell>
                                                                        <TableCell align="center">ESTADO</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody className="body_table">
                                                                    {(data.PRODUCTO_PRESENTACIONES?.length > 0) && data.PRODUCTO_PRESENTACIONES?.map((row, i) => (
                                                                    <TableRow key={row.ID + i}>                                        
                                                                        <TableCell align="center">{row.CODIGO_MARCA}</TableCell>
                                                                        <TableCell align="center">
                                                                            <InputComponent className="input-table" name="DESCRIPCION_MARCA" value={row.DESCRIPCION_MARCA || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <InputComponent className="input-table" name="DESCRIPCION_PRESENTACION" value={row.DESCRIPCION_PRESENTACION || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <SearchComponent className="input-table" list={proveedor} value={{value: row.ID_PROVEEDOR || 0, label: row.PROVEEDOR || ''}} onChange={(e, nv) => handleInputTableMarcasChange(nv, i, 'OBJ_PROVEEDOR')}/>    
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <SearchComponent list={moneda} value={{value: row.ID_MONEDA || 0, label: row.MONEDA || ''}} onChange={(e, nv) => handleInputTableMarcasChange(nv,i, 'OBJ_MONEDA')}/>    
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <InputComponent className="input-table" name="PRECIO" value={row.PRECIO || ''} type="number" onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>    
                                                                        <TableCell align="center">
                                                                            <InputComponent className="input-table" name="EQUIVALENTE" value={row.EQUIVALENTE || ''} type="number" onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>    
                                                                        <TableCell align="center">
                                                                            <InputComponent className="input-table" name="OBSERVACION" value={row.OBSERVACION || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Switch name="ESTADO" size="small" checked={row.ESTADO ? row.ESTADO : false} onChange={e => handleInputTableMarcasChange(e,i)}/> 
                                                                            { (row.ESTADO) ? ' Activado' : '    Desactivado'} 
                                                                        </TableCell> 
                                                                    </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </TableContainer>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            }      
                            {
                                (openModalMarcas) && <ModalMarcas handleOpen={openModalMarcas} handleClose={() => setOpenModalMarcas(!openModalMarcas)}/>
                            }
                        </Grid>
                    </TabPanel>
                    <TabPanel value="3" >
                        <Grid container spacing={2} >
                            {/**DATOS GENERALES */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>Tiendas y Áreas del Producto Almacén</Title>
                                            <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                                            <Typography>Seleccione Tiendas: </Typography>
                                                        </Grid>
                                                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                            <SearchComponent
                                                                multiple
                                                                label="Seleccione Tiendas"
                                                                list={tiendas}
                                                                value={(data.TIENDAS == '' || data.TIENDAS == null || data.TIENDAS == undefined) ? [] : JSON.parse(data.TIENDAS)}
                                                                onChange={(ev, newva) => setData({...data, TIENDAS: JSON.stringify(newva)})}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Button className="button-principal" variant="contained" startIcon={<Add />} size="small" onClick={addProductoTiendas} > AÑADIR </Button>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>              
                                            </Grid>
                                        </Box>
                                        <br/>
                                        <Box >
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small" aria-label="a dense table" >
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                    <TableCell align="center">Tiendas del Producto</TableCell>
                                                                    <TableCell align="center">Opciones</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA}>                                        
                                                                    <TableCell align="center" key={row.TIENDA}>{row.TIENDA}</TableCell>
                                                                    <TableCell align="center"> 
                                                                        <IconButton onClick={() => deleteProductoTiendas(row.ID_PRODUCTO_TIENDA)}>
                                                                            <DeleteIcon color="error"/>
                                                                        </IconButton>
                                                                        <IconButton onClick={() => { loadProductoTiendaAreas(row.ID_PRODUCTO_TIENDA) } }>
                                                                            <ChevronRightIcon color="blue"/>
                                                                        </IconButton>
                                                                    </TableCell>
                                                                </TableRow>
                                                                ))}
                                                            </TableBody>
                                                        </Table>
                                                    </TableContainer>
                                                </Grid>
                                        {
                                            (data.PRODUCTO_TIENDAS?.length > 0 && data.ID_PRODUCTO_TIENDA != 0 ) &&
                                            
                                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <Grid container spacing={2}>
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <Stack direction="row" spacing={1} alignItems="center">
                                                                <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                                                    <SearchComponent
                                                                        multiple
                                                                        label="Áreas"
                                                                        list={areas}
                                                                        value={(data.AREAS == '' || data.AREAS == null || data.AREAS == undefined) ? [] : JSON.parse(data.AREAS)}
                                                                        onChange={(ev, newva) => setData({...data, AREAS: JSON.stringify(newva)})}
                                                                    />
                                                                </Grid>
                                                                <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                    <Button className="button-principal" variant="contained" startIcon={<Add />} size="small" onClick={addProductoTiendaAreas} > AÑADIR </Button>
                                                                </Grid>
                                                            </Stack>                 
                                                        </Grid>  
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <TableContainer component={Paper}>
                                                                <Table size="small" aria-label="a dense table" >
                                                                    <TableHead className={"header-table"}>
                                                                        <TableRow>
                                                                            <TableCell align="center">Áreas de Tienda</TableCell>
                                                                            <TableCell align="center">Opciones</TableCell>
                                                                        </TableRow>
                                                                    </TableHead>
                                                                    <TableBody>
                                                                        { (data.PRODUCTO_TIENDA_AREAS?.length > 0) && data.PRODUCTO_TIENDA_AREAS?.map((row, i) => (
                                                                        <TableRow key={row.ID_PRODUCTO_TIENDA_AREA}>                                        
                                                                            <TableCell align="center" key={row.AREA}>{row.AREA}</TableCell>
                                                                            <TableCell align="center">
                                                                                <Switch name="ESTADO" checked={row.ESTADO ? row.ESTADO : false} onChange={(ev) => desactivarProductoTiendaArea(row.ID_PRODUCTO_TIENDA_AREA, !row.ESTADO) }/> 
                                                                                { (row.ESTADO) ? ' Activado' : '    Desactivado'}
                                                                            </TableCell>
                                                                        </TableRow>
                                                                        ))}
                                                                    </TableBody>
                                                                </Table>
                                                            </TableContainer>               
                                                        </Grid>              
                                                    </Grid>
                                                    
                                                </Grid>
                                        }
                                        
                                        </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                              
                        </Grid>
                    </TabPanel>
                </TabContext>
                <Grid container spacing={2} sx={{ pl: 3, pr: 3 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box >
                                <AuditoriaComponent value={data}/>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon />} onClick={backUrl} size="small"> VOLVER </Button>
                                    <Button className="button-principal" variant="contained" startIcon={<Save />} onClick={save} size="small"> GUARDAR </Button>
                                </Stack>
                                </Box>
                            </React.Fragment>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </>
    )
})

