import React, { memo, useState, useEffect, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Paper, Box, Grid, Switch, Stack, Table, TableCell, TableHead, TableBody, TableRow, TableContainer, Tab} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { useFormValidation } from '../../../../hooks/useFormValidation';

export const ProductosDetailPage = memo(() => {
    const { setLoader } = useContext(Context);
    const [ value, setValue ] = React.useState('1');
    const { push } = useHistory();
    const [ openModalMarcas, setOpenModalMarcas ] = useState(false);
    const [ categorias, setCategorias] = useState([]);
    const [ subCategorias, setSubCategorias] = useState([]);
    const [ productosMercaderias, setProductosMercaderias ] = useState([]);
    const [ tiendas, setTiendas] = useState([]);
    const [ areasByTienda, setAreasByTienda] = useState([]);
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ unidades, setUnidades ] = useState([]);
    const [ proveedor, setProveedor ] = useState([]);
    const [ moneda, setMoneda ] = useState([]);
    const [ tipoProcesamiento, setTipoProcesamiento ] = useState([]);
    const [ tipoProductoVenta, setTipoProductoVenta ] = useState([]);
    const [ productoTiendaAreasAlmacen, setProductoTiendaAreasAlmacen ] = useState([]);

    const [ valueProductoPorcionamiento, setValueProductoPorcionamiento] = useState(0);
    const [ valueProductoIntermedio, setValueProductoIntermedio] = useState(0);

    const initialValues = {
        ID_PRODUCTO: 0,
        CODIGO_PRODUCTO: '', 
        ID_TIPO_PRODUCTO: 0,
        ID_CATEGORIA: 0, 
        ID_SUB_CATEGORIA: 0, 
        NOMBRE_PRODUCTO: '', 
        OBSERVACIONES: '', 
        NOMBRE_CORTO: '', 
        CODIGO_SAP:'', 
        ID_UNIDAD_INVENTARIO: 0, 
        ID_UNIDAD_CONSUMO: 0, 
        FACTOR_CONVERSION: 0, 
        USUARIO_CREACION: '', 
        FECHA_CREACION: '', 
        USUARIO_MODIFICACION: '', 
        FECHA_MODIFICACION: '', 
        ESTADO: true, 
        CONTROL_DIARIO: true, 
        PORCIONAMIENTO_COCINA: true,
        APLICA_PERCEPCION: false, 
        PORCENTAJE_PERCEPCION: 0,  
        ID_TIPO_PROCESAMIENTO: 1,  
        ID_TIPO_PRODUCTO_VENTA: null,      
        PRODUCTOS_PORCIONAMIENTO: [], 
        PRODUCTOS_INTERMEDIOS: [], 
        COSTO_TOTAL_INSUMOS: 0, 
        PRODUCTO_PRESENTACIONES: [],
        PRODUCTO_TIENDAS: [],
        PRODUCTO_TIENDA_AREAS_ALMACEN: [],
        TIENDAS: '',
        AREAS: '',
        ID_PRODUCTO_TIENDA: 0,
        PRODUCTOS_PORCIONAMIENTO_DESCARGA: [],
        PRODUCTOS_INTERMEDIOS_DESCARGA: []
    };

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIPO_PRODUCTO' in fieldValues){
            temp.ID_TIPO_PRODUCTO = (fieldValues.ID_TIPO_PRODUCTO == 0) ? 'Tipo de Producto es Requerido!' : '';
            if(fieldValues.ID_TIPO_PRODUCTO == 0) {
                MessageUtil('warning','','Tipo de Producto es Requerido!')
            }
        }
        if ('ID_CATEGORIA' in fieldValues){
            temp.ID_CATEGORIA = (fieldValues.ID_CATEGORIA == 0) ? 'Categoría es Requerido!' : '';
            if(fieldValues.ID_CATEGORIA == 0) {
                MessageUtil('warning','','Categoría es Requerido!')
            }
        }
        if ('ID_SUB_CATEGORIA' in fieldValues){
            temp.ID_SUB_CATEGORIA = (fieldValues.ID_SUB_CATEGORIA == 0) ? 'Sub Categoría es Requerido!' : '';
            if(fieldValues.ID_SUB_CATEGORIA == 0){
                MessageUtil('warning','','Sub Categoría es Requerido!')
            }
        }
        if ('NOMBRE_PRODUCTO' in fieldValues){
            temp.NOMBRE_PRODUCTO = (fieldValues.NOMBRE_PRODUCTO == '') ? 'Descripción de Producto es Requerido!' : '';
            if(fieldValues.NOMBRE_PRODUCTO == ''){
                MessageUtil('warning','','Descripción de Producto es Requerido!')
            }
        }
        if ('NOMBRE_CORTO' in fieldValues){
            temp.NOMBRE_CORTO = (fieldValues.NOMBRE_CORTO == '') ? 'Descripción Resumida es Requerido!' : '';
            if(fieldValues.NOMBRE_CORTO == ''){
                MessageUtil('warning','','Descripción Resumida es Requerido!')
            }
        }
        if ('ID_UNIDAD_INVENTARIO' in fieldValues){
            temp.ID_UNIDAD_INVENTARIO = (fieldValues.ID_UNIDAD_INVENTARIO == 0) ? 'Unidad de Inventario es Requerido!' : '';
            if(fieldValues.ID_UNIDAD_INVENTARIO == 0){
                MessageUtil('warning','','Unidad de Inventario es Requerido!')
            }
        }
        if ('ID_UNIDAD_CONSUMO' in fieldValues){
            temp.ID_UNIDAD_CONSUMO = (fieldValues.ID_UNIDAD_CONSUMO == 0) ? 'Unidad de Consumo es Requerido!' : '';
            if(fieldValues.ID_UNIDAD_CONSUMO == 0){
                MessageUtil('warning','','Unidad de Consumo es Requerido!')
            }
        }
        if ('FACTOR_CONVERSION' in fieldValues){
            temp.FACTOR_CONVERSION = (fieldValues.FACTOR_CONVERSION == '') ? 'Factor de Conversión es Requerido!' : '';
            if(fieldValues.FACTOR_CONVERSION == ''){
                MessageUtil('warning','','Factor de Conversión es Requerido!')
            }
        }
        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
       
    const handleInputChange = (e) => {    
        const {name, value} = e.target;
        handleInputFormChange(e);

        if(name == 'ID_TIPO_PRODUCTO'){
            cargarCategorias(value);
        }
        if(name == 'ID_CATEGORIA'){
            cargarSubCategorias(value);
        }
        if(name == 'ID_TIPO_PROCESAMIENTO' && value == 2){
            if(data.ID_TIPO_PRODUCTO_VENTA == null || data.ID_TIPO_PRODUCTO_VENTA == 0){
                setData({...data, ID_TIPO_PROCESAMIENTO: value, ID_TIPO_PRODUCTO_VENTA: 2})
            }
        }
    }
    
    const handleInputTablePorcionamientoChange = (e, index) => {
        const { name, value, checked, type } = e?.target;
        const list = [...data.PRODUCTOS_PORCIONAMIENTO];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTOS_PORCIONAMIENTO: list});
    };

    const handleInputTableIntermediosChange = (e, index) => {
        const { name, value, checked, type } = e?.target;
        const list = [...data.PRODUCTOS_INTERMEDIOS];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        list[index]["SUB_TOTAL"] = list[index]["CANTIDAD"] * list[index]["PRECIO_UNIDAD"];
        let sum = 0;
        list.forEach(x => sum += x.SUB_TOTAL);
        setData({...data, PRODUCTOS_INTERMEDIOS: list, COSTO_TOTAL_INSUMOS: parseFloat(sum).toFixed(3)});

    };

    const handleInputTableMarcasChange = (e, index) => {
        const list = [...data.PRODUCTO_PRESENTACIONES];
        const { name, value, checked, type } = e?.target;
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTO_PRESENTACIONES: list});
    };

    const handleInputTablePorcionamientoDescargaChange = (e, index) => {
        const { name, value, checked, type } = e?.target;
        const list = [...data.PRODUCTOS_PORCIONAMIENTO_DESCARGA];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTOS_PORCIONAMIENTO_DESCARGA: list});
    };

    const handleInputTableIntermediosDescargaChange = (e, index) => {
        const { name, value, checked, type } = e?.target;
        const list = [...data.PRODUCTOS_INTERMEDIOS_DESCARGA];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTOS_INTERMEDIOS_DESCARGA: list});
    };

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/almacen/productos/productos-admin'); 

    /* SAVE EDIT LOAD PRODUCTO*/
    const save = () => {
        if(validate()){
            if(data.ID_TIPO_PROCESAMIENTO == 4){
                if(data.PRODUCTOS_INTERMEDIOS.length > 0){
                    let articulos_cero = data.PRODUCTOS_INTERMEDIOS.filter( x => x.CANTIDAD == 0);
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
                params: {...data},
                fnOk: (resp) => {
                    let message = resp?.message;
                    backUrl()
                    MessageUtil('success', 'En hora buena!', message) 
                }
            });
        }
    }

    const loadProducto = () => {
        if(id != 'new'){
            setLoader(true);
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                queryId: 57,
                params:{ ID_PRODUCTO: (id === 'new' ? 0 : id) },
                fnOk: (resp) => {
                    if(resp?.dataObject){
                        const { ID_TIPO_PRODUCTO, ID_CATEGORIA } = resp?.dataObject;
                        cargarCategorias(ID_TIPO_PRODUCTO);
                        cargarSubCategorias(ID_CATEGORIA);

                        setData({
                            ...resp.dataObject, 
                            PRODUCTOS_PORCIONAMIENTO: JSON.parse(resp.dataObject?.PRODUCTOS_PORCIONAMIENTO),
                            PRODUCTOS_INTERMEDIOS: JSON.parse(resp.dataObject?.PRODUCTOS_INTERMEDIOS),
                            PRODUCTO_PRESENTACIONES: JSON.parse(resp.dataObject?.PRODUCTO_PRESENTACIONES) || [],
                            PRODUCTO_TIENDAS: JSON.parse(resp.dataObject?.PRODUCTO_TIENDAS) || [],
                            PRODUCTO_TIENDA_AREAS_ALMACEN: [],
                            AREAS: '',
                            TIENDAS: '',
                            ID_PRODUCTO_TIENDA: 0,
                            PRODUCTOS_PORCIONAMIENTO_DESCARGA: [],
                            PRODUCTOS_INTERMEDIOS_DESCARGA: []
                        })
                    }
                    else{
                        setData({...data})
                    }
                    
                    setLoader(false); 
                }
            });
        }
        
    }
    /*Load de Combos*/
    const cargarTipoProducto = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 105,
            fnOk: (resp) => {
                setTipoProducto(resp.dataList);
            }
        });
    }

    const cargarCategorias = (ID_TIPO_PRODUCTO = 0) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            params: {ID_TIPO_PRODUCTO},
            fnOk: (resp) => {
                setCategorias(resp.dataList);
            }
        });
    }

    const cargarSubCategorias = (ID_CATEGORIA = 0) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 95,
            params: {ID_CATEGORIA},
            fnOk: (resp) => {
                setSubCategorias(resp.dataList);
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

    const cargarProductosMercaderias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 211,
            fnOk: (resp) => {
                setProductosMercaderias(resp.dataList);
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

    const cargarAreasByTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 152,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setAreasByTienda(resp.dataList || []);
            }
        });
    }

    const cargarProveedor = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 167,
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

    const cargarTipoProcesamiento = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 209,
            fnOk: (resp) => {
                setTipoProcesamiento(resp.dataList);
            }
        });
    }

    const cargarTipoProductoVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 210,
            fnOk: (resp) => {
                setTipoProductoVenta(resp.dataList);
            }
        });
    }


    const cargarAreasAlmacenByProdTienda = (ID_PRODUCTO_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 218,
            params: {ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                setProductoTiendaAreasAlmacen(resp.dataList || []);
            }
        });
    }

    /*Agrega Presentaciones*/
    const addPresentacion = (presentacion) => {
        let IS_Repetido = data?.PRODUCTO_PRESENTACIONES?.filter(x => x.DESCRIPCION_MARCA == presentacion.DESCRIPCION_MARCA) || [];
        if(IS_Repetido.length == 0){
            setOpenModalMarcas(false);
            setData({...data, PRODUCTO_PRESENTACIONES: [...data?.PRODUCTO_PRESENTACIONES || [], presentacion ]})
        } else {
            MessageUtil('warning','Advertencia!', "La presentación ya ha sido registrada."); 
        }
    }

    /*Producto Porcionable*/
    const addProductoPorcionable = () => {
        if(valueProductoPorcionamiento != 0){
            let IS_Repetido = data?.ARTICULOS?.filter(x => x.ID_PRODUCTO == valueProductoPorcionamiento) || [];
            if(IS_Repetido.length == 0){
                const objProd = productosMercaderias.find(x => x.value == valueProductoPorcionamiento)
                setData({...data, PRODUCTOS_PORCIONAMIENTO: [...data?.PRODUCTOS_PORCIONAMIENTO || [], 
                        {
                            ID_PRODUCTO_PORCIONAMIENTO: 0,
                            ID_PRODUCTO: objProd.value, 
                            CODIGO_PRODUCTO: objProd.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: objProd.label, 
                            UNIDAD_INVENTARIO: objProd.UNIDAD_INVENTARIO, 
                            UNIDAD_CONSUMO: objProd.UNIDAD_CONSUMO, 
                            ID: (data?.PRODUCTOS_PORCIONAMIENTO?.length + 1), 
                            FLG_ESTADO: true
                        } 
                    ]
                })
            } else {

                MessageUtil('warning','Advertencia!', "El Producto ya se encuentra seleccionado."); 
            }         
            
            setValueProductoPorcionamiento(0);   
        } else {
             MessageUtil('warning','Advertencia!', "No ha seleccionado un producto."); 
        }
    }
    
    const deleteProductoPorcionable = ({ ID_PRODUCTO_PORCIONAMIENTO, ID, ID_PRODUCTO }) => {
          
        const new_pp = data.PRODUCTOS_PORCIONAMIENTO;
        new_pp.map((x,idx) => {
            if ( ID_PRODUCTO == x.ID_PRODUCTO && ID == x.ID && x.ID_PRODUCTO_PORCIONAMIENTO == ID_PRODUCTO_PORCIONAMIENTO) {
                new_pp.splice(idx, 1); 
            }
            x.ID = idx + 1;
        })

        if(ID_PRODUCTO_PORCIONAMIENTO == 0){
            MessageUtil('success', 'En hora buena!', 'Eliminado Correctamente')
        } 
        else{
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 274,
                params: {ID_PRODUCTO_PORCIONAMIENTO},
                fnOk: (resp) => {
                    let message = resp?.message;
                    MessageUtil('success', 'En hora buena!', message) 
                }
            });
        }

        setData({...data, PRODUCTOS_PORCIONAMIENTO: new_pp}) 
    }

    /*Agrega Producto Intermedio*/
    const addProductoIntermedio = () => {
        if(valueProductoIntermedio != 0){
            let IS_Repetido = data?.PRODUCTOS_INTERMEDIOS?.filter(x => x.ID_PRODUCTO == valueProductoIntermedio) || [];
            if(IS_Repetido.length == 0){
                const objProd = productosMercaderias.find(x => x.value == valueProductoIntermedio);
                setData({...data, PRODUCTOS_INTERMEDIOS: [...data?.PRODUCTOS_INTERMEDIOS || [], 
                        {
                            ID_PRODUCTO_INTERMEDIO: 0,
                            ID_PRODUCTO: objProd.value, 
                            CODIGO_PRODUCTO: objProd.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: objProd.label, 
                            UNIDAD_INVENTARIO: objProd.UNIDAD_INVENTARIO, 
                            ID: (data?.PRODUCTOS_INTERMEDIOS?.length + 1), 
                            CANTIDAD: 0,
                            PRECIO_UNIDAD: 0,
                            SUB_TOTAL: 0
                        } 
                    ]
                })
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }          
            
            setValueProductoIntermedio(0)  
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    }

    const deleteProductoIntermedio = ({ID_PRODUCTO_INTERMEDIO, ID_PRODUCTO, ID}) => {
        const new_pi = data.PRODUCTOS_INTERMEDIOS;
        new_pi.map((x,idx) => {
            if ( ID_PRODUCTO == x.ID_PRODUCTO && ID == x.ID && x.ID_PRODUCTO_INTERMEDIO == ID_PRODUCTO_INTERMEDIO) {
                new_pi.splice(idx, 1); 
            }
            x.ID = idx + 1;
        })

        if(ID_PRODUCTO_INTERMEDIO == 0){
            MessageUtil('success', 'En hora buena!', 'Eliminado Correctamente')                                                              
        }
        else{
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 276,
                params: {ID_PRODUCTO_INTERMEDIO},
                fnOk: (resp) => {
                    let message = resp?.message;
                    MessageUtil('success', 'En hora buena!', message) 
                }
            });
        }
        setData({...data, PRODUCTOS_INTERMEDIOS: new_pi})
    }

    /* PRODUCTO TIENDAS */
    const loadProductoTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 110,
            params: {ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDAS: resp?.dataList, TIENDAS: ''});
            }
        });
    }

    const saveProductoTiendas = (PRODUCTO_TIENDAS) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 109,
            params: {ID_PRODUCTO: id, PRODUCTO_TIENDAS},
            fnOk: (resp) => {
                loadProductoTiendas();      
            }
        });
    }

    const deleteProductoTiendas = (ID_PRODUCTO_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 111,
            params: {ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                let message = resp?.message;  
                MessageUtil('success', 'Alerta','Tienda eliminada correctamente!')
                loadProductoTiendas()       
            }
        });
    }

    const addProductoTiendas = () => {
        let array_tiendas = data?.TIENDAS.split(',').map(x => { 
            return {ID_PRODUCTO_TIENDA: 0, ID_TIENDA: x} 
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
    /*PRODUCTO TIENDA AREAS ALMACEN */
    const loadProductoTiendaAreas = (ID_PRODUCTO_TIENDA, ID_TIENDA = null) => {
        if(ID_TIENDA != null){
            cargarAreasByTienda(ID_TIENDA);
        }
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 112,
            params: {ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDA_AREAS_ALMACEN: resp?.dataList, ID_PRODUCTO_TIENDA, AREAS: ''});
            }
        });
    }

    const saveProductoTiendaAreas = (PRODUCTO_TIENDA_AREAS_ALMACEN) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 113,
            params: {PRODUCTO_TIENDA_AREAS_ALMACEN},
            fnOk: (resp) => {
                loadProductoTiendaAreas(data.ID_PRODUCTO_TIENDA);     
            }
        });
    }

    const desactivarProductoTiendaArea = (ID_PRODUCTO_TIENDA_AREA_ALMACEN, ESTADO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 114,
            params: {ID_PRODUCTO_TIENDA_AREA_ALMACEN, ESTADO},
            fnOk: (resp) => {
                loadProductoTiendaAreas(data.ID_PRODUCTO_TIENDA)       
            }
        });
    }

    const addProductoTiendaAreasAlmacen = () => {
        let array_areas = data?.AREAS.split(',').map(x => { 
            return {ID_PRODUCTO_TIENDA_AREA_ALMACEN: 0, ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA, ID_TIENDA_AREA_ALMACEN: x} 
        })
        
        if(data.PRODUCTO_TIENDA_AREAS_ALMACEN?.length == 0){
            saveProductoTiendaAreas(array_areas)
        }
        else{
            let new_array_areas = [];
            array_areas.map(art => {
                if(data.PRODUCTO_TIENDA_AREAS_ALMACEN?.find( a => a.ID_TIENDA_AREA_ALMACEN == art.ID_TIENDA_AREA_ALMACEN)){
                    MessageUtil('warning','Alerta','Ya Existe el Área seleccionada')
                }
                else{
                    new_array_areas = [...new_array_areas, {ID_PRODUCTO_TIENDA_AREA_ALMACEN: 0, ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA, ID_TIENDA_AREA_ALMACEN: art.ID_TIENDA_AREA_ALMACEN}]
                }
            })
            saveProductoTiendaAreas(new_array_areas);
        }
    }

    /*PRODUCTO => AREAS DESCARGA*/
    const loadProductoDescarga = (ID_PRODUCTO_TIENDA, ID_TIPO_PROCESAMIENTO) => {
        //cargarAreasAlmacenByProdTienda(ID_PRODUCTO_TIENDA);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 219,
            params: {ID_PRODUCTO_TIENDA, ID_TIPO_PROCESAMIENTO},
            fnOk: (resp) => {
                if(ID_TIPO_PROCESAMIENTO == 3){
                    setData({...data, PRODUCTOS_PORCIONAMIENTO_DESCARGA: resp?.dataList, ID_PRODUCTO_TIENDA});
                }
                if(ID_TIPO_PROCESAMIENTO == 4){
                    setData({...data, PRODUCTOS_INTERMEDIOS_DESCARGA: resp?.dataList || [], ID_PRODUCTO_TIENDA});
                }
            }
        });
    }

    useEffect(() => {
        cargarCategorias();
        cargarSubCategorias();
        cargarTipoProducto();
        cargarUnidades();
        cargarProductosMercaderias();
        cargarTipoProcesamiento();
        loadProducto();
        cargarTipoProductoVenta();
        cargarTiendas();
        cargarProveedor();
        cargarMoneda();
    }, []);

    const tabHandleChange = (event, newValue) => {
      setValue(newValue);
      setData({...data, ID_PRODUCTO_TIENDA: 0})
    };

    const configurarProductoVenta = (ID_TIPO_PRODUCTO_VENTA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 56,
            params: {...data},
        });
        push(`/almacen/productos/producto-venta/${id}/${ID_TIPO_PRODUCTO_VENTA}`);
    } 

    return (
        <>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={tabHandleChange}>
                        <Tab label="DATOS GENERALES" value="1" />
                        <Tab label="PRESENTACIONES" value="2" disabled={id == 'new' ? true : false}/>
                        <Tab label="ÁREA PRODUCTO" value="3" disabled={id == 'new' ? true : false}/>
                        <Tab label="ÁREA DE DESCARGA" value="4" disabled={(id == 'new' || data.ID_TIPO_PROCESAMIENTO == 1 || data.ID_TIPO_PROCESAMIENTO == 2) ? true : false}/>
                    </TabList>
                    </Box>
                    {
                        /**AGRUPACION */
                        (value != '1') &&
                        <Box sx={{pt: 3, pl: 3,pr: 3}}>
                            <Grid container spacing={2}> 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p:2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Controls.Title>Información del Producto</Controls.Title>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                        <Controls.SelectComponent label="Categoría" list={categorias} name="ID_CATEGORIA" onChange={handleInputChange} value={data.ID_CATEGORIA || 0} disabled={true}/>
                                                    </Grid> 
                                                    <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                        <Controls.SelectComponent label="Sub Categoría" list={subCategorias} name="ID_SUB_CATEGORIA" onChange={handleInputChange} value={data.ID_SUB_CATEGORIA || 0} disabled={true}/>
                                                    </Grid> 
                                                    <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                        <Controls.InputComponent label="Código de Producto Almacén" name="CODIGO_PRODUCTO" onChange={handleInputChange} value={data.CODIGO_PRODUCTO || ''} disabled={true}/>
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                        <Controls.InputComponent label="Descripción del Producto" name="NOMBRE_PRODUCTO" onChange={handleInputChange} value={data.NOMBRE_PRODUCTO || ''} disabled={true}/>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            </Grid>
                        </Box>
                    } 
                    
                    <TabPanel value="1">
                        <Grid container spacing={2} >
                            {/**DATOS GENERALES */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box >
                                            <Controls.Title>DATOS GENERALES</Controls.Title>
                                            <div className='div-header-new'>
                                                <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data.CODIGO_PRODUCTO}  </div>
                                                <div className='div-new-update'> {(id === 'new') ? 'NUEVO' : (data.ESTADO ? 'Activo' : 'Inactivo')} </div>
                                            </div>  
                                            <br/>    
                                            <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Controls.SelectComponent label="Tipo de Producto" list={tipoProducto} name="ID_TIPO_PRODUCTO" onChange={handleInputChange} error={errors.ID_TIPO_PRODUCTO} value={data.ID_TIPO_PRODUCTO || 0}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Controls.SelectComponent label="Categoría" list={categorias} name="ID_CATEGORIA" onChange={handleInputChange} error={errors.ID_CATEGORIA} value={data.ID_CATEGORIA || 0}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Controls.SelectComponent label="Sub Categoría" list={subCategorias} name="ID_SUB_CATEGORIA" onChange={handleInputChange} error={errors.ID_SUB_CATEGORIA} value={data.ID_SUB_CATEGORIA || 0}/>
                                                </Grid> 
                                                <Grid item xs={12} sm={12} md={6} lg={8} xl={8} xxl={8}>
                                                    <Controls.InputComponent label="Ingresa la Descripción del Artículo" name="NOMBRE_PRODUCTO" onChange={handleInputChange} error={errors.NOMBRE_PRODUCTO} value={data.NOMBRE_PRODUCTO || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Controls.InputComponent label="Código migración de SAP" name="CODIGO_SAP" onChange={handleInputChange} value={data.CODIGO_SAP || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                    <Controls.InputComponent label="Descripción Resumida" name="NOMBRE_CORTO" onChange={handleInputChange} error={errors.NOMBRE_CORTO} value={data.NOMBRE_CORTO || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                    <Controls.InputComponent label="Código de Barras" name="CODIGO_BARRAS" onChange={handleInputChange} value={data.CODIGO_BARRAS || ''}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <Controls.TextAreaComponent label="Observaciones" name="OBSERVACIONES" onChange={handleInputChange} value={data.OBSERVACIONES || ''}/>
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
                                            <Controls.Title>UNIDADES DE MEDIDA</Controls.Title>
                                            <br/>    
                                            <Grid container spacing={2}>
                                                <Grid item xs={10} sm={10} md={10} lg={3} xl={3} xxl={3}>
                                                    <Controls.SearchComponent label="Ingrese Unidad de Inventario" list={unidades} name="ID_UNIDAD_INVENTARIO" onChange={handleInputChange} error={errors.ID_UNIDAD_INVENTARIO} value={data?.ID_UNIDAD_INVENTARIO || 0}/>
                                                </Grid>
                                                <Grid item xs={2} sm={2} md={2} lg={1} xl={1} xxl={1}>
                                                    <Controls.ButtonIconComponent title="Es la unidad de medida con la que el producto se almacena" icon={ICON.INFO}/>
                                                </Grid>
                                                <Grid item xs={10} sm={10} md={10} lg={3} xl={3} xxl={3}>
                                                    <Controls.SearchComponent label="Ingrese Unidad de Consumo" list={unidades} name="ID_UNIDAD_CONSUMO" onChange={handleInputChange} error={errors.ID_UNIDAD_CONSUMO} value={data?.ID_UNIDAD_CONSUMO || 0}/>
                                                </Grid>
                                                <Grid item xs={2} sm={2} md={2} lg={1} xl={1} xxl={1}>
                                                    <Controls.ButtonIconComponent title="Es la unidad de medida con la que el producto se consume" icon={ICON.INFO}/>
                                                </Grid>
                                                <Grid item xs={10} sm={10} md={10} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="Factor de Conversión" name="FACTOR_CONVERSION" onChange={handleInputChange} error={errors.FACTOR_CONVERSION} value={data?.FACTOR_CONVERSION || ''} type="decimal"/>
                                                </Grid>
                                                <Grid item xs={2} sm={2} md={2} lg={1} xl={1} xxl={1}>
                                                    <Controls.ButtonIconComponent title="Ej. Unid Inventario= Paquete (200 vasos) Unid Consumo= Vaso Entonces el Factor es 200" icon={ICON.INFO}/>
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
                                            <Controls.Title>PROPIEDADES</Controls.Title>
                                            <br/>    
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            Estado:
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            { (data.ESTADO) ? ' Activado' : 'Desactivado' }
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            Control Diario:
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="CONTROL_DIARIO" checked={data.CONTROL_DIARIO ? data.CONTROL_DIARIO : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            { (data.CONTROL_DIARIO) ? ' Activado' : 'Desactivado'}
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            Aplica Percepción:
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="APLICA_PERCEPCION" checked={data.APLICA_PERCEPCION ? data.APLICA_PERCEPCION : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            { (data.APLICA_PERCEPCION) ? ' Activado' : 'Desactivado'}
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                            Aplica en P. Cocina:
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            <Switch name="PORCIONAMIENTO_COCINA" checked={data.PORCIONAMIENTO_COCINA ? data.PORCIONAMIENTO_COCINA : false} onChange={handleInputChange}/>
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            { (data.PORCIONAMIENTO_COCINA) ? ' Activado' : 'Desactivado'}
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>                
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={7} sm={7} md={7} lg={7} xl={7} xxl={7}>
                                                            Porcentaje de Percepción:
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Controls.InputComponent label="" name="PORCENTAJE_PERCEPCION" onChange={handleInputChange} value={data.PORCENTAJE_PERCEPCION || ''} type="number" min={0} disabled={(data.APLICA_PERCEPCION) ? false : true}/>
                                                        </Grid>
                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                            %
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </React.Fragment>
                                </Paper>
                            </Grid>
                            {/**PROCESAMIENTO DEL PRODUCTO */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box>
                                        <Controls.Title>PROCESAMIENTO DEL PRODUCTO</Controls.Title>
                                        <br/>    
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <Controls.RadioComponent list={tipoProcesamiento} name="ID_TIPO_PROCESAMIENTO" value={data.ID_TIPO_PROCESAMIENTO || 1} onChange={handleInputChange} row/> 
                                                </Stack>                 
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </Paper>
                            </Grid>
                            {   /**PRODUCTO VENTA */
                                (data.ID_TIPO_PROCESAMIENTO == 2) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                        <React.Fragment>
                                            <Box >
                                                <Controls.Title>Producto Venta</Controls.Title>
                                                <br/>  
                                                <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                    <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                                        <Controls.RadioComponent list={tipoProductoVenta} name="ID_TIPO_PRODUCTO_VENTA" value={data.ID_TIPO_PRODUCTO_VENTA || ''} onChange={handleInputChange} row/>              
                                                    </Grid>
                                                    {
                                                        (id != 'new' && data.ID_TIPO_PRODUCTO_VENTA != null) && 
                                                        <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
                                                                <Controls.ButtonComponent title="Configuración de Venta" className="button-secondary" icon={ICON.SETTINGS} onClick={() => configurarProductoVenta(data.ID_TIPO_PRODUCTO_VENTA)} />
                                                            </Stack>
                                                        </Grid>
                                                    }
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Controls.ButtonIconComponent icon={ICON.BADGE}/>
                                                        Recuerda realizar la configuración de “Áreas de producto” antes de continuar con “Configuracion de Venta”
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            } 
                            {   /**PORCIONAMIENTO */
                                (data.ID_TIPO_PROCESAMIENTO == 3) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Porcionamiento</Controls.Title>
                                            <br/>    
                                            <Box>
                                                <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack spacing={2} direction="row" alignItems="center" justifyContent="flex-start">
                                                            <Grid item xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                                                                    El Producto se proporcionará en:
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                                <Controls.SearchComponent label="Seleccione Producto" list={productosMercaderias || []} name="valueProductoPorcionamiento" onChange={({target}) => setValueProductoPorcionamiento(target.value)} value={valueProductoPorcionamiento || 0}/>
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                                <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addProductoPorcionable}/>
                                                            </Grid>
                                                        </Stack>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                            <br/>
                                            <Box>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small">
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                                        <TableCell align="center">NOMBRE ARTÍCULO PORCIONADO</TableCell>
                                                                        <TableCell align="center">UNID. INVENTARIO</TableCell>
                                                                        <TableCell align="center">UNID. CONSUMO</TableCell>
                                                                        <TableCell align="center">ESTADO</TableCell>
                                                                        <TableCell align="center">ACCIONES</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTOS_PORCIONAMIENTO?.length > 0) && data.PRODUCTOS_PORCIONAMIENTO?.map((row, i) => (
                                                                        <TableRow key={row.ID + i}>                                        
                                                                            <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                                                            <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                            <TableCell align="center">{row.UNIDAD_INVENTARIO}</TableCell>
                                                                            <TableCell align="center">{row.UNIDAD_CONSUMO}</TableCell>    
                                                                            <TableCell align="center">
                                                                                <Switch name="FLG_ESTADO" checked={row.FLG_ESTADO ? row.FLG_ESTADO : false} onChange={e => handleInputTablePorcionamientoChange(e,i)}/> 
                                                                                { (row.FLG_ESTADO) ? ' Activado' : 'Desactivado'} 
                                                                            </TableCell> 
                                                                            <TableCell align="center"> 
                                                                                <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} 
                                                                                onClick={() => deleteProductoPorcionable(row)}/>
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
                                    </Paper>
                                </Grid>
                            }      
                            {   /**PRODUCTO INTERMEDIO */
                                (data.ID_TIPO_PROCESAMIENTO == 4) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Producto Intermedio</Controls.Title>
                                            <br/>    
                                            <Box>
                                                <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack spacing={2} direction="row" alignItems="center" justifyContent="flex-start">
                                                            <Grid item xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                                                                La receta del producto esta formada por:
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                                <Controls.SearchComponent list={productosMercaderias || []} name="valueProductoIntermedio" onChange={({target}) => setValueProductoIntermedio(target.value)} value={valueProductoIntermedio || 0} label="Seleccione Producto"/>
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={3} xl={3} xxl={3}>
                                                                <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addProductoIntermedio}/>
                                                            </Grid>
                                                            {/* <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                                <div style={{width: '276px', height: '60px'}}>
                                                                    <div style={{textAlign: 'center'}}> COSTO DE INSUMOS <br/> S/ {(isNaN(parseFloat(data.COSTO_TOTAL_INSUMOS).toFixed(3)) ? 0 : parseFloat(data.COSTO_TOTAL_INSUMOS).toFixed(3)) || 0}  </div>
                                                                </div>  
                                                            </Grid> */}
                                                        </Stack>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                            <br/>
                                            <Box>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <TableContainer component={Paper}>
                                                            <Table size="small">
                                                                <TableHead className={"header-table"}>
                                                                    <TableRow>
                                                                        <TableCell align="center">CÓDIGO</TableCell>
                                                                        <TableCell align="center">PRODUCTO</TableCell>
                                                                        <TableCell align="center">CANTIDAD</TableCell>
                                                                        <TableCell align="center">UNID. INVENTARIO.</TableCell>
                                                                        {/* <TableCell align="center">PRECIO. UNID.</TableCell> */}
                                                                        {/* <TableCell align="center">SUB TOTAL</TableCell> */}
                                                                        <TableCell align="center">ACCIONES</TableCell>
                                                                    </TableRow>
                                                                </TableHead>
                                                                <TableBody>
                                                                    {(data.PRODUCTOS_INTERMEDIOS?.length > 0) && data.PRODUCTOS_INTERMEDIOS?.map((row, i) => (
                                                                    <TableRow key={row.ID + i}>                                        
                                                                        <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                                                        <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                        <TableCell align="center">
                                                                            <Controls.InputComponent type="decimal" name="CANTIDAD" onChange={e => handleInputTableIntermediosChange(e,i)} value={row.CANTIDAD} />    
                                                                        </TableCell>    
                                                                        <TableCell align="center">{row.UNIDAD_INVENTARIO}</TableCell>
                                                                        {/* <TableCell align="center">
                                                                            <Controls.InputComponent type="decimal" name="PRECIO_UNIDAD" onChange={e => handleInputTableIntermediosChange(e,i)} value={row.PRECIO_UNIDAD} />    
                                                                        </TableCell>     */}
                                                                        {/* <TableCell align="center" key={row.SUB_TOTAL}> {parseFloat(row.SUB_TOTAL).toFixed(3)} </TableCell>     */}
                                                                        <TableCell align="center"> 
                                                                            <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteProductoIntermedio(row)} />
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
                                    </Paper>
                                </Grid>
                            }
                                 
                        </Grid>
                    </TabPanel>
                    <TabPanel value="2" >
                        <Grid container spacing={2} >
                            {   /**PRESENTACION */
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Marcas y Presentaciones</Controls.Title>
                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <Stack spacing={2} direction="row" alignItems="center" justifyContent="flex-end">
                                                    <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={() => setOpenModalMarcas(!openModalMarcas)} />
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
                                                                            <Controls.InputComponent className="input-table" name="DESCRIPCION_MARCA" value={row.DESCRIPCION_MARCA || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Controls.InputComponent className="input-table" name="DESCRIPCION_PRESENTACION" value={row.DESCRIPCION_PRESENTACION || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Controls.SearchComponent className="input-table" list={proveedor} name="ID_PROVEEDOR" value={row.ID_PROVEEDOR || 0} onChange={(e) => handleInputTableMarcasChange(e,i)}/>    
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Controls.SelectComponent list={moneda} name="ID_MONEDA" value={row.ID_MONEDA || 0} onChange={(e) => handleInputTableMarcasChange(e,i)}/>    
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Controls.InputComponent className="input-table" name="PRECIO" value={row.PRECIO || ''} type="decimal" onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>    
                                                                        <TableCell align="center">
                                                                            <Controls.InputComponent className="input-table" name="EQUIVALENTE" value={row.EQUIVALENTE || ''} type="decimal" onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>    
                                                                        <TableCell align="center">
                                                                            <Controls.InputComponent className="input-table" name="OBSERVACION" value={row.OBSERVACION || ''} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                        </TableCell>
                                                                        <TableCell align="center">
                                                                            <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
                                                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                                    <Switch name="ESTADO" size="small" checked={row.ESTADO ? row.ESTADO : false} onChange={e => handleInputTableMarcasChange(e,i)}/>
                                                                                </Grid>
                                                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                                    { (row.ESTADO) ? ' Activado' : 'Desactivado' }
                                                                                </Grid>
                                                                            </Stack>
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
                                    </Paper>
                                </Grid>
                            }      
                            {
                                (openModalMarcas) && <ModalMarcas handleOpen={openModalMarcas} handleClose={() => setOpenModalMarcas(!openModalMarcas)} params={data} addPresentacion={d => addPresentacion(d)} moneda={moneda} proveedor={proveedor} unidades={unidades}/>
                            }
                        </Grid>
                    </TabPanel>
                    <TabPanel value="3" >
                        <Grid container spacing={2} >
                            {/**DATOS GENERALES */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Tiendas y Áreas del Producto Almacén</Controls.Title>
                                            <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-start">
                                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                                            Seleccione Tiendas:
                                                        </Grid>
                                                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                            <Controls.SearchComponent
                                                                multiple
                                                                label="Seleccione Tiendas"
                                                                name="TIENDAS"
                                                                list={tiendas}
                                                                value={data.TIENDAS}
                                                                onChange={handleInputChange}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                            <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addProductoTiendas} />
                                                        </Grid>
                                                    </Stack>                 
                                                </Grid>              
                                            </Grid>
                                        </Box>
                                        <br/>
                                        <Box>
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                    <TableCell align="center">Tiendas del Producto</TableCell>
                                                                    <TableCell align="center">Opciones</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA} hover selected={data.ID_PRODUCTO_TIENDA == row.ID_PRODUCTO_TIENDA ? true : false} onClick={() => loadProductoTiendaAreas(row.ID_PRODUCTO_TIENDA, row.ID_TIENDA)}>                                        
                                                                    <TableCell align="center">{row.TIENDA}</TableCell>
                                                                    <TableCell align="center"> 
                                                                        <Stack spacing={1} direction="row" alignItems="center" justifyContent="center">
                                                                            <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteProductoTiendas(row.ID_PRODUCTO_TIENDA)}/>
                                                                            <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT} onClick={() => loadProductoTiendaAreas(row.ID_PRODUCTO_TIENDA, row.ID_TIENDA)}/>
                                                                        </Stack>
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
                                                                        <Controls.SearchComponent
                                                                            multiple
                                                                            label="Áreas"
                                                                            name="AREAS"
                                                                            list={areasByTienda}
                                                                            value={ data.AREAS }
                                                                            onChange={handleInputChange}
                                                                        />
                                                                    </Grid>
                                                                    <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                        <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addProductoTiendaAreasAlmacen} />
                                                                    </Grid>
                                                                </Stack>                 
                                                            </Grid>  
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <TableContainer component={Paper}>
                                                                    <Table size="small">
                                                                        <TableHead className={"header-table"}>
                                                                            <TableRow>
                                                                                <TableCell align="center">Áreas de Tienda</TableCell>
                                                                                <TableCell align="center">Opciones</TableCell>
                                                                            </TableRow>
                                                                        </TableHead>
                                                                        <TableBody>
                                                                            { (data.PRODUCTO_TIENDA_AREAS_ALMACEN?.length > 0) && data.PRODUCTO_TIENDA_AREAS_ALMACEN?.map((row, i) => (
                                                                            <TableRow key={row.ID_PRODUCTO_TIENDA_AREA_ALMACEN}>                                        
                                                                                <TableCell align="center" key={row.AREA}>{row.AREA}</TableCell>
                                                                                <TableCell align="center">
                                                                                    <Switch name="ESTADO" checked={row.ESTADO ? row.ESTADO : false} onChange={(ev) => desactivarProductoTiendaArea(row.ID_PRODUCTO_TIENDA_AREA_ALMACEN, !row.ESTADO) }/> 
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
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                    <TabPanel value="4" >
                        <Grid container spacing={2} >
                            {/**DATOS GENERALES */} 
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box >
                                        <Controls.Title>Configuración de Áreas de Descarga</Controls.Title>
                                    </Box>
                                    <Box>
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                <TableContainer component={Paper}>
                                                    <Table size="small">
                                                        <TableHead className={"header-table"}>
                                                            <TableRow>
                                                                <TableCell>TIENDAS DEL PRODUCTO</TableCell>
                                                                <TableCell align="right"></TableCell>
                                                            </TableRow>
                                                        </TableHead>
                                                        <TableBody>
                                                            {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                            <TableRow key={row.ID_PRODUCTO_TIENDA} hover selected={row.ID_PRODUCTO_TIENDA == data.ID_PRODUCTO_TIENDA ? true : false} onClick={() => loadProductoDescarga(row.ID_PRODUCTO_TIENDA, data.ID_TIPO_PROCESAMIENTO)}>                                        
                                                                <TableCell>{row.TIENDA}</TableCell>
                                                                <TableCell align="right"> 
                                                                    <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT} onClick={() => loadProductoDescarga(row.ID_PRODUCTO_TIENDA, data.ID_TIPO_PROCESAMIENTO)}/>
                                                                </TableCell>
                                                            </TableRow>
                                                            ))}
                                                        </TableBody>
                                                    </Table>
                                                </TableContainer>
                                            </Grid>
                                        {
                                            (data.PRODUCTO_TIENDAS?.length > 0 && data.ID_PRODUCTO_TIENDA != 0 ) &&
                                            <Grid item xs={12} sm={12} md={6} lg={8} xl={8} xxl={8}>
                                                    <Grid container spacing={2}>
                                                        {/* <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <Stack direction="row" spacing={1} alignItems="center">
                                                                <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                                                    APLICAR LA CONFIGURACIÓN A TODAS LAS TIENDAS
                                                                </Grid>
                                                                <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                    <Controls.ButtonComponent title="APLICAR" icon={ICON.CHECK} onClick={() => {}} />
                                                                </Grid>
                                                            </Stack>                 
                                                        </Grid>   */}
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <TableContainer component={Paper}>
                                                                <Table size="small">
                                                                    <TableHead className={"header-table"}>
                                                                        <TableRow>
                                                                            <TableCell align="center">CÓDIGO</TableCell>
                                                                            <TableCell align="center">PRODUCTO</TableCell>
                                                                            <TableCell align="center">ÁREA DE DESCARGA</TableCell>
                                                                        </TableRow>
                                                                    </TableHead>
                                                                    <TableBody>
                                                                        {   /**AREAS DE DESCARGA - PRODUCTOS PORCIONAMIENTO*/
                                                                            (data.ID_TIPO_PROCESAMIENTO == 3 && data.PRODUCTOS_PORCIONAMIENTO_DESCARGA?.length > 0) &&
                                                                            data.PRODUCTOS_PORCIONAMIENTO_DESCARGA?.map((row, i) => (
                                                                                <TableRow key={row.ID_PRODUCTO_PORCIONAMIENTO_DESCARGA}>                                
                                                                                    <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>                                     
                                                                                    <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                                    <TableCell align="center">
                                                                                        <Controls.SelectComponent list={JSON.parse(row.PRODUCTO_AREAS_ALMACEN) || []} name="ID_PRODUCTO_TIENDA_AREA_ALMACEN" onChange={(e) => {
                                                                                           handleInputTablePorcionamientoDescargaChange(e, i)     
                                                                                           LoadUtil.loadByQueryId({
                                                                                                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                                                                                                queryId: 220,
                                                                                                params: {ID_PRODUCTO_PORCIONAMIENTO_DESCARGA: row.ID_PRODUCTO_PORCIONAMIENTO_DESCARGA, ID_PRODUCTO_TIENDA_AREA_ALMACEN: row.ID_PRODUCTO_TIENDA_AREA_ALMACEN, ID_TIPO_PROCESAMIENTO: data.ID_TIPO_PROCESAMIENTO},
                                                                                                fnOk: (resp) => {
                                                                                                    loadProductoDescarga(data.ID_PRODUCTO_TIENDA, data.ID_TIPO_PROCESAMIENTO);     
                                                                                                }
                                                                                            });

                                                                                        }} value={row.ID_PRODUCTO_TIENDA_AREA_ALMACEN}/>
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                            ))
                                                                        }
                                                                        {   /**AREAS DE DESCARGA - PRODUCTOS INTERMEDIOS*/
                                                                            (data.ID_TIPO_PROCESAMIENTO == 4 && data.PRODUCTOS_INTERMEDIOS_DESCARGA?.length > 0) &&
                                                                            data.PRODUCTOS_INTERMEDIOS_DESCARGA?.map((row, i) => (
                                                                                <TableRow key={row.ID_PRODUCTO_INTERMEDIO_DESCARGA}>                                        
                                                                                    <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>                                     
                                                                                    <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                                    <TableCell align="center">
                                                                                        <Controls.SelectComponent list={JSON.parse(row.PRODUCTO_AREAS_ALMACEN) || []} name="ID_PRODUCTO_TIENDA_AREA_ALMACEN" onChange={(e) => {
                                                                                            handleInputTableIntermediosDescargaChange(e, i)
                                                                                            LoadUtil.loadByQueryId({
                                                                                                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                                                                                                queryId: 220,
                                                                                                params: {ID_PRODUCTO_INTERMEDIO_DESCARGA: row.ID_PRODUCTO_INTERMEDIO_DESCARGA, ID_PRODUCTO_TIENDA_AREA_ALMACEN: row.ID_PRODUCTO_TIENDA_AREA_ALMACEN, ID_TIPO_PROCESAMIENTO: data.ID_TIPO_PROCESAMIENTO},
                                                                                                fnOk: (resp) => {
                                                                                                    loadProductoDescarga(data.ID_PRODUCTO_TIENDA, data.ID_TIPO_PROCESAMIENTO);     
                                                                                                }
                                                                                            });

                                                                                        }} value={row.ID_PRODUCTO_TIENDA_AREA_ALMACEN}/>
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                            ))
                                                                        }
                                                                    </TableBody>
                                                                </Table>
                                                            </TableContainer>               
                                                        </Grid>              
                                                    </Grid>
                                            </Grid>
                                        }
                                        </Grid>
                                    </Box>
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                </TabContext>
                <Grid container spacing={2} sx={{ pl: 3, pr: 3 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <Box>
                                <Controls.AuditoriaComponent value={data}/>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backUrl} />
                                    <Controls.ButtonComponent title="GUARDAR" className="button-principal" icon={ICON.SAVE} onClick={save} />
                                </Stack>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </>
    )
})

const ModalMarcas = memo(({handleOpen, handleClose, params, addPresentacion, moneda, proveedor, unidades}) => {
        
        const initialValues = {
            ID_PRODUCTO_PRESENTACION: 0,
            CODIGO_MARCA: '', 
            DESCRIPCION_MARCA: '', 
            DESCRIPCION_PRESENTACION: '', 
            EQUIVALENTE: 0, 
            OBSERVACION: '', 
            ID_PROVEEDOR: 0, 
            ID_MONEDA: 115,
            PRECIO: 0, 
            ESTADO: true,
        };
    
        const validate = (fieldValues = data) => {
            let temp = { ...errors }
            if ('DESCRIPCION_PRESENTACION' in fieldValues){
                temp.DESCRIPCION_PRESENTACION = (fieldValues.DESCRIPCION_PRESENTACION == '') ? 'Presentación es Requerido!' : '';
            }
            if ('EQUIVALENTE' in fieldValues){
                temp.EQUIVALENTE = (fieldValues.EQUIVALENTE == '') ? 'Equivalencia es Requerido!' : '';
            }
            if ('EQUIVALENTE' in fieldValues){
                temp.EQUIVALENTE = (fieldValues.EQUIVALENTE == 0) ? 'Equivalencia debe ser mayor a 0!' : '';
            }
            setErrors({ ...temp })
    
            if (fieldValues == data){
                return Object.values(temp).every(x => x == "")
            }
        }
        const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
           
        const handleInputChange = (e) => {    
            handleInputFormChange(e);
        }

        const addMarca = () => {
            if(validate()){
                if(addPresentacion){
                    addPresentacion(data);
                }
            }
        }

        const generaCodigoMarcas = () => {
            const cant = params?.PRODUCTO_PRESENTACIONES?.length + 1;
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

            setData({...data, CODIGO_MARCA: correlativo});
        }
        
        useEffect(() => {
            generaCodigoMarcas();
        }, [])
    
        return (
            <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Marca Y Presentación" maxWidth="sm">
                <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        REFERENCIAS DE ARTÍCULO
                    </Grid>
                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <Controls.InputComponent label="Código Artículo" name="CODIGO_PRODUCTO" value={params.CODIGO_PRODUCTO || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                        <Controls.InputComponent label="Descripción Artículo" name="NOMBRE_PRODUCTO" value={params.NOMBRE_PRODUCTO || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <Controls.SelectComponent label="Unidad de Inventario" list={unidades} name="ID_UNIDAD_INVENTARIO" value={params.ID_UNIDAD_INVENTARIO || ''} disabled={true}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        AÑADIR MARCA Y PRESENTACIÓN
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                        <Controls.InputComponent label="Código Marca" name="CODIGO_MARCA" onChange={handleInputChange} value={data.CODIGO_MARCA || ''} disabled/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                        <Controls.InputComponent label="Descripción de Marca" name="DESCRIPCION_MARCA" onChange={handleInputChange} value={data.DESCRIPCION_MARCA || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Controls.InputComponent label="Descripción de Presentación" name="DESCRIPCION_PRESENTACION" onChange={handleInputChange} error={errors.DESCRIPCION_PRESENTACION} value={data.DESCRIPCION_PRESENTACION || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Controls.InputComponent label="Equivalente" name="EQUIVALENTE" onChange={handleInputChange} value={data.EQUIVALENTE || ''} error={errors.EQUIVALENTE} type="decimal"/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                Estado:
                            </Grid>
                            <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                            </Grid>
                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                { (data.ESTADO) ? ' Activado' : '    Desactivado'}
                            </Grid>
                        </Stack>                 
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                        <Controls.SearchComponent list={proveedor} label="Buscar Proveedor" name="ID_PROVEEDOR" onChange={handleInputChange} value={data.ID_PROVEEDOR || 0}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                Precio:
                            </Grid>
                            <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                <Controls.InputComponent label="" name="PRECIO" onChange={handleInputChange} value={data.PRECIO || ''} type="decimal"/>
                            </Grid>
                        </Stack>
                    </Grid> 
                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                        <Controls.SearchComponent list={moneda} label="Moneda" name="ID_MONEDA"  onChange={handleInputChange} value={data.ID_MONEDA || 0} />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Controls.InputComponent label="Observación" name="OBSERVACION" onChange={handleInputChange} value={data.OBSERVACION || ''}/>
                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2} sx={{ pl: 2 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <React.Fragment>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={handleClose} />
                                <Controls.ButtonComponent title="GUARDAR" className="button-principal" icon={ICON.SAVE} onClick={addMarca} />
                            </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </Controls.ModalComponent>
        )
})