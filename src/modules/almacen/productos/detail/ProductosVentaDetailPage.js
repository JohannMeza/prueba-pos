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
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CheckIcon from '@mui/icons-material/Check';
import Checkbox from '@mui/material/Checkbox';

export const ProductosVentaDetailPage = memo(({params}) => {
    const [value, setValue] = React.useState('1');

    const { push } = useHistory();
    const param = JSON.parse(localStorage.getItem('param'));
    const tipo_producto_venta = JSON.parse(localStorage.getItem('TIPO_PRODUCTO_VENTA'));
    const [ familias, setFamilias] = useState([]);
    const [ subFamilias, setSubFamilias] = useState([]);
    const [ articulos, setArticulos] = useState([]);
    const [ dataArticulo, setDataArticulo] = useState({});
    const [ dataArticuloReceta, setDataArticuloReceta] = useState({});
    const [ areas, setAreas] = useState([]);
    const [ canalVenta, setCanalVenta] = useState([]);
    const [ impresoras, setImpresoras] = useState([]);
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    
    const [ data, setData ] = useState({ 
        CODIGO_PRODUCTO: '', 
        ID_FAMILIA: param.ID_FAMILIA, 
        ID_SUB_FAMILIA: param.ID_SUB_FAMILIA, 
        NOMBRE_PRODUCTO: '', 
        USUARIO_CREACION: '', 
        FECHA_CREACION: '', 
        USUARIO_MODIFICACION: '', 
        FECHA_MODIFICACION: '', 
        FLG_NUEVO_VENTA: true,
        INGRESO_PESO_BALANZA: true, 
        DESCUENTOS: true,  
        AREA_IMPRESION: true,     
        PRODUCTO_DESCARGO_RECETAS: [], 
        CANALES: [],
        PRODUCTO_CANAL_VENTA: [],
        CONFIGURACION_CANALES: false,
        ID_PRODUCTO_CANAL_VENTA: 0,
        PRODUCTO_TIENDAS: [],
        PRODUCTO_TIENDA_COSTO_CANAL: [],
        ID_PRODUCTO_TIENDA: 0,
        IMPRESORAS: [],
        PRODUCTO_TIENDA_IMPRESORAS: [],
        ID_TIENDA: 0,
        TIENDA: '',
        ID_AREA_DESCARGA: 0
    } );    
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
        const list = [...data.PRODUCTO_DESCARGO_RECETAS];
        list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
        list[index]["SUB_TOTAL"] = list[index]["CANTIDAD"] * list[index]["PRECIO_UNIDAD"];
        setData({...data, PRODUCTO_DESCARGO_RECETAS: list});

    };

    const handleInputTableTiendaCostoCanalChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.PRODUCTO_TIENDA_COSTO_CANAL];
        list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
        let costo_total = parseFloat(list[index]["COSTO_INSUMO"] || 0) + parseFloat(list[index]["COSTO_2"] || 0) + parseFloat(list[index]["COSTO_3"] || 0);
        list[index]["COSTO_TOTAL"] = parseFloat(costo_total);
        let igv = parseFloat(costo_total * 0.18);
        let precio_neto = list[index]["PRECIO_NETO"];

        if(list[index]["APLICA_IGV"] && list[index]["APLICA_RC"]){
            list[index]["PRECIO_NETO"] = parseFloat(costo_total) + parseFloat(igv) + parseFloat(precio_neto * 0.05);
        }
        else if(list[index]["APLICA_IGV"]){
            list[index]["PRECIO_NETO"] = parseFloat(costo_total) + parseFloat(igv);
        }
        else if(list[index]["APLICA_RC"]){
            list[index]["PRECIO_NETO"] = parseFloat(precio_neto) + parseFloat(precio_neto * 0.05);
        }
        else{
            list[index]["PRECIO_NETO"] = parseFloat(costo_total);
        }

        list[index]["IGV"] = (list[index]["APLICA_IGV"]) ? (parseFloat(igv)) : 0.000;
        list[index]["RC"] = (list[index]["APLICA_RC"]) ? (parseFloat(precio_neto * 0.05)) : 0.0000;

        
        list[index]["RENTABILIDAD"] = parseFloat(list[index]["PRECIO_VENTA"]) - parseFloat(list[index]["PRECIO_NETO"]);
        // else{
        //     list[index]["PRECIO_NETO"] = parseFloat(costo_total);
        //     list[index]["IGV"] = 0.0000;
        // }

        // if(list[index]["APLICA_RC"]){
        //     list[index]["PRECIO_NETO"] = parseFloat(list[index]["IGV"] * 1.05);
        //     list[index]["RC"] = parseFloat(list[index]["IGV"] * 0.05);
        // }
        // else{
        //     list[index]["PRECIO_NETO"] = parseFloat(list[index]["IGV"]);
        //     list[index]["RC"] = list[index]["IGV"]
        // }


        setData({...data, PRODUCTO_TIENDA_COSTO_CANAL: list});
    }

    const id = UrlUtil.getLastPath(window.location.pathname);

    const save = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 116,
            params: {...data, ID_PRODUCTO: id, PRODUCTO_DESCARGO_RECETAS: JSON.stringify(data.PRODUCTO_DESCARGO_RECETAS)},
            fnOk: (resp) => {
                let message = resp?.message;      
                MessageUtil('success', 'En hora buena!', message)    
                loadProducto();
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


    const cargarArticulos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 92,
            fnOk: (resp) => {
                setArticulos(resp.dataList);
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

    const cargarCanalVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 117,
            fnOk: (resp) => {
                setCanalVenta(resp.dataList);
            }
        });
    }

    const loadProducto = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 115,
            params:{ ID_PRODUCTO: (id == 'new' ? 0 : id) },
            fnOk: (resp) => {
                if(resp?.dataObject){
                    setData({...resp.dataObject, 
                        PRODUCTO_DESCARGO_RECETAS: JSON.parse(resp.dataObject?.PRODUCTO_DESCARGO_RECETAS) || [],
                        PRODUCTO_CANAL_VENTA: JSON.parse(resp.dataObject?.PRODUCTO_CANAL_VENTA) ||[],
                        PRODUCTO_TIENDAS: JSON.parse(resp.dataObject?.PRODUCTO_TIENDAS) ||[],
                        PRODUCTO_TIENDA_COSTO_CANAL: [],
                        ID_PRODUCTO_CANAL_VENTA: 0,
                        ID_PRODUCTO_TIENDA: 0,
                        IMPRESORAS: [],
                        PRODUCTO_TIENDA_IMPRESORAS: [],
                        ID_TIENDA: 0,
                        TIENDA: '',
                     })
                }
                else{
                    setData({...data})
                }
                setContext({...context, loader: false});
                
            }
        });
    }

    const backUrl = () => push(`/almacen/productos/productos/${id}`); 

    const addArticulo = () => {
        if(Object.keys(dataArticulo).length > 0){
            let IS_Repetido = data?.PRODUCTO_DESCARGO_RECETAS?.filter(x => x.ID_PRODUCTO == dataArticulo.id) || [];
            if(IS_Repetido.length == 0){
                setData({...data, PRODUCTO_DESCARGO_RECETAS: [...data?.PRODUCTO_DESCARGO_RECETAS || [], 
                        {
                            ID_PRODUCTO_DESCARGO_RECETA: 0,
                            ID_PRODUCTO: dataArticulo.id, 
                            CODIGO_PRODUCTO: dataArticulo.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: dataArticulo.label, 
                            ID_AREA: '',
                            UNIDAD_MEDIDA: dataArticulo.UNIDAD_MEDIDA, 
                            ID: (data?.PRODUCTO_DESCARGO_RECETAS?.length + 1), 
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
            
        } 
        else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
        
        setDataArticulo({})
    }

    const loadProductoCanalVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 119,
            params: {ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_CANAL_VENTA: resp?.dataList, CANALES: []});
            }
        });
    }

    const saveProductoCanalVenta = (canales) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 118,
            params: {ID_PRODUCTO: id, PRODUCTO_CANAL_VENTA: JSON.stringify(canales)},
            fnOk: (resp) => {
                let message = resp?.message;  
                loadProductoCanalVenta()       
                // cargarData();
                // handleClose();
            }
        });
    }

    const deleteProductoCanalVenta = (id_producto_canal_venta) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 120,
            params: {ID_PRODUCTO_CANAL_VENTA: id_producto_canal_venta},
            fnOk: (resp) => {
                let message = resp?.message;  
                MessageUtil('success', 'Alerta','Canal de Venta eliminada correctamente!')
                loadProductoCanalVenta()       
            }
        });
    }

    const addProductoCanalVenta = () => {
        let array_canales = JSON.parse(data?.CANALES).map(x => { 
            return {ID_PRODUCTO_CANAL_VENTA: 0, ID_CANAL_VENTA: x.value} 
        })
        
        if(data.PRODUCTO_CANAL_VENTA?.length == 0){
            saveProductoCanalVenta(array_canales)
        }
        else{
            let new_array_canales = [];
            array_canales.map(art => {
                if(data.PRODUCTO_CANAL_VENTA.find( a => a.ID_CANAL_VENTA == art.ID_CANAL_VENTA)){
                    MessageUtil('warning','Alerta','Ya Existe el Canal de Venta seleccionado')
                }
                else{
                    new_array_canales = [...new_array_canales, {ID_PRODUCTO_CANAL_VENTA: 0, ID_CANAL_VENTA: art.ID_CANAL_VENTA}]
                }
            })
            saveProductoCanalVenta(new_array_canales);
        }
    }

    const loadProductoCanalVentaReceta = (id_producto_canal_venta) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 123,
            params: {ID_PRODUCTO_CANAL_VENTA: id_producto_canal_venta},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_CANAL_VENTA_RECETAS: resp?.dataList, ID_PRODUCTO_CANAL_VENTA: id_producto_canal_venta});
            }
        });
    }

    const desactivarProductoCanalVentaReceta = (id_producto_canal_venta_receta, estado) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 124,
            params: {ID_PRODUCTO_CANAL_VENTA_RECETA: id_producto_canal_venta_receta, ESTADO: estado},
            fnOk: (resp) => {
                loadProductoCanalVentaReceta(data.ID_PRODUCTO_CANAL_VENTA)       
            }
        });
    }

    const desactivarEstadoCostoProductoTienda = (id_producto_tienda, estado_costo) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 126,
            params: {ID_PRODUCTO_TIENDA: id_producto_tienda, ESTADO_COSTO: estado_costo},
            fnOk: (resp) => {
                loadProductoTiendas()       
            }
        });
    }

    const loadProductoTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 110,
            params: {ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDAS: resp?.dataList});
            }
        });
    }

    const loadProductoTiendaCostoCanal = (id_producto_tienda, tienda) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 128,
            params: {ID_PRODUCTO_TIENDA: id_producto_tienda, ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDA_COSTO_CANAL: resp?.dataList, ID_PRODUCTO_TIENDA: id_producto_tienda, TIENDA: tienda});
            }
        });
    }

    const deleteProductoTiendaImpresora = (id_producto_tienda_impresora) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 132,
            params: {ID_PRODUCTO_TIENDA_IMPRESORA: id_producto_tienda_impresora},
            fnOk: (resp) => {
                let message = resp?.message;  
                MessageUtil('success', 'Alerta','Punto de Impresión eliminado correctamente!')
                loadProductoTiendaImpresoras(data.ID_TIENDA, data.ID_PRODUCTO_TIENDA)       
            }
        });
    }

    const loadProductoTiendaImpresoras = (id_tienda, id_producto_tienda) => {

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 130,
            params: {ID_PRODUCTO_TIENDA: id_producto_tienda},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDA_IMPRESORAS: resp?.dataList, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_TIENDA: id_tienda, IMPRESORAS: []});
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 129,
            params: {ID_TIENDA: id_tienda},
            fnOk: (resp) => {
                setImpresoras(resp?.dataList || []);
            }
        });

        
    }

    const addProductoTiendaImpresoras = () => {
        const id_producto_tienda = data.ID_PRODUCTO_TIENDA;

        let array_impresoras = JSON.parse(data?.IMPRESORAS).map(x => { 
            return {ID_PRODUCTO_TIENDA_IMPRESORA: 0, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_TIENDA_IMPRESORA: x.value} 
        })
        
        if(data.PRODUCTO_TIENDA_IMPRESORAS?.length == 0){
            saveProductoTiendaImpresoras(array_impresoras)
        }
        else{
            let new_array_impresoras = [];
            array_impresoras.map(art => {
                if(data.PRODUCTO_TIENDA_IMPRESORAS?.find( a => a.ID_TIENDA_IMPRESORA == art.ID_TIENDA_IMPRESORA)){
                    MessageUtil('warning','Alerta','Ya Existe el Punto de Impresión seleccionado')
                }
                else{
                    new_array_impresoras = [...new_array_impresoras, {ID_PRODUCTO_TIENDA_IMPRESORA: 0, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_TIENDA_IMPRESORA: art.ID_TIENDA_IMPRESORA}]
                }
            })
            saveProductoTiendaImpresoras(new_array_impresoras);
        }
    }

    const saveProductoTiendaImpresoras = (impresoras) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 131,
            params: {PRODUCTO_TIENDA_IMPRESORAS: JSON.stringify(impresoras)},
            fnOk: (resp) => {
                let message = resp?.message;  
                loadProductoTiendaImpresoras( data.ID_TIENDA, data.ID_PRODUCTO_TIENDA)      
                // cargarData();
                // handleClose();
            }
        });
    }

    const saveProductoTiendCostoCanalVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 133,
            params: {PRODUCTO_TIENDA_COSTO_CANAL: JSON.stringify(data.PRODUCTO_TIENDA_COSTO_CANAL), ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                let message = resp?.message;  
                loadProductoTiendaCostoCanal(data.ID_PRODUCTO_TIENDA)      
                // cargarData();
                // handleClose();
            }
        });
    }


    useEffect(() => {
        cargarFamilias();
        cargarSubFamilias();
        cargarArticulos();
        loadProducto();
        cargarAreas();
        cargarCanalVenta();
    }, []);

    const tabHandleChange = (event, newValue) => {
      setValue(newValue);
    };

    return (
        <>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={tabHandleChange}>
                        <Tab label="DATOS GENERALES" value="1" />
                        <Tab label="CANALES VENTA" value="2"/>
                        <Tab label="COSTOS Y PRECIOS" value="3"/>
                        <Tab label="PUNTOS DE IMPRESIÓN" value="4"/>
                    </TabList>
                    </Box>
                    <TabPanel value="1">
                        <Grid container spacing={2} >
                            {/**AGRUPACION */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>Agrupación</Title>
                                            <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                                <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                    <SelectComponent label="Familia" list={familias} name="ID_FAMILIA" onChange={handleInputChange} value={param.ID_FAMILIA ? param.ID_FAMILIA : '0'} disabled={true}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                    <SelectComponent label="Sub Familia" list={subFamilias} name="ID_SUB_FAMILIA" onChange={handleInputChange} value={param.ID_SUB_FAMILIA ? param.ID_SUB_FAMILIA : '0'} disabled={true}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                    <InputComponent label="Código de Producto Almacén" name="CODIGO_PRODUCTO" onChange={handleInputChange} value={data.CODIGO_PRODUCTO || ''} disabled={true}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                    <InputComponent label="Descripción del Artículo" name="NOMBRE_PRODUCTO" onChange={handleInputChange} value={data.NOMBRE_PRODUCTO || ''} disabled={true}/>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                            {/**DESCARGO POR RECETA */} 
                            { 
                            (tipo_producto_venta == 2) ? 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                <React.Fragment>
                                    <Box >
                                        <Title>Descargo por Receta</Title>
                                        <br/>    
                                            <Box >
                                                <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                        <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                                                            La Receta del Producto está formada por:
                                                        </Typography>
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                        <SearchComponent list={articulos} onChange={(e, value) => setDataArticulo(value)} value={dataArticulo}/>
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
                                                                    <TableCell align="center">NOMBRE ARTÍCULO</TableCell>
                                                                    <TableCell align="center">ÁREA DE DESCARGA</TableCell>
                                                                    <TableCell align="center">UNID. MED.</TableCell>
                                                                    <TableCell align="center">CANTIDAD</TableCell>
                                                                    <TableCell align="center">PRECIO UNID.</TableCell>
                                                                    <TableCell align="center">SUB TOTAL</TableCell>
                                                                    <TableCell align="center">INDISPENSABLE</TableCell>
                                                                    <TableCell align="center">ACCIONES</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_DESCARGO_RECETAS?.length > 0) && data.PRODUCTO_DESCARGO_RECETAS?.map((row, i) => (
                                                                <TableRow key={row.ID + i}>                                        
                                                                    <TableCell align="center" key={row.CODIGO_PRODUCTO}>{row.CODIGO_PRODUCTO}</TableCell>
                                                                    <TableCell align="center" key={row.NOMBRE_PRODUCTO}>{row.NOMBRE_PRODUCTO}</TableCell>
                                                                    <TableCell align="center" key={row.ID_AREA}>
                                                                        <SelectComponent list={areas} name="ID_AREA" onChange={e => handleInputTableRecetaChange(e,i)} value={row.ID_AREA ? row.ID_AREA : '0'}/>    
                                                                    </TableCell>
                                                                    <TableCell align="center" key={row.UNIDAD_MEDIDA}>{row.UNIDAD_MEDIDA}</TableCell>
                                                                    <TableCell align="center">
                                                                        <InputComponent type="number" min="0" name="CANTIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.CANTIDAD || ''} />    
                                                                    </TableCell>    
                                                                    <TableCell align="center">
                                                                        <InputComponent type="number" name="PRECIO_UNIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.PRECIO_UNIDAD || ''} />    
                                                                    </TableCell>    
                                                                    <TableCell align="center" key={row.SUB_TOTAL}> {parseFloat(row.SUB_TOTAL).toFixed(3)} </TableCell>      
                                                                    <TableCell align="center" key={row.INDISPENSABLE}>
                                                                        <Switch size="small" name="INDISPENSABLE" checked={row.INDISPENSABLE ? row.INDISPENSABLE : false} onChange={e => handleInputTableRecetaChange(e,i)}/> 
                                                                        { (row.INDISPENSABLE) ? ' Activado' : '    Desactivado'} 
                                                                    </TableCell> 
                                                                    <TableCell align="center"> 
                                                                        <IconButton aria-label="delete" 
                                                                            onClick={() => {
                                                                                if(row.FLG_NUEVO){
                                                                                    data.PRODUCTO_DESCARGO_RECETAS.map((x,idx) => {
                                                                                        if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID && x.FLG_NUEVO == true) {
                                                                                            data.PRODUCTO_DESCARGO_RECETAS.splice(idx, 1); 
                                                                                        }
                                                                                        x.ID = idx + 1;
                                                                                    })                                                               
                                                                                }
                                                                                setData({...data,PRODUCTO_DESCARGO_RECETAS: [...data.PRODUCTO_DESCARGO_RECETAS]})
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
                            :
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                <React.Fragment>
                                    <Box >
                                        <Title>Descarga Directa</Title>
                                        <br/>    
                                            <Box >
                                                <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                        <SelectComponent name="ID_AREA_DESCARGA" label="Seleccione Área de Descarga" list={areas} onChange={handleInputChange} value={data.ID_AREA_DESCARGA}/>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                    </Box>
                                </React.Fragment>
                                </Paper>               
                            </Grid> 
                            }
                            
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
                                                            <Typography>Ingreso Peso por Balanza: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="INGRESO_PESO_BALANZA" checked={data.INGRESO_PESO_BALANZA ? data.INGRESO_PESO_BALANZA : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.INGRESO_PESO_BALANZA) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            <Typography>Descuentos: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="DESCUENTOS" checked={data.DESCUENTOS ? data.DESCUENTOS : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.DESCUENTOS) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            <Typography>Área de Impresión: </Typography>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="AREA_IMPRESION" checked={data.AREA_IMPRESION ? data.AREA_IMPRESION : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Typography>{ (data.AREA_IMPRESION) ? ' Activado' : '    Desactivado'}</Typography>
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                    <TabPanel value="2" >
                        <Grid container spacing={2} >
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Title>Canales de Venta y Productos</Title>
                                                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                                                <Typography>Seleccione Canales: </Typography>
                                                            </Grid>
                                                            <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                                <SearchComponent
                                                                    multiple
                                                                    label=""
                                                                    list={canalVenta}
                                                                    value={(data.CANALES == '' || data.CANALES == null || data.CANALES == undefined) ? [] : JSON.parse(data.CANALES)}
                                                                    onChange={(ev, newva) => setData({...data, CANALES: JSON.stringify(newva)})}
                                                                />
                                                            </Grid>
                                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                <Button className="button-principal" variant="contained" startIcon={<Add />} size="small" onClick={addProductoCanalVenta} > AÑADIR </Button>
                                                            </Grid>
                                                        </Stack>                 
                                                    </Grid>              
                                                </Grid>
                                                <br/>    
                                                <Box >
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                Activar la misma configuración para todos los canales
                                                            </Grid>
                                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                <Switch size="small" name="CONFIGURACION_CANALES" checked={data.CONFIGURACION_CANALES ? data.CONFIGURACION_CANALES : false} onChange={handleInputChange}/> 
                                                                { (data.CONFIGURACION_CANALES) ? ' Activado' : '    Desactivado'}
                                                            </Grid>
                                                        </Stack>                 
                                                    </Grid>  
                                                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small" aria-label="a dense table" >
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">Canales de Venta</TableCell>
                                                                        <TableCell align="center">Opciones</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTO_CANAL_VENTA?.length > 0) && data.PRODUCTO_CANAL_VENTA?.map(row => (
                                                                    <TableRow key={row.ID_PRODUCTO_CANAL_VENTA}>                                        
                                                                        <TableCell align="center" key={row.CANAL_VENTA}>{row.CANAL_VENTA}</TableCell>
                                                                        <TableCell align="center"> 
                                                                            <IconButton onClick={() => deleteProductoCanalVenta(row.ID_PRODUCTO_CANAL_VENTA)}>
                                                                                <DeleteIcon color="error"/>
                                                                            </IconButton>
                                                                            <IconButton onClick={() => { loadProductoCanalVentaReceta(row.ID_PRODUCTO_CANAL_VENTA) } }>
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
                                                        (data.PRODUCTO_CANAL_VENTA?.length > 0 && data.ID_PRODUCTO_CANAL_VENTA != 0 ) &&
                                                        
                                                            <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                                <Grid container spacing={2}>
                                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                        <TableContainer component={Paper}>
                                                                            <Table size="small" aria-label="a dense table" >
                                                                                <TableHead className={"header-table"}>
                                                                                    <TableRow>
                                                                                        <TableCell align="center">Artículos de Receta</TableCell>
                                                                                        <TableCell align="center">Conf. Artículos No Indispensable</TableCell>
                                                                                    </TableRow>
                                                                                </TableHead>
                                                                                <TableBody>
                                                                                    { (data.PRODUCTO_CANAL_VENTA_RECETAS?.length > 0) && data.PRODUCTO_CANAL_VENTA_RECETAS?.map((row, i) => (
                                                                                    <TableRow key={row.ID_PRODUCTO_CANAL_VENTA_RECETA}>                                        
                                                                                        <TableCell align="center" key={row.ARTICULO}>{row.ARTICULO}</TableCell>
                                                                                        <TableCell align="center">
                                                                                            <Switch size="small" name="ESTADO" checked={row.ESTADO ? row.ESTADO : false} onChange={(ev) => desactivarProductoCanalVentaReceta(row.ID_PRODUCTO_CANAL_VENTA_RECETA, !row.ESTADO) }/> 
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
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                        </Grid>
                    </TabPanel>
                    <TabPanel value="3" >
                        <Grid container spacing={2} >
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>Tiendas y Costos por Canal</Title>
                                            <Box >
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}>
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small" aria-label="a dense table" >
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">Tiendas del Producto</TableCell>
                                                                        <TableCell align="center">Estado</TableCell>
                                                                        <TableCell align="center">Configurado</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                    <TableRow key={row.ID_PRODUCTO_TIENDA} onClick={() => { loadProductoTiendaCostoCanal(row.ID_PRODUCTO_TIENDA, row.TIENDA) }}>                                        
                                                                        <TableCell align="center" key={row.TIENDA}>{row.TIENDA}</TableCell>                                        
                                                                        <TableCell align="center" key={row.ESTADO_COSTO}>
                                                                                <Switch size="small" name="ESTADO_COSTO" checked={row.ESTADO_COSTO ? row.ESTADO_COSTO : false} onChange={() => desactivarEstadoCostoProductoTienda(row.ID_PRODUCTO_TIENDA, !row.ESTADO_COSTO)}/> 
                                                                                { (row.ESTADO_COSTO) ? ' Activado' : '    Desactivado'}
                                                                        </TableCell>
                                                                        <TableCell align="center"> 
                                                                            <IconButton>
                                                                                {(row.CONFIGURADO == 0) ? <CheckCircleOutlineIcon color="disabled"/> : <CheckCircleIcon color="primary" />}
                                                                            </IconButton>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </TableContainer>
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                            <br/>
                                            <Box >
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <Grid item xs={12} sm={12} md={12} lg={5} xl={5} xxl={5}>
                                                                Aplicar Parámetros a todas la tiendas 
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={12} lg={7} xl={7} xxl={7}>
                                                                <Button className="button-principal" variant="contained" startIcon={<CheckIcon />} size="small"> APLICAR </Button>
                                                            </Grid>
                                                        </Stack>
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small">
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center" colSpan={10}>{data.TIENDA || ''}</TableCell>
                                                                        <TableCell align="center" colSpan={2}><Button className="button-principal" variant="contained" startIcon={<CheckIcon />} size="small" onClick={saveProductoTiendCostoCanalVenta}> LISTO </Button></TableCell>
                                                                    </TableRow>
                                                                    <TableRow>
                                                                        <TableCell align="center">Canal de Venta</TableCell>
                                                                        <TableCell align="center">Costo Insumo</TableCell>
                                                                        <TableCell align="center">Costo 2</TableCell>
                                                                        <TableCell align="center">Costo 3</TableCell>
                                                                        <TableCell align="center">Costo Total</TableCell>
                                                                        <TableCell align="center">Precio Neto</TableCell>
                                                                        <TableCell align="center" colSpan={2}>IGV</TableCell>
                                                                        <TableCell align="center" colSpan={2}>RC</TableCell>
                                                                        <TableCell align="center">Precio Venta</TableCell>
                                                                        <TableCell align="center">Rentabilidad</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTO_TIENDA_COSTO_CANAL?.length > 0) && data.PRODUCTO_TIENDA_COSTO_CANAL?.map((row,i) => (
                                                                    <TableRow key={row.ID_PRODUCTO_TIENDA_COSTO_CANAL}>                                        
                                                                        <TableCell align="center">{row.CANAL_VENTA}</TableCell>                
                                                                        <TableCell align="center">{parseFloat(row.COSTO_INSUMO).toFixed(4)}</TableCell>   
                                                                        <TableCell align="center">
                                                                            <InputComponent type="number" min="0" name="COSTO_2" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.COSTO_2 || ''} />    
                                                                        </TableCell>         
                                                                        <TableCell align="center">
                                                                            <InputComponent type="number" min="0" name="COSTO_3" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.COSTO_3 || ''} />    
                                                                        </TableCell>       
                                                                        <TableCell align="center">{parseFloat(row.COSTO_TOTAL).toFixed(4)}</TableCell>   
                                                                        <TableCell align="center">{parseFloat(row.PRECIO_NETO).toFixed(4)}</TableCell>    
                                                                        <TableCell align="center"> 
                                                                            <Checkbox name="APLICA_IGV" size="small" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} defaultValue={row.APLICA_IGV || false}/>
                                                                        </TableCell>         
                                                                        <TableCell align="center">  {parseFloat(row.IGV).toFixed(4)} </TableCell>   
                                                                        <TableCell align="center"> 
                                                                            <Checkbox name="APLICA_RC" size="small" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} defaultValue={row.APLICA_RC || false}/> 
                                                                        </TableCell>    
                                                                        <TableCell align="center"> {parseFloat(row.RC).toFixed(4)} </TableCell>                                 
                                                                        <TableCell align="center">
                                                                            <InputComponent type="number" min="0" name="PRECIO_VENTA" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.PRECIO_VENTA || ''} />
                                                                        </TableCell>
                                                                        <TableCell align="center"> {parseFloat(row.RENTABILIDAD).toFixed(4)} </TableCell>
                                                                    </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </TableContainer>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                        </Box>
                                        <br/>
                                        
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                              
                        </Grid>
                    </TabPanel>
                    <TabPanel value="4">
                        <Grid container spacing={2} >
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Title>Tiendas y Áreas de Impresión</Title>
                                            <Box >
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small" aria-label="a dense table" >
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">Tiendas</TableCell>
                                                                        <TableCell align="center"></TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                    <TableRow key={row.ID_PRODUCTO_TIENDA}>                                        
                                                                        <TableCell align="center" key={row.TIENDA}>{row.TIENDA}</TableCell>   
                                                                        <TableCell align="center"> 
                                                                            <IconButton onClick={() => loadProductoTiendaImpresoras(row.ID_TIENDA,row.ID_PRODUCTO_TIENDA)}>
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
                                                                                    label="Seleccione Punto de Impresión"
                                                                                    list={impresoras}
                                                                                    value={(data.IMPRESORAS == '' || data.IMPRESORAS == null || data.IMPRESORAS == undefined) ? [] : JSON.parse(data.IMPRESORAS)}
                                                                                    onChange={(ev, newva) => setData({...data, IMPRESORAS: JSON.stringify(newva)})}
                                                                                />
                                                                            </Grid>
                                                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                                <Button className="button-principal" variant="contained" startIcon={<Add />} size="small" onClick={addProductoTiendaImpresoras} > AÑADIR </Button>
                                                                            </Grid>
                                                                        </Stack>                 
                                                                    </Grid>  
                                                                    <br/>
                                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                        <TableContainer component={Paper}>
                                                                            <Table size="small" aria-label="a dense table" >
                                                                                <TableHead className={"header-table"}>
                                                                                    <TableRow>
                                                                                        <TableCell align="center">Puntos de Impresión</TableCell>
                                                                                        <TableCell align="center"></TableCell>
                                                                                    </TableRow>
                                                                                </TableHead>
                                                                                <TableBody>
                                                                                    { (data.PRODUCTO_TIENDA_IMPRESORAS?.length > 0) && data.PRODUCTO_TIENDA_IMPRESORAS?.map((row, i) => (
                                                                                    <TableRow key={row.ID_PRODUCTO_TIENDA_IMPRESORA}>                                        
                                                                                        <TableCell align="center" key={row.PUNTO_IMPRESION}>{row.PUNTO_IMPRESION}</TableCell>
                                                                                        <TableCell align="center">
                                                                                            <IconButton onClick={() => deleteProductoTiendaImpresora(row.ID_PRODUCTO_TIENDA_IMPRESORA)}>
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
                                                                
                                                            </Grid>
                                                    }
                                                </Grid>
                                            </Box>
                                        </Box>
                                        <br/>
                                        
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

