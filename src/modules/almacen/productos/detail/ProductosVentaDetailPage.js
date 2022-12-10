import React, { memo, useState, useEffect, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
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

export const ProductosVentaDetailPage = memo(() => {
    const [value, setValue] = React.useState('1');
    const { push } = useHistory();
    const [ categorias, setCategorias] = useState([]);
    const [ subCategorias, setSubCategorias] = useState([]);
    const [ productosMercaderias, setProductosMercaderias ] = useState([]);
    const [ dataArticulo, setDataArticulo] = useState(0);
    const [ canalVenta, setCanalVenta] = useState([]);
    const [ impresoras, setImpresoras] = useState([]);
    const [ productoTiendaAreasAlmacen, setProductoTiendaAreasAlmacen ] = useState([]);
    const [ openModalCombo, setOpenModalCombo ] = useState(false);
    const { setLoader } = useContext(Context);
    
    const initialValues = {
        ID_PRODUCTO: 0,
        CODIGO_PRODUCTO: '', 
        ID_CATEGORIA: 0, 
        ID_SUB_SUB_CATEGORIA: 0, 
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
        ID_AREA_DESCARGA: 0,
        NOMBRE_GRUPO: '',
        MAXIMO_UNIDADES_COMBO: 0,
        ID_PRODUCTO_TIENDA_AREA_ALMACEN: 0,
        PRODUCTOS_VENTA_DESCARGA_RECETA: [],
        PRODUCTO_COMBO_GRUPOS: [],
        MINIMO_PRODUCTOS: '',
        MAXIMO_PRODUCTOS: '',
        ID_PRODUCTO_COMBO_GRUPO: 0,
        ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION: 0
    };

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_PRODUCTO' in fieldValues){
            temp.ID_PRODUCTO = (fieldValues.ID_PRODUCTO == 0) ? 'Producto es Requerido!' : '';
        }
        if(id_tipo_producto_venta == 3){
            data?.PRODUCTO_DESCARGO_RECETAS?.map((x,i) => {
                temp[`CANTIDAD_${i}`] = (x.CANTIDAD <= 0) ? 'Cantidad debe ser Mayor a 0' : '';
                if(x.CANTIDAD <= 0){
                    MessageUtil('warning','','La Cantidad de la Fila '+[i+1]+' debe ser Mayor a 0!');
                }
            })
        }
        if(id_tipo_producto_venta == 4){
            data?.PRODUCTO_COMBO_GRUPO_CONFIGURACION?.map((x,i) => {
                temp[`CANTIDAD_PERMITIDA_${i}`] = (x.CANTIDAD_PERMITIDA <= 0) ? 'Cantidad debe ser Mayor a 0' : '';
                if(x.CANTIDAD_PERMITIDA <= 0){
                    MessageUtil('warning','','La Cantidad de la Fila '+[i+1]+' debe ser Mayor a 0!');
                }
            })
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

        if(name == 'MINIMO_PRODUCTOS'){
            if(value > data.MAXIMO_PRODUCTOS){
                MessageUtil('warning', '', 'La Cantidad Mínima no debe ser mayor a la máxima');
                setData({...data, MINIMO_PRODUCTOS: 0})
            }
        }
    }

    const handleInputTableRecetaChange = (e, index) => {
        const { name, value, type, checked } = e.target;
        const list = [...data.PRODUCTO_DESCARGO_RECETAS];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        list[index]["SUB_TOTAL"] = list[index]["CANTIDAD"] * list[index]["PRECIO_UNIDAD"];
        setData({...data, PRODUCTO_DESCARGO_RECETAS: list});

    };

    const handleInputTableTiendaCostoCanalChange = (e, index) => {
        const { name, value, type, checked } = e.target;
        const list = [...data.PRODUCTO_TIENDA_COSTO_CANAL];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        let costo_total = parseFloat(list[index]["COSTO_INSUMO"] || 0) + parseFloat(list[index]["COSTO_2"] || 0) + parseFloat(list[index]["COSTO_3"] || 0);
        list[index]["COSTO_TOTAL"] = parseFloat(costo_total);
        let igv = parseFloat(costo_total * 0.18);
        let precio_neto = list[index]["PRECIO_NETO"];

        if(name == 'COSTO_2' || name == 'COSTO_3'){
            list[index]["PRECIO_NETO"] = costo_total;
        }

        if(list[index]["APLICA_IGV"] && list[index]["APLICA_RC"]){
            list[index]["PRECIO_NETO"] = parseFloat(costo_total) + parseFloat(igv) + parseFloat(precio_neto * 0.05);
        }
        else if(list[index]["APLICA_IGV"] && !list[index]["APLICA_RC"]){
            list[index]["PRECIO_NETO"] = parseFloat(costo_total) + parseFloat(igv);
        }
        else if(list[index]["APLICA_RC"] && !list[index]["APLICA_IGV"]){
            list[index]["PRECIO_NETO"] = parseFloat(list[index]["COSTO_TOTAL"]) + parseFloat(list[index]["COSTO_TOTAL"] * 0.05);
        }
        else{
            list[index]["PRECIO_NETO"] = parseFloat(costo_total);
        }

        list[index]["IGV"] = (list[index]["APLICA_IGV"]) ? (parseFloat(igv)) : 0.000;
        list[index]["RC"] = (list[index]["APLICA_RC"]) ? (parseFloat(list[index]["COSTO_TOTAL"] * 0.05)) : 0.0000;

        
        list[index]["RENTABILIDAD"] = isNaN(parseFloat(list[index]["PRECIO_VENTA"]) - parseFloat(list[index]["PRECIO_NETO"])) ? 0.000 : parseFloat(list[index]["PRECIO_VENTA"]) - parseFloat(list[index]["PRECIO_NETO"]);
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
    const id = UrlUtil.getPreviousLastPath(window.location.pathname);
    const id_tipo_producto_venta = UrlUtil.getLastPath(window.location.pathname);

    const save = () => {
        if(validate()){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 116,
                params: {...data, ID_PRODUCTO: id, ID_TIPO_PRODUCTO_VENTA: id_tipo_producto_venta},
                fnOk: (resp) => {
                    let message = resp?.message;      
                    MessageUtil('success', 'En hora buena!', message)    
                    loadProducto();
                }
            });
        }
        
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

    const cargarProductosMercaderias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 211,
            fnOk: (resp) => {
                setProductosMercaderias(resp.dataList);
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
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 115,
            params:{ ID_PRODUCTO: (id == 'new' ? 0 : id) },
            fnOk: (resp) => {
                if(resp?.dataObject){
                    setData({
                        ...resp.dataObject, 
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
                        NOMBRE_GRUPO:'',
                        CANALES: [],
                        ID_PRODUCTO_TIENDA_AREA_ALMACEN: 0,
                        PRODUCTOS_VENTA_DESCARGA_RECETA: [],
                        PRODUCTO_COMBO_GRUPOS: JSON.parse(resp.dataObject?.PRODUCTO_COMBO_GRUPOS) ||[],
                        MINIMO_PRODUCTOS: '',
                        MAXIMO_PRODUCTOS: '',
                        ID_PRODUCTO_COMBO_GRUPO: 0,
                        ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION: 0
                     })
                }
                else{
                    setData({...data})
                }
                setLoader(false);
                if(id_tipo_producto_venta == 3){
                    cargarProductosMercaderias();
                }
            }
        });
    }

    const backUrl = () => push(`/almacen/productos/productos/${id}`); 

    const addArticulo = () => {
        if(dataArticulo != 0){
            let IS_Repetido = data?.PRODUCTO_DESCARGO_RECETAS?.filter(x => x.ID_PRODUCTO == dataArticulo) || [];
            if(IS_Repetido.length == 0){
                const objProd = productosMercaderias.find(x => x.value == dataArticulo);
                setData({...data, PRODUCTO_DESCARGO_RECETAS: [...data?.PRODUCTO_DESCARGO_RECETAS || [], 
                        {
                            ID_PRODUCTO_DESCARGO_RECETA: 0,
                            ID_PRODUCTO: objProd.value, 
                            CODIGO_PRODUCTO: objProd.CODIGO_PRODUCTO, 
                            NOMBRE_PRODUCTO: objProd.label, 
                            UNIDAD_INVENTARIO: objProd.UNIDAD_INVENTARIO, 
                            ID: (data?.PRODUCTO_DESCARGO_RECETAS?.length + 1), 
                            FLG_NUEVO: true,
                            CANTIDAD: 0,
                            PRECIO_UNIDAD: 0,
                            SUB_TOTAL: 0,
                            INDISPENSABLE: true
                        } 
                    ]
                })
            } 
            else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }            
            
        } 
        else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
        
        setDataArticulo(0)
    }

    /*PRODUCTO CANAL VENTA*/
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
        let array_canales = data?.CANALES.split(',').map(x => { 
            return {ID_PRODUCTO_CANAL_VENTA: 0, ID_CANAL_VENTA: x} 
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
    /*PRODUCTO CANAL VENTA RECETA*/    
    const loadProductoCanalVentaReceta = (ID_PRODUCTO_CANAL_VENTA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 123,
            params: {ID_PRODUCTO_CANAL_VENTA},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_CANAL_VENTA_RECETAS: resp?.dataList, ID_PRODUCTO_CANAL_VENTA});
            }
        });
    }

    const aplicarProductoCanalVentaReceta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 277,
            params: {ID_PRODUCTO_CANAL_VENTA: data.ID_PRODUCTO_CANAL_VENTA},
            fnOk: (resp) => {
                MessageUtil('success', '',resp?.message);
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
    /*PRODUCTO TIENDA COSTO CANAL*/       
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

    const loadProductoTiendaCostoCanal = (ID_PRODUCTO_TIENDA, TIENDA) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 128,
            params: {ID_PRODUCTO_TIENDA, ID_PRODUCTO: id, ID_TIPO_PRODUCTO_VENTA: id_tipo_producto_venta},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_TIENDA_COSTO_CANAL: resp?.dataList, ID_PRODUCTO_TIENDA, TIENDA});
                setLoader(false);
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

        let array_impresoras = data?.IMPRESORAS.split(',').map(x => { 
            return {ID_PRODUCTO_TIENDA_IMPRESORA: 0, ID_PRODUCTO_TIENDA: id_producto_tienda, ID_TIENDA_IMPRESORA: x} 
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

    const saveProductoTiendaImpresoras = (PRODUCTO_TIENDA_IMPRESORAS) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 131,
            params: {PRODUCTO_TIENDA_IMPRESORAS},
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
            params: {PRODUCTO_TIENDA_COSTO_CANAL: data.PRODUCTO_TIENDA_COSTO_CANAL, ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA, ID_TIPO_PRODUCTO_VENTA: id_tipo_producto_venta},
            fnOk: (resp) => {
                loadProductoTiendaCostoCanal(data.ID_PRODUCTO_TIENDA)      
                
                loadProductoTiendas();
            }
        });
    }


    /*PRODUCTO => DESCARGAS*/
    const loadProductoAreaAlmacenDescarga = (ID_TIENDA, ID_PRODUCTO_TIENDA) => {
        //cargarAreasAlmacenByProdTienda(ID_TIENDA, ID_PRODUCTO_TIENDA);
        setLoader(true);
        if(id_tipo_producto_venta == 2){
            cargarAreasAlmacenByProdTienda(ID_TIENDA, ID_PRODUCTO_TIENDA);
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                queryId: 226,
                params: {ID_PRODUCTO_TIENDA},
                fnOk: (resp) => {
                    if(productoTiendaAreasAlmacen.length == 1){
                        setData({...data, ID_PRODUCTO_TIENDA_AREA_ALMACEN: productoTiendaAreasAlmacen[0].value, ID_PRODUCTO_TIENDA});
                        saveProductoAreaDescargaDirecta(productoTiendaAreasAlmacen[0].value, id, data.ID_PRODUCTO_TIENDA);
                    }
                    else{
                        setData({...data, ID_PRODUCTO_TIENDA_AREA_ALMACEN: resp?.dataObject?.ID_PRODUCTO_TIENDA_AREA_ALMACEN, ID_PRODUCTO_TIENDA});
                    }
                    setLoader(false);
                }
            });
        }
        if(id_tipo_producto_venta == 3){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
                queryId: 228,
                params: {ID_PRODUCTO_TIENDA},
                fnOk: (resp) => {
                    setData({...data, PRODUCTOS_VENTA_DESCARGA_RECETA: resp?.dataList, ID_PRODUCTO_TIENDA});
                    setLoader(false);
                }
            });
        }
        
    }

    const cargarAreasAlmacenByProdTienda = (ID_TIENDA, ID_PRODUCTO_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 225,
            params: {ID_TIENDA, ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                setProductoTiendaAreasAlmacen(resp.dataList || []);
            }
        });
    }

    const saveProductoAreaDescargaDirecta = (ID_PRODUCTO_TIENDA_AREA_ALMACEN, ID_PRODUCTO, ID_PRODUCTO_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 227,
            params: { ID_PRODUCTO_TIENDA_AREA_ALMACEN, ID_PRODUCTO, ID_PRODUCTO_TIENDA},
            fnOk: (resp) => {
                //   
            }
        });
    }

    const handleInputTableDescargaRecetaChange = (e, index) => {
        const { name, value, checked, type } = e?.target;
        const list = [...data.PRODUCTOS_VENTA_DESCARGA_RECETA];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTOS_VENTA_DESCARGA_RECETA: list});
    };

    /*PRODUCTOS => COMBO */
    const addComboGrupo = () => {
        const NOMBRE_GRUPO = data.NOMBRE_GRUPO;
        if(NOMBRE_GRUPO == ''){
            return MessageUtil('warning','Alerta','Ingrese Nombre de Grupo a agregar!')
        }
        if(data.PRODUCTO_COMBO_GRUPOS.length > 0){
            const array_grupos = data.PRODUCTO_COMBO_GRUPOS.filter(x => x.NOMBRE_GRUPO == NOMBRE_GRUPO);
            if(array_grupos.length > 0){
                return MessageUtil('warning','Alerta','Ya Existe el Nombre de Grupo a agregar!')
            }
            else{
                LoadUtil.loadByQueryId({
                    url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                    queryId: 230,
                    params: {NOMBRE_GRUPO, ID_PRODUCTO: id},
                    fnOk: (resp) => {
                        MessageUtil('success','',resp?.message)
                        loadComboGrupos();
                    }
                });
            }
        }
        else{
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 230,
                params: {NOMBRE_GRUPO, ID_PRODUCTO: id},
                fnOk: (resp) => {
                    MessageUtil('success','',resp?.message)
                    loadComboGrupos();
                }
            });
        }
        
    }

    const loadComboGrupos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 231,
            params: {ID_PRODUCTO: id},
            fnOk: (resp) => {
                setData({...data, PRODUCTO_COMBO_GRUPOS: resp?.dataList, NOMBRE_GRUPO: ''});
            }
        });
    }

    const deleteComboGrupo = (ID_PRODUCTO_COMBO_GRUPO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 237,
            params: {ID_PRODUCTO_COMBO_GRUPO},
            fnOk: (resp) => {
                loadComboGrupos();
            }
        });
    }

    const loadProductoComboDetalle = (ID_PRODUCTO_COMBO_GRUPO) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 233,
            params: {ID_PRODUCTO_COMBO_GRUPO},
            fnOk: (resp) => {
                const { PRODUCTO_COMBO_GRUPO_CONFIGURACION, MINIMO_PRODUCTOS, ID_PRODUCTO_COMBO_GRUPO } = resp?.dataObject;
                const array_config = PRODUCTO_COMBO_GRUPO_CONFIGURACION ? JSON.parse(PRODUCTO_COMBO_GRUPO_CONFIGURACION) : [];
                setData({...data,  MINIMO_PRODUCTOS: MINIMO_PRODUCTOS > array_config.length ? 0 : MINIMO_PRODUCTOS, MAXIMO_PRODUCTOS: array_config.length, ID_PRODUCTO_COMBO_GRUPO, PRODUCTO_COMBO_GRUPO_CONFIGURACION: array_config });
                setLoader(false);
            }
        });
    }

    const newConfiguracionGrupo = () => {
        setOpenModalCombo(true);
    }

    const updateConfiguracionGrupo = (ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION) => {
        setData({...data, ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION})
        setOpenModalCombo(true);
    }

    const deleteComboGrupoConfiguracion = (ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 240,
            params: {ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION},
            fnOk: (resp) => {
                loadProductoComboDetalle(data.ID_PRODUCTO_COMBO_GRUPO);
            }
        });
    }

    const aplicarConfiguracionGrupo = () => {
        if(validate()){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 241,
                params: {
                    ID_PRODUCTO_COMBO_GRUPO: data.ID_PRODUCTO_COMBO_GRUPO, 
                    PRODUCTO_COMBO_GRUPOS: data.PRODUCTO_COMBO_GRUPOS, 
                    PRODUCTO_COMBO_GRUPO_CONFIGURACION: data.PRODUCTO_COMBO_GRUPO_CONFIGURACION,
                    MINIMO_PRODUCTOS: data.MINIMO_PRODUCTOS,
                    MAXIMO_PRODUCTOS: data.MAXIMO_PRODUCTOS
                },
                fnOk: (resp) => {
                    MessageUtil('success','',resp?.message)
                }
            });
        }
    }

    const handleInputTableGruposChange = (e, index) => {
        const { name, value, type, checked } = e.target;
        const list = [...data.PRODUCTO_COMBO_GRUPOS];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTO_COMBO_GRUPOS: list});
    };

    const handleInputTableCombosChange = (e, index) => {
        const { name, value, type, checked } = e.target;
        const list = [...data.PRODUCTO_COMBO_GRUPO_CONFIGURACION];
        list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;
        setData({...data, PRODUCTO_COMBO_GRUPO_CONFIGURACION: list});
    };

    useEffect(() => {
        cargarCategorias();
        cargarSubCategorias();
        loadProducto();
        cargarCanalVenta();
    }, []);

    const tabHandleChange = (event, newValue) => {
      setValue(newValue);
      setData({...data, ID_PRODUCTO_TIENDA: 0})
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
                        {(id_tipo_producto_venta != 4) && <Tab label="PUNTOS DE IMPRESIÓN" value="4"/>}
                        {(id_tipo_producto_venta == 2 || id_tipo_producto_venta == 3) && <Tab label="ÁREAS DE DESCARGA" value="5"/>}
                    </TabList>
                    </Box>
                    {/**AGRUPACION */} 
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
                    
                    <TabPanel value="1">
                        <Grid container spacing={2}>
                            {
                                /**DESCARGA DIRECTA 
                                (id_tipo_producto_venta == 2) && 
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                                    <React.Fragment>
                                        <Box>
                                            <Controls.Title>Descarga Directa</Controls.Title>
                                            <br/>    
                                                <Box >
                                                    <Grid container spacing={2} sx={{pl: 2, pr: 2, pb: 2}}>
                                                        <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                            <Controls.SelectComponent name="ID_AREA_DESCARGA" label="Área de Descarga" list={areas} onChange={handleInputChange} value={data.ID_AREA_DESCARGA}/>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                        </Box>
                                    </React.Fragment>
                                    </Paper>               
                                </Grid> */
                            }
                            {
                                /**DESCARGA POR RECETA */
                                (id_tipo_producto_venta == 3) &&
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Descargo por Receta</Controls.Title>
                                            <br/>    
                                            <Box>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <Stack spacing={2} direction="row" justifyContent="flex-start" alignItems="center">
                                                            <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                                La Receta del Producto está formada por:
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                                <Controls.SearchComponent label="Seleccione" list={productosMercaderias} onChange={({target}) => setDataArticulo(target.value)} value={dataArticulo}/>
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                                <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addArticulo}/>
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
                                                                    <TableCell align="center">NOMBRE ARTÍCULO</TableCell>
                                                                    <TableCell align="center">UNID. INV.</TableCell>
                                                                    <TableCell align="center">CANTIDAD</TableCell>
                                                                    {/* <TableCell align="center">PRECIO UNID.</TableCell>
                                                                    <TableCell align="center">SUB TOTAL</TableCell> */}
                                                                    <TableCell align="center">INDISPENSABLE</TableCell>
                                                                    <TableCell align="center">ACCIONES</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_DESCARGO_RECETAS?.length > 0) && data.PRODUCTO_DESCARGO_RECETAS?.map((row, i) => (
                                                                <TableRow key={row.ID + i}>                                        
                                                                    <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                                                    <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                    <TableCell align="center">{row.UNIDAD_INVENTARIO}</TableCell>
                                                                    <TableCell align="center">
                                                                        <Controls.InputComponent type="decimal" min={0} name="CANTIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.CANTIDAD || 0} error={errors[`CANTIDAD_${i}`]}/>    
                                                                    </TableCell>    
                                                                    {/* <TableCell align="center">
                                                                        <Controls.InputComponent type="decimal" name="PRECIO_UNIDAD" onChange={e => handleInputTableRecetaChange(e,i)} value={row.PRECIO_UNIDAD || 0} />    
                                                                    </TableCell>    
                                                                    <TableCell align="center"> {parseFloat(row.SUB_TOTAL).toFixed(3)} </TableCell>       */}
                                                                    <TableCell align="center">
                                                                        <Switch size="small" name="INDISPENSABLE" checked={row.INDISPENSABLE ? row.INDISPENSABLE : false} onChange={e => handleInputTableRecetaChange(e,i)}/> 
                                                                        { (row.INDISPENSABLE) ? ' Activado' : 'Desactivado'} 
                                                                    </TableCell> 
                                                                    <TableCell align="center"> 
                                                                        <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => {
                                                                            if(row.FLG_NUEVO){
                                                                                data.PRODUCTO_DESCARGO_RECETAS.map((x,idx) => {
                                                                                    if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID && x.FLG_NUEVO == true) {
                                                                                        data.PRODUCTO_DESCARGO_RECETAS.splice(idx, 1); 
                                                                                    }
                                                                                    x.ID = idx + 1;
                                                                                })                                                               
                                                                            }
                                                                            setData({...data,PRODUCTO_DESCARGO_RECETAS: [...data.PRODUCTO_DESCARGO_RECETAS]})
                                                                        }}/>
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
                                /**PROPIEDADES */                   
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
                                                                Requiere Balanza:
                                                            </Grid>
                                                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                                <Switch name="INGRESO_PESO_BALANZA" checked={data.INGRESO_PESO_BALANZA ? data.INGRESO_PESO_BALANZA : false} onChange={handleInputChange}/>
                                                            </Grid>
                                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                { (data.INGRESO_PESO_BALANZA) ? ' Activado' : '    Desactivado'}
                                                            </Grid>
                                                        </Stack>                 
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                Descuentos:
                                                            </Grid>
                                                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                                <Switch name="DESCUENTOS" checked={data.DESCUENTOS ? data.DESCUENTOS : false} onChange={handleInputChange}/>
                                                            </Grid>
                                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                { (data.DESCUENTOS) ? ' Activado' : '    Desactivado'}
                                                            </Grid>
                                                        </Stack>                 
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                                Área de Impresión:
                                                            </Grid>
                                                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                                <Switch name="AREA_IMPRESION" checked={data.AREA_IMPRESION ? data.AREA_IMPRESION : false} onChange={handleInputChange}/>
                                                            </Grid>
                                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                { (data.AREA_IMPRESION) ? ' Activado' : '    Desactivado'}
                                                            </Grid>
                                                        </Stack>                 
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                        </React.Fragment>
                                    </Paper>
                                </Grid>
                            } 
                            {
                                /**COMBO */
                                (id_tipo_producto_venta == 4) &&
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                        <Box>
                                            <Controls.Title>Armando el Combo</Controls.Title>
                                            <br/>    
                                            <Box >
                                                <Grid container spacing={2}>
                                                    <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                        <Grid container spacing={2}>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                ¿De que estará Conformado el Combo?
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <Stack spacing={2} direction="row" alignItems="center" justifyContent="flex-start">
                                                                    <Grid item xs={12} sm={12} md={7} lg={7} xl={7} xxl={7}>
                                                                        <Controls.InputComponent name="NOMBRE_GRUPO" label="Nombre de Grupo" onChange={handleInputChange} value={data.NOMBRE_GRUPO}/>
                                                                    </Grid>
                                                                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                                        <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addComboGrupo}/>
                                                                    </Grid>
                                                                    <Grid item xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                                                        <Controls.ButtonIconComponent title="Crea los grupos del Combo para añadir productos en cada uno" icon={ICON.INFO}/>
                                                                    </Grid>
                                                                </Stack>
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <TableContainer component={Paper}>
                                                                    <Table size="small">
                                                                        <TableHead className={"header-table"}>
                                                                            <TableRow>
                                                                                <TableCell>N°</TableCell>
                                                                                <TableCell>GRUPO</TableCell>
                                                                                <TableCell align="right">ACCIONES</TableCell>
                                                                            </TableRow>
                                                                        </TableHead>
                                                                        <TableBody>
                                                                            {(data.PRODUCTO_COMBO_GRUPOS?.length > 0) && data.PRODUCTO_COMBO_GRUPOS?.map((row, i) => (
                                                                            <TableRow key={row.ID_PRODUCTO_COMBO_GRUPO + i} hover onClick={() => loadProductoComboDetalle(row.ID_PRODUCTO_COMBO_GRUPO)} selected={row.ID_PRODUCTO_COMBO_GRUPO == data.ID_PRODUCTO_COMBO_GRUPO ? true : false}>                                        
                                                                                <TableCell>{ [i + 1] }</TableCell>
                                                                                <TableCell><Controls.InputComponent label="" name="NOMBRE_GRUPO" onChange={(e) => handleInputTableGruposChange(e,i)} value={row.NOMBRE_GRUPO || ''}/></TableCell>
                                                                                <TableCell align="right"> 
                                                                                    <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteComboGrupo(row.ID_PRODUCTO_COMBO_GRUPO)}/>
                                                                                    <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT} onClick={() => loadProductoComboDetalle(row.ID_PRODUCTO_COMBO_GRUPO)}/>
                                                                                </TableCell>
                                                                            </TableRow>
                                                                            ))}
                                                                        </TableBody>
                                                                    </Table>
                                                                </TableContainer>
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                Ingresa el Máximo de Unidades que permitirá el Combo:
                                                            </Grid>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <Stack direction="row" spacing={1} alignItems="center">
                                                                    <Grid item xs={6} sm={6} md={6} lg={3} xl={3} xxl={3}>
                                                                        Máximo:
                                                                    </Grid>
                                                                    <Grid item xs={2} sm={2} md={2} lg={3} xl={3} xxl={3}>
                                                                        <Controls.InputComponent name="MAXIMO_UNIDADES_COMBO" onChange={handleInputChange} value={data.MAXIMO_UNIDADES_COMBO} type="number" min={0}/>
                                                                    </Grid>
                                                                    <Grid item xs={4} sm={4} md={4} lg={3} xl={3} xxl={3}>
                                                                        Unidades
                                                                    </Grid>
                                                                    <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1}>
                                                                        <Controls.ButtonIconComponent title="Ej: 4 tamales y 2 Gaseosas, resulta en 6 unidades" icon={ICON.INFO}/>
                                                                    </Grid>
                                                                </Stack>                 
                                                            </Grid>
                                                        </Grid>
                                                    </Grid>
                                                    {
                                                        data.ID_PRODUCTO_COMBO_GRUPO != 0 && 
                                                        <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                                            <Grid container spacing={2}>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    Configuración del grupo
                                                                </Grid>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    <Stack spacing={2} direction="row" justifyContent="flex-start" alignItems="center">
                                                                        <Grid item xs={12} sm={12} md={12} lg={5} xl={5} xxl={5}>
                                                                            ¿Cuántos Productos diferentes puede elegir?
                                                                        </Grid>
                                                                        <Grid item xs={12} sm={12} md={5} lg={2} xl={2} xxl={2}>
                                                                            <Controls.InputComponent name="MINIMO_PRODUCTOS" onChange={handleInputChange} value={data.MINIMO_PRODUCTOS} type="number" min={0}/>
                                                                        </Grid>
                                                                        <Grid item xs={12} sm={12} md={2} lg={1} xl={1} xxl={1}>
                                                                            de
                                                                        </Grid>
                                                                        <Grid item xs={12} sm={12} md={5} lg={2} xl={2} xxl={2}>
                                                                            <Controls.InputComponent name="MAXIMO_PRODUCTOS" onChange={handleInputChange} value={data.MAXIMO_PRODUCTOS} type="number" min={0} disabled={true}/>
                                                                        </Grid>
                                                                    </Stack>
                                                                </Grid>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    <TableContainer component={Paper}>
                                                                        <Table size="small">
                                                                            <TableHead className={"header-table"}>
                                                                                <TableRow>
                                                                                    <TableCell align="center">CÓDIGO</TableCell>
                                                                                    <TableCell align="center">PRODUCTO</TableCell>
                                                                                    <TableCell align="center">INDISPENSABLE</TableCell>
                                                                                    <TableCell align="center">MODIFICABLE</TableCell>
                                                                                    <TableCell align="center">N° CANTIDAD PERMITIDA</TableCell>
                                                                                    <TableCell align="center"><Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newConfiguracionGrupo} /></TableCell>
                                                                                </TableRow>
                                                                            </TableHead>
                                                                            <TableBody>
                                                                                {(data.PRODUCTO_COMBO_GRUPO_CONFIGURACION?.length > 0) && data.PRODUCTO_COMBO_GRUPO_CONFIGURACION?.map((row, i) => (
                                                                                <TableRow key={row.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION + i} hover>                                        
                                                                                    <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                                                                    <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                                                                    <TableCell align="center"><Switch name="INDISPENSABLE" checked={row.INDISPENSABLE ? row.INDISPENSABLE : false} onChange={(e) => handleInputTableCombosChange(e,i)}/></TableCell>
                                                                                    <TableCell align="center"><Switch name="MODIFICABLE" checked={row.MODIFICABLE ? row.MODIFICABLE : false} onChange={(e) => handleInputTableCombosChange(e,i)}/></TableCell>
                                                                                    <TableCell align="center"><Controls.InputComponent label="" name="CANTIDAD_PERMITIDA" onChange={(e) => handleInputTableCombosChange(e,i)} value={row.CANTIDAD_PERMITIDA || ''} error={errors[`CANTIDAD_PERMITIDA_${i}`]} type="number" min={0}/></TableCell>
                                                                                    <TableCell align="center"> 
                                                                                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateConfiguracionGrupo(row.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION)}/>
                                                                                        <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteComboGrupoConfiguracion(row.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION)}/>
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                                ))}
                                                                            </TableBody>
                                                                        </Table>
                                                                    </TableContainer>
                                                                    { openModalCombo && <ModalConfiguracionCombo handleOpen={openModalCombo} handleClose={() => setOpenModalCombo(false)} params={{...data, ID_PRODUCTO_COMBO_GRUPO: data.ID_PRODUCTO_COMBO_GRUPO, ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION: data.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION}} loadConfig={() => loadProductoComboDetalle(data.ID_PRODUCTO_COMBO_GRUPO)}/>}            
                                                                </Grid>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    ({data.PRODUCTO_COMBO_GRUPO_CONFIGURACION?.length}) Productos Diferentes Ingresados
                                                                </Grid>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    <Stack spacing={2} direction="row" justifyContent="flex-start" alignItems="flex-start">
                                                                        <Grid item xs={10} sm={10} md={10} lg={10} xl={10} xxl={10}>
                                                                            Para guardar todos los cambios realizados en el grupo, selecciona el botón “Listo” antes de salir
                                                                        </Grid>
                                                                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                                            <Controls.ButtonComponent title="APLICAR" className="button-blue" icon={ICON.CHECK} onClick={aplicarConfiguracionGrupo} />
                                                                        </Grid>
                                                                    </Stack>
                                                                </Grid>
                                                            </Grid>
                                                        </Grid>
                                                    }
                                                    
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
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box>
                                        <Controls.Title>Canales de Venta y Productos</Controls.Title>
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} sm={12} md={3} lg={3} xl={2} xxl={2}>
                                                    Seleccione Canales:
                                            </Grid>
                                            <Grid item xs={12} sm={8} md={5} lg={5} xl={4} xxl={4}>
                                                    <Controls.SearchComponent
                                                        multiple
                                                        label="Seleccione Canal"
                                                        name="CANALES"
                                                        list={canalVenta}
                                                        value={data.CANALES}
                                                        onChange={handleInputChange}
                                                    />
                                            </Grid>
                                            <Grid item xs={12} sm={4} md={4} lg={4} xl={2} xxl={2}>
                                                    <Controls.ButtonComponent className="button-blue" title="AÑADIR" icon={ICON.ADD} onClick={addProductoCanalVenta} />
                                            </Grid>             
                                        </Grid>
                                        <br/>   
                                        <Grid container spacing={2}>
                                            {
                                                id_tipo_producto_venta == 3 &&
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    Selecciona Canal para configurar la receta de cada uno:                 
                                                </Grid>
                                            }  
                                            <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                        <TableRow>
                                                                            <TableCell>Canales de Venta</TableCell>
                                                                            <TableCell align="right">Opciones</TableCell>
                                                                        </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                        {(data.PRODUCTO_CANAL_VENTA?.length > 0) && data.PRODUCTO_CANAL_VENTA?.map(row => (
                                                                        <TableRow key={row.ID_PRODUCTO_CANAL_VENTA} hover selected={row.ID_PRODUCTO_CANAL_VENTA == data.ID_PRODUCTO_CANAL_VENTA ? true : false} onClick={() => loadProductoCanalVentaReceta(row.ID_PRODUCTO_CANAL_VENTA)}>                                        
                                                                            <TableCell>{row.CANAL_VENTA}</TableCell>
                                                                            <TableCell align="right"> 
                                                                                <Stack spacing={1} direction="row" alignItems="center" justifyContent="flex-end">
                                                                                    <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteProductoCanalVenta(row.ID_PRODUCTO_CANAL_VENTA)}/>
                                                                                    {id_tipo_producto_venta == 3 && <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT} onClick={() => loadProductoCanalVentaReceta(row.ID_PRODUCTO_CANAL_VENTA)}/>}
                                                                                </Stack>
                                                                            </TableCell>
                                                                        </TableRow>
                                                                        ))}
                                                            </TableBody>
                                                        </Table>
                                                    </TableContainer>
                                            </Grid>
                                            {
                                                (data.PRODUCTO_CANAL_VENTA?.length > 0 && data.ID_PRODUCTO_CANAL_VENTA != 0 && id_tipo_producto_venta == 3) &&
                                                    <>
                                                        <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                            <Grid container spacing={2}>
                                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                    <TableContainer component={Paper}>
                                                                        <Table size="small">
                                                                            <TableHead className={"header-table"}>
                                                                                <TableRow>
                                                                                    <TableCell>Artículos de Receta</TableCell>
                                                                                    <TableCell align="center">Conf. Artículos No Indispensable</TableCell>
                                                                                </TableRow>
                                                                            </TableHead>
                                                                            <TableBody>
                                                                                { (data.PRODUCTO_CANAL_VENTA_RECETAS?.length > 0) && data.PRODUCTO_CANAL_VENTA_RECETAS?.map((row, i) => (
                                                                                <TableRow key={row.ID_PRODUCTO_CANAL_VENTA_RECETA} hover>                                        
                                                                                    <TableCell>{row.ARTICULO}</TableCell>
                                                                                    <TableCell align="center">
                                                                                        <Switch size="small" name="ESTADO" checked={row.ESTADO ? row.ESTADO : false} onChange={(ev) => desactivarProductoCanalVentaReceta(row.ID_PRODUCTO_CANAL_VENTA_RECETA, !row.ESTADO) } disabled={row.INDISPENSABLE ? false : true}/> 
                                                                                        {row.ESTADO ? ' Activado' : 'Desactivado'}
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                                ))}
                                                                            </TableBody>
                                                                        </Table>
                                                                    </TableContainer>               
                                                                </Grid>              
                                                            </Grid>
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <Stack direction="row" spacing={1} alignItems="center">
                                                                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                                                    Aplicar Parámetros a todos los Canales
                                                                </Grid>
                                                                <Grid item xs={12} sm={6} md={2} lg={2} xl={2} xxl={2}>
                                                                    <Controls.ButtonComponent className="button-blue" title="APLICAR" icon={ICON.CHECK} onClick={aplicarProductoCanalVentaReceta}/> 
                                                                </Grid>
                                                            </Stack>                 
                                                        </Grid>
                                                    </>
                                            }
                                        </Grid>
                                    </Box>
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                    <TabPanel value="3" >
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box>
                                        <Controls.Title>Tiendas y Costos por Canal</Controls.Title>
                                        <Box>
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                        <TableCell align="center">Tiendas del Producto</TableCell>
                                                                        <TableCell align="center">Estado</TableCell>
                                                                        <TableCell align="center">Configurado</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA} onClick={() => { loadProductoTiendaCostoCanal(row.ID_PRODUCTO_TIENDA, row.TIENDA) }} hover selected={data.ID_PRODUCTO_TIENDA == row.ID_PRODUCTO_TIENDA ? true : false}>                                        
                                                                    <TableCell align="center" key={row.TIENDA}>{row.TIENDA}</TableCell>                                        
                                                                    <TableCell align="center" key={row.ESTADO_COSTO}>
                                                                         <Switch size="small" name="ESTADO_COSTO" checked={row.ESTADO_COSTO ? row.ESTADO_COSTO : false} onChange={() => desactivarEstadoCostoProductoTienda(row.ID_PRODUCTO_TIENDA, !row.ESTADO_COSTO)}/> 
                                                                         { (row.ESTADO_COSTO) ? ' Activado' : 'Desactivado'}
                                                                    </TableCell>
                                                                    <TableCell align="center"> 
                                                                        {(row.CONFIGURADO == 0) ? ICON.CHECK_CIRCLE_OUTLINE : ICON.CHECK_CIRCLE}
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
                                        <Box>
                                            <Grid container spacing={2}>
                                                {/* <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                                            Aplicar Parámetros a todas la tiendas 
                                                        </Grid>
                                                        <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <Controls.ButtonComponent title="APLICAR" icon={ICON.CHECK} onClick={() => {}}/>
                                                        </Grid>
                                                    </Stack>
                                                </Grid> */}
                                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                    <TableCell align="center" colSpan={11}>{data.TIENDA || ''}</TableCell>
                                                                    <TableCell align="center" colSpan={1}><Controls.ButtonComponent title="LISTO" icon={ICON.CHECK} onClick={saveProductoTiendCostoCanalVenta}/></TableCell>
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
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA_COSTO_CANAL} hover>                                        
                                                                    <TableCell align="center">{row.CANAL_VENTA}</TableCell>                
                                                                    <TableCell align="center">{parseFloat(row.COSTO_INSUMO).toFixed(4)}</TableCell>   
                                                                    <TableCell align="center">
                                                                        <Controls.InputComponent className="input-table" type="decimal" min="0" name="COSTO_2" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.COSTO_2 || 0} precision={4}/>    
                                                                    </TableCell>         
                                                                    <TableCell align="center">
                                                                        <Controls.InputComponent className="input-table" type="decimal" min="0" name="COSTO_3" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.COSTO_3 || 0} precision={4}/>    
                                                                    </TableCell>       
                                                                    <TableCell align="center">{parseFloat(row.COSTO_TOTAL).toFixed(4)}</TableCell>   
                                                                    <TableCell align="center">{parseFloat(row.PRECIO_NETO).toFixed(4)}</TableCell>    
                                                                    <TableCell align="center"> 
                                                                        <Controls.CheckComponent name="APLICA_IGV" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} checked={row.APLICA_IGV || false}/>
                                                                    </TableCell>         
                                                                    <TableCell align="center">{parseFloat(row.IGV).toFixed(4)}</TableCell>   
                                                                    <TableCell align="center"> 
                                                                        <Controls.CheckComponent name="APLICA_RC" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} checked={row.APLICA_RC || false}/> 
                                                                    </TableCell>    
                                                                    <TableCell align="center">{parseFloat(row.RC).toFixed(4)}</TableCell>                                 
                                                                    <TableCell align="center">
                                                                        <Controls.InputComponent className="input-table" type="decimal" min="0" name="PRECIO_VENTA" onChange={e => handleInputTableTiendaCostoCanalChange(e,i)} value={row.PRECIO_VENTA || 0} precision={4}/>
                                                                    </TableCell>
                                                                    <TableCell align="center">{parseFloat(row.RENTABILIDAD).toFixed(4)}</TableCell>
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
                        </Grid>
                    </TabPanel>
                    <TabPanel value="4">
                        <Grid container spacing={2} >
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box>
                                        <Controls.Title>Tiendas y Áreas de Impresión</Controls.Title>
                                        <Box>
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                    <TableCell>Tiendas</TableCell>
                                                                    <TableCell></TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA} hover onClick={() => loadProductoTiendaImpresoras(row.ID_TIENDA,row.ID_PRODUCTO_TIENDA)} selected={row.ID_PRODUCTO_TIENDA == data.ID_PRODUCTO_TIENDA ? true : false}>                                        
                                                                    <TableCell>{row.TIENDA}</TableCell>   
                                                                    <TableCell align="right"> 
                                                                        <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT}  onClick={() => loadProductoTiendaImpresoras(row.ID_TIENDA,row.ID_PRODUCTO_TIENDA)} />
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
                                                                            label="Seleccione Punto de Impresión"
                                                                            list={impresoras}
                                                                            name="IMPRESORAS"
                                                                            value={data.IMPRESORAS}
                                                                            onChange={handleInputChange}
                                                                        />
                                                                    </Grid>
                                                                    <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                        <Controls.ButtonComponent title="AÑADIR" icon={ICON.ADD} onClick={addProductoTiendaImpresoras} />
                                                                    </Grid>
                                                                </Stack>                 
                                                            </Grid>  
                                                            <br/>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <TableContainer component={Paper}>
                                                                    <Table size="small">
                                                                        <TableHead className={"header-table"}>
                                                                            <TableRow>
                                                                                <TableCell align="center">Puntos de Impresión</TableCell>
                                                                                <TableCell align="center"></TableCell>
                                                                            </TableRow>
                                                                        </TableHead>
                                                                        <TableBody>
                                                                            { (data.PRODUCTO_TIENDA_IMPRESORAS?.length > 0) && data.PRODUCTO_TIENDA_IMPRESORAS?.map((row, i) => (
                                                                            <TableRow key={row.ID_PRODUCTO_TIENDA_IMPRESORA} hover>                                        
                                                                                <TableCell align="center" key={row.PUNTO_IMPRESION}>{row.PUNTO_IMPRESION}</TableCell>
                                                                                <TableCell align="center">
                                                                                    <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteProductoTiendaImpresora(row.ID_PRODUCTO_TIENDA_IMPRESORA)} />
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
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                    <TabPanel value="5">
                        <Grid container spacing={2} >
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box>
                                        <Controls.Title>Configuración de Áreas de Descarga</Controls.Title>
                                        <Box >
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                    <TableContainer component={Paper}>
                                                        <Table size="small">
                                                            <TableHead className={"header-table"}>
                                                                <TableRow>
                                                                    <TableCell>Tiendas del Producto</TableCell>
                                                                    <TableCell></TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {(data.PRODUCTO_TIENDAS?.length > 0) && data.PRODUCTO_TIENDAS?.map(row => (
                                                                <TableRow key={row.ID_PRODUCTO_TIENDA} hover onClick={() => loadProductoAreaAlmacenDescarga(row.ID_TIENDA,row.ID_PRODUCTO_TIENDA)} selected={row.ID_PRODUCTO_TIENDA == data.ID_PRODUCTO_TIENDA ? true : false}>                                        
                                                                    <TableCell>{row.TIENDA}</TableCell>   
                                                                    <TableCell align="right"> 
                                                                        <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT}  onClick={() => loadProductoAreaAlmacenDescarga(row.ID_TIENDA,row.ID_PRODUCTO_TIENDA)} />
                                                                    </TableCell>
                                                                </TableRow>
                                                                ))}
                                                            </TableBody>
                                                        </Table>
                                                    </TableContainer>
                                                </Grid>
                                                {
                                                    (id_tipo_producto_venta == 2 && data.ID_PRODUCTO_TIENDA != 0 ) && 
                                                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                        <Grid container spacing={2}>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <Stack direction="row" spacing={1} alignItems="center">
                                                                    <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                                        ÁREA DE DESCARGA
                                                                    </Grid>
                                                                    <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                                                        
                                                                        <Controls.SelectComponent
                                                                            label="Seleccione"
                                                                            list={productoTiendaAreasAlmacen}
                                                                            name="ID_PRODUCTO_TIENDA_AREA_ALMACEN"
                                                                            value={data.ID_PRODUCTO_TIENDA_AREA_ALMACEN}
                                                                            onChange={ (e) => {
                                                                                handleInputChange(e)
                                                                                saveProductoAreaDescargaDirecta(e.target.value, id, data.ID_PRODUCTO_TIENDA)
                                                                            }}
                                                                        />
                                                                    </Grid>
                                                                    
                                                                </Stack>                 
                                                            </Grid>    
                                                        </Grid>
                                                    </Grid>
                                                }
                                                {
                                                    (id_tipo_producto_venta == 3 && data.PRODUCTO_TIENDAS?.length > 0 && data.ID_PRODUCTO_TIENDA != 0 ) &&
                                                    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                                        <Grid container spacing={2}>
                                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <TableContainer component={Paper}>
                                                                    <Table size="small">
                                                                        <TableHead className={"header-table"}>
                                                                            <TableRow>
                                                                                <TableCell>CÓDIGO</TableCell>
                                                                                <TableCell>PRODUCTO</TableCell>
                                                                                <TableCell>ÁREA DE DESCARGA</TableCell>
                                                                            </TableRow>
                                                                        </TableHead>
                                                                        <TableBody>
                                                                            { (data.PRODUCTOS_VENTA_DESCARGA_RECETA?.length > 0) && data.PRODUCTOS_VENTA_DESCARGA_RECETA?.map((row, i) => (
                                                                            <TableRow key={row.ID_PRODUCTO_VENTA_DESCARGA_RECETA} hover>                                        
                                                                                <TableCell>{row.CODIGO_PRODUCTO}</TableCell>                                     
                                                                                <TableCell>{row.NOMBRE_PRODUCTO}</TableCell>
                                                                                <TableCell>
                                                                                    <Controls.SelectComponent list={JSON.parse(row.PRODUCTO_AREAS_ALMACEN) || []} name="ID_PRODUCTO_TIENDA_AREA_ALMACEN" onChange={(e) => {
                                                                                        handleInputTableDescargaRecetaChange(e, i)
                                                                                        LoadUtil.loadByQueryId({
                                                                                            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                                                                                            queryId: 229,
                                                                                            params: {ID_PRODUCTO_VENTA_DESCARGA_RECETA: row.ID_PRODUCTO_VENTA_DESCARGA_RECETA, ID_PRODUCTO_TIENDA_AREA_ALMACEN: row.ID_PRODUCTO_TIENDA_AREA_ALMACEN},
                                                                                            fnOk: (resp) => {    
                                                                                                LoadUtil.loadByQueryId({
                                                                                                    url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
                                                                                                    queryId: 228,
                                                                                                    params: {ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA},
                                                                                                    fnOk: (resp) => {
                                                                                                        setData({...data, PRODUCTOS_VENTA_DESCARGA_RECETA: resp?.dataList, ID_PRODUCTO_TIENDA: data.ID_PRODUCTO_TIENDA});
                                                                                                    }
                                                                                                });
                                                                                            }
                                                                                        });

                                                                                    }} value={row.ID_PRODUCTO_TIENDA_AREA_ALMACEN}/>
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
                                </Paper>
                            </Grid>
                        </Grid>
                    </TabPanel>
                </TabContext>
                <Grid container spacing={2} sx={{ pl: 3, pr: 3 }}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <Box >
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

const ModalConfiguracionCombo = memo(({handleOpen, handleClose, params, addConfiguracionCombo, loadConfig}) => {
    const initialValues = {
        NOMBRE_GRUPO: '',
        ID_PRODUCTO_COMBO: 0, 
        CANTIDAD_PERMITIDA: 0, 
        INDISPENSABLE: true, 
        ELIMINABLE: false, 
        MODIFICABLE: true, 
        AUMENTO_VALOR_COMBO: true, 
        MONTO_VALOR: 0
    };

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_PRODUCTO_COMBO' in fieldValues){
            temp.ID_PRODUCTO_COMBO = (fieldValues.ID_PRODUCTO_COMBO == 0 || fieldValues.ID_PRODUCTO_COMBO == null || fieldValues.ID_PRODUCTO_COMBO == undefined) ? 'Producto del Combo es Requerido!' : '';
            if(fieldValues.ID_PRODUCTO_COMBO == 0) {
                MessageUtil('warning','','Producto del Combo es Requerido!')
            }
        }
        if ('CANTIDAD_PERMITIDA' in fieldValues){
            temp.CANTIDAD_PERMITIDA = (fieldValues.CANTIDAD_PERMITIDA < 0 ) ? 'El Cantidad debe ser Mayor a 0!' : '';
            if(fieldValues.CANTIDAD_PERMITIDA < 0) {
                MessageUtil('warning','','El Cantidad debe ser Mayor a 0!')
            }
        }
        if ('MONTO_VALOR' in fieldValues){
            temp.MONTO_VALOR = (fieldValues.MONTO_VALOR < 0 ) ? 'El Monto debe ser Mayor a 0!' : '';
            if(fieldValues.MONTO_VALOR < 0) {
                MessageUtil('warning','','El Monto debe ser Mayor a 0!')
            }
        }
        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
    const [ productosVenta, setProductosVenta ] = useState([]);
       
    const handleInputChange = (e) => {    
        const {name, value, checked} = e.target;
        handleInputFormChange(e);
        if(name=='AUMENTO_VALOR_COMBO'){
            if(checked == false){
                setData({...data, AUMENTO_VALOR_COMBO: checked, MONTO_VALOR: ''})
            }
        }
    }

    const saveConfiguracion = () => {
        if(validate()){
            console.log(data);
            // if(addConfiguracionCombo){
            //     addConfiguracionCombo(data);
            // }
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 236,
                params: {...data, ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION: params.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION, ID_PRODUCTO_COMBO_GRUPO: params.ID_PRODUCTO_COMBO_GRUPO},
                fnOk: (resp) => {
                    let message = resp?.message;    
                    loadConfig();  
                    MessageUtil('success', 'En hora buena!', message)    
                    handleClose();
                }
            });
        }
    }
    
    const cargarProductosVenta = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 232,
            fnOk: (resp) => {
                setProductosVenta(resp.dataList);
            }
        });
    }

    const searchConfiguracion = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 234,
            params : {ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION: params.ID_PRODUCTO_COMBO_GRUPO_CONFIGURACION, ID_PRODUCTO_COMBO_GRUPO: params.ID_PRODUCTO_COMBO_GRUPO},
            fnOk: (resp) => {
                setData({...data, ...resp?.dataObject});
            }
        });
    }

    useEffect(() => {
        cargarProductosVenta();
        searchConfiguracion();
    }, [])

    return (
        <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Configuración de Producto del Combo" maxWidth="xs">
            <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    REFERENCIAS DE COMBO
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Combo" name="NOMBRE_PRODUCTO" value={params.NOMBRE_PRODUCTO || ''} disabled={true}/>
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Grupo de Combo" name="NOMBRE_GRUPO" value={data.NOMBRE_GRUPO || ''} disabled={true}/>
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    PRODUCTO DEL COMBO
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.SearchComponent list={productosVenta} label="Nombre de Producto" name="ID_PRODUCTO_COMBO" error={errors.ID_PRODUCTO_COMBO} onChange={handleInputChange} value={data.ID_PRODUCTO_COMBO || 0}/>
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                            Cantidad Permitida:
                        </Grid>
                        <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                            <Controls.InputComponent label="" name="CANTIDAD_PERMITIDA" onChange={handleInputChange} value={data.CANTIDAD_PERMITIDA || ''} error={errors.CANTIDAD_PERMITIDA} type="number" min={0}/>
                        </Grid>
                    </Stack>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            Indispensable
                        </Grid>
                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                            <Switch name="INDISPENSABLE" checked={data.INDISPENSABLE ? data.INDISPENSABLE : false} onChange={handleInputChange}/>
                        </Grid>
                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                            { (data.INDISPENSABLE) ? ' Activado' : 'Desactivado'}
                        </Grid>
                    </Stack>                 
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            Eliminable
                        </Grid>
                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                            <Switch name="ELIMINABLE" checked={data.ELIMINABLE ? data.ELIMINABLE : false} onChange={handleInputChange} disabled={data.INDISPENSABLE ? true : false}/>
                        </Grid>
                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                            { (data.ELIMINABLE) ? ' Activado' : 'Desactivado'}
                        </Grid>
                    </Stack>                 
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            Modificable
                        </Grid>
                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                            <Switch name="MODIFICABLE" checked={data.MODIFICABLE ? data.MODIFICABLE : false} onChange={handleInputChange}/>
                        </Grid>
                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                            { (data.MODIFICABLE) ? ' Activado' : 'Desactivado'}
                        </Grid>
                    </Stack>                 
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="flex-start" justifyContent="flex-start">
                        <Grid item xs={7} sm={7} md={7} lg={7} xl={7} xxl={7}>
                            Aumento del Valor del Combo
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Switch name="AUMENTO_VALOR_COMBO" checked={data.AUMENTO_VALOR_COMBO ? data.AUMENTO_VALOR_COMBO : false} onChange={handleInputChange}/>
                        </Grid>
                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                            { (data.AUMENTO_VALOR_COMBO) ? ' Activado' : 'Desactivado'}
                        </Grid>
                    </Stack>                 
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                            Ingresa el monto
                        </Grid>
                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                            <Controls.InputComponent label="" name="MONTO_VALOR" onChange={handleInputChange} value={data.MONTO_VALOR || ''} type="decimal" error={errors.MONTO_VALOR} disabled={data.AUMENTO_VALOR_COMBO ? false : true }/>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            Soles
                        </Grid>
                    </Stack>                 
                </Grid>
            </Grid>
            <br/>
            <Grid container spacing={2} sx={{ pl: 2 }}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={handleClose} />
                            <Controls.ButtonComponent title="GUARDAR" className="button-principal" icon={ICON.SAVE} onClick={saveConfiguracion} />
                        </Stack>
                    </React.Fragment>
                </Grid>
            </Grid>
        </Controls.ModalComponent>
    )
})