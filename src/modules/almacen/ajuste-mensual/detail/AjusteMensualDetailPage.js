import React, { useEffect, useState, memo, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TablePagination,TableContainer, TableHead, Grid, Stack, TableRow, Paper, Box, Typography} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { useForm } from '../../../../hooks/useForm';
import { ConfiguracionComponent } from '../storage/ConfiguracionComponent';
import PersonIcon from '@mui/icons-material/Person';

export const AjusteMensualDetailPage = memo(() => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const initialValues = {ID_ORDEN_AJUSTE_MENSUAL: localStorage.getItem('id'),CORRELATIVO: '',ID_TIENDA: 0,ID_TIENDA_AREA_ALMACEN: 0,FECHA_PROCESADO: DateUtil.getDateFormat(0,'YYYY-MM-DDTHH:mm'),PRODUCTOS: [],ID_ESTADO: 0,ESTADO: 'NUEVO',TOTAL_AJUSTE: 0.000,PASSWORD: ''};
    const backUrl = () => push('/almacen/ajuste-mensual/ajuste-mensual-admin'); 

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('FECHA_PROCESADO' in fieldValues){
            temp.FECHA_PROCESADO = (fieldValues.FECHA_PROCESADO == '') ? 'Ingresar Fecha Procesado!' : '';
        }
        if ('ID_TIENDA_AREA_ALMACEN' in fieldValues){
            temp.ID_TIENDA_AREA_ALMACEN = (fieldValues.ID_TIENDA_AREA_ALMACEN == 0) ? 'Seleccionar Área!' : '';
        }        
        setErrors({ ...temp })
        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);    
    const [ tiendas, setTiendas ] = useState([]);
    const [ areas, setAreas ] = useState([]);
    const [ form, handleInputChange, reset, setForm = setData ] = useForm({ID_TIPO_PRODUCTO:0, ID_CATEGORIA:0, ID_SUB_CATEGORIA: 0, PRODUCTO: ''});
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ categoriaProducto, setCategoriaProducto ] = useState([]);
    const [ subcategoriaProducto, setSubcategoriaProducto ] = useState([]);
    const [ page, setPage ] = useState(0);
    const [ rowsPerPage, setRowsPerPage ] = useState(10);
    const [ disabled ] = ConfiguracionComponent(data);
    const [ confirmForm, setConfirmForm ] = useState({ isOpen: false, title: '', subTitle: '' });
    const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });
    const [ pass, setPass ] = useState('');
    const [ formConfirm, setFormConfirm ] = useState({});
    const [ filterProductos, setFilterProductos ] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ articuloSelect, setArticuloSelect ] = useState(0);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // setInterval(() => setData({...data,FECHA_PROCESADO:DateUtil.getDateFormat(0,'YYYY-MM-DDTHH:mm')}), 60000);

    const querySave = (TIPO_SAVE,formConfirm) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 203,
            params: {...data, ID_ORDEN_AJUSTE_MENSUAL: data.ID_ORDEN_AJUSTE_MENSUAL, TIPO_SAVE: TIPO_SAVE, PASSWORD: formConfirm?.PASSWORD},
            fnOk: (resp) => {
                let message = resp?.message;                    
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/almacen/ajuste-mensual/ajuste-mensual-admin');
                } else {
                    let error = JSON.parse(resp?.error);
                    MessageUtil(error.type,error.title, error.message);
                }
            }
        });
    }

    const save = (TIPO_SAVE) => {              
        if(validate()){
            if(TIPO_SAVE == 'Procesado' || TIPO_SAVE == 'Anular'){
                setConfirmForm({
                    isOpen: true,
                    onConfirm: (formConfirm) => {
                        querySave(TIPO_SAVE,formConfirm);
                    }
                });
            } else {
                querySave(TIPO_SAVE);
            }
        }
    };

    const handleChangeFormConfirm = ({ target }) => {
        setFormConfirm({...formConfirm,[ target.name ]: target.value});        
    }

    const generar = (FLG_SAVE_FORCE) => {              
        if(validate()){           
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 201,
                params: {...data,FLG_SAVE_FORCE:FLG_SAVE_FORCE},
                fnOk: (resp) => {
                    let message = resp?.message;                   
                    if(message !== null){
                        MessageUtil('success','En Hora Buena', message);
                        let ID_ORDEN_AJUSTE_MENSUAL = resp?.dataObject?.ID_ORDEN_AJUSTE_MENSUAL;
                        if(ID_ORDEN_AJUSTE_MENSUAL != undefined){
                            localStorage.setItem('id', ID_ORDEN_AJUSTE_MENSUAL);
                            push(`/almacen/ajuste-mensual/ajuste-mensual/${ID_ORDEN_AJUSTE_MENSUAL}`);
                        }
                    } else {
                        let error = JSON.parse(resp?.error);
                        if(error.message == "No se puede generar más de 2 Ajustes diarios al día para la misma Área."){                            
                            setConfirmDialog({
                                isOpen: true,
                                title: '¿Desea eliminar el documento anterior?',
                                subTitle: 'Existen documentos previos en el área ingresada.',
                                onConfirm: () => {
                                    generar(true);
                                 }
                            });
                        }
                        MessageUtil(error.type,error.title, error.message);                        
                    }
                }
            });
        }                
    };

    const handleInputTableChange = (e, index) => {        
        const { name, value } = e.target;
        const list = [...data.PRODUCTOS];
        list[index][name] = value;

        let STOCK_ACTUAL = list[index]["STOCK_ACTUAL"];
        let STOCK_FINAL = list[index]["STOCK_FINAL"];
        list[index]["FACTOR"] = (STOCK_ACTUAL > STOCK_FINAL ? -1 : STOCK_ACTUAL < STOCK_FINAL ? 1 : 0);
        list[index]["AJUSTE"] = parseFloat(STOCK_FINAL - STOCK_ACTUAL).toFixed(3);    
        let TOTAL_AJUSTE = 0;
        list?.map((row) => (TOTAL_AJUSTE += (row.AJUSTE * row.PRECIO_PROMEDIO)));
        setData({...data,PRODUCTOS: list,TOTAL_AJUSTE:(parseFloat(TOTAL_AJUSTE).toFixed(3))});
    };

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });  
    };

    const loadAreasByTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 166,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    };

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

    const loadTiposProducto = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 105,
            fnOk: (resp) => {
                setTipoProducto(resp.dataList);
            }
        });  
    };

    const loadCategoriasProducto = (ID_TIPO_PRODUCTO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 212,
            params: {ID_TIPO_PRODUCTO},
            fnOk: (resp) => {
                setCategoriaProducto(resp.dataList);
            }
        });  
    };

    const loadSubCategoriasProducto = (ID_CATEGORIA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 192,
            params: {ID_CATEGORIA},
            fnOk: (resp) => {
                setSubcategoriaProducto(resp.dataList);
            }
        });  
    };

    const searchAreabyTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 152,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    };

    const loadAjusteMensual = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 202,
            params:{ ...data },
            fnOk: (resp) => {
                if(resp?.dataObject){               
                    let Productos = JSON.parse(resp?.dataObject?.PRODUCTOS);
                    setFilterProductos([...Productos]);
                    let TOTAL_AJUSTE = 0.000;
                    Productos?.map((row) => (TOTAL_AJUSTE += (row.AJUSTE * row.PRECIO_PROMEDIO)));
                    setData({...resp?.dataObject, PRODUCTOS: Productos,TOTAL_AJUSTE:(parseFloat(TOTAL_AJUSTE).toFixed(3))});
                    loadAreasByTienda(resp?.dataObject?.ID_TIENDA);
                    loadProductosByTienda(resp?.dataObject?.ID_TIENDA);
                }
                else{
                    setData({...data});
                }
                setLoader(false);
            },
            fnError: () => {
                setLoader(false);
            }
        });
    };

    const searchProductos = () => {
        const List = data?.PRODUCTOS?.filter(prod => prod.ID_TIPO_PRODUCTO == (form.ID_TIPO_PRODUCTO == 0 ? prod.ID_TIPO_PRODUCTO : form.ID_TIPO_PRODUCTO)
        && prod.ID_CATEGORIA == (form.ID_CATEGORIA == 0 ? prod.ID_CATEGORIA : form.ID_CATEGORIA)
        && prod.ID_SUB_CATEGORIA == (form.ID_SUB_CATEGORIA == 0 ? prod.ID_SUB_CATEGORIA : form.ID_SUB_CATEGORIA)
        && prod.ID_PRODUCTO == (articuloSelect == 0 || articuloSelect == undefined ? prod.ID_PRODUCTO : articuloSelect));
        setFilterProductos([...List]);
    };

    const filtrarProductos = (elemento) => {        
        let filter = filterProductos?.filter(prod => prod.ID_PRODUCTO == elemento.ID_PRODUCTO);
        return (filter.length > 0 ? true : false);
    };

    useEffect(() => {
        loadTiendas();
        loadTiposProducto();
        loadAjusteMensual();
    }, []);

    useEffect(() => {
        searchAreabyTienda(data.ID_TIENDA);
    }, [data.ID_TIENDA]);

    useEffect(() => {
        loadCategoriasProducto(form.ID_TIPO_PRODUCTO);
        setForm({...form,ID_CATEGORIA: 0,ID_SUB_CATEGORIA: 0});
    }, [form.ID_TIPO_PRODUCTO]);

    useEffect(() => {
        loadSubCategoriasProducto(form.ID_CATEGORIA);
        setForm({...form,ID_SUB_CATEGORIA: 0});
    }, [form.ID_CATEGORIA]);

        return (
            <>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <Controls.Title>Datos Generales del Proceso</Controls.Title>
                                <div className='div-header-new'>
                                    <div className='div-correlativo'> {(data.ID_ORDEN_AJUSTE_MENSUAL == "") ? 'Nro. Código autogenerado' : data?.CORRELATIVO} </div>
                                    <div className='div-new-update'> { data?.ESTADO } </div>
                                </div>                                
                                <Grid container spacing={2} sx={{ paddingRight: 2}}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputFormChange} error={errors.ID_TIENDA} value={data?.ID_TIENDA} disabled={disabled.ID_TIENDA}/>
                                    </Grid>                                                              
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Área" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputFormChange} error={errors.ID_TIENDA_AREA_ALMACEN} value={data?.ID_TIENDA_AREA_ALMACEN} disabled={disabled.ID_TIENDA_AREA_ALMACEN}/>                                    
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                        <Controls.InputComponent type="datetime-local" label="Procesado el" name="FECHA_PROCESADO" value={data?.FECHA_PROCESADO} disabled={disabled.FECHA_PROCESADO}/>                                        
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Stack direction="row" spacing={1} alignItems="center" className='stack-btn-center'>
                                            {data.ID_ORDEN_AJUSTE_MENSUAL == "" ? <Controls.ButtonComponent className={"button-blue"} title="GENERAR" icon={ICON.SAVE} onClick={() => generar(false)}/> : null}                                            
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
                {data.ID_ORDEN_AJUSTE_MENSUAL != "" ?
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box>
                                <Controls.Title>Productos de Artículos</Controls.Title>                          
                                <Grid container spacing={2} sx={{ paddingRight: 2, paddingBottom: 2}}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>                                
                                        <Controls.SelectComponent label="Tipo de Producto" list={tipoProducto} name="ID_TIPO_PRODUCTO" onChange={handleInputChange} value={form.ID_TIPO_PRODUCTO} disabled={disabled.ID_TIPO_PRODUCTO}/>
                                    </Grid>                                   
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Categoria" list={categoriaProducto} name="ID_CATEGORIA" onChange={handleInputChange} value={form.ID_CATEGORIA} disabled={disabled.ID_CATEGORIA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Subcategoria" list={subcategoriaProducto} name="ID_SUB_CATEGORIA" onChange={handleInputChange} value={form.ID_SUB_CATEGORIA} disabled={disabled.ID_SUB_CATEGORIA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SearchComponent
                                            label="Ingrese Artículo"
                                            list={productos || []}
                                            value={articuloSelect}
                                            onChange={(ev) => setArticuloSelect(ev.target.value || 0)}
                                        />
                                    </Grid>    
                                </Grid>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" sx={{ paddingRight: 2, paddingBottom: 2}}>
                                    <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.DELETE} onClick={reset} disabled={disabled.BTN_BORRAR_SELECCION}/>
                                    <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchProductos()} disabled={disabled.BTN_FILTRAR}/>                     
                                </Stack>
                            </Box>
                            <Box >
                            <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <TableContainer component={Paper}>
                                        <Table size="small" aria-label="a dense table" >
                                            <TableHead className={"header-table"}>
                                                <TableRow key='tb-producto'>
                                                    <TableCell>CÓDIGO</TableCell>
                                                    <TableCell>CATEGORIA</TableCell>
                                                    <TableCell>SUBCATEGORIA</TableCell>
                                                    <TableCell>PRODUCTO</TableCell>
                                                    <TableCell>UNID. INV.</TableCell>
                                                    <TableCell>STOCK SISTEMA</TableCell>
                                                    <TableCell>AJUSTE</TableCell>
                                                    <TableCell>STOCK FINAL</TableCell>                                                
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {(filterProductos?.length > 0) ? (rowsPerPage > 0
                                                ? data.PRODUCTOS.filter(filtrarProductos).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                : data.PRODUCTOS)?.map((row, i) => (
                                                    <TableRow key={`${row?.ID_PRODUCTO}_${i}`} selected={(row.AJUSTE > 0 || row.AJUSTE < 0 ? true : false)}>
                                                    <TableCell>{row.CODIGO_PRODUCTO}</TableCell>
                                                    <TableCell>{row.CATEGORIA}</TableCell>
                                                    <TableCell>{row.SUB_CATEGORIA}</TableCell>
                                                    <TableCell>{row.NOMBRE_PRODUCTO}</TableCell>
                                                    <TableCell>{row.UNIDAD_MEDIDA_KARDEX}</TableCell>
                                                    <TableCell align="right">{parseFloat(row.STOCK_ACTUAL).toFixed(3)}</TableCell>
                                                    <TableCell align="right" className={(row.FACTOR == 1 ? 'css-label-green' : row.FACTOR == -1 ? 'css-label-red' : '')}>{row.FACTOR == 1 ? '+' : ''}{parseFloat(row.AJUSTE).toFixed(3)}</TableCell>
                                                    <TableCell align="right">
                                                        <Controls.InputComponent type="decimal" min={0} precision={3} name="STOCK_FINAL" onChange={(e) => handleInputTableChange(e, i)} value={row.STOCK_FINAL} disabled={disabled.STOCK_FINAL}/>
                                                    </TableCell>                                                                                                                           
                                                    </TableRow>
                                                )): (
                                                    <TableRow>
                                                      <TableCell p={10} colSpan={8} align="center">
                                                        No existen resultados en la búsqueda realizada
                                                      </TableCell>
                                                    </TableRow>
                                                    )}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>     

                                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end" sx={{ paddingTop: 2, paddingBottom: 2 }}>
                                        <Grid item xs={12} sm={12} md={6} lg={4} xl={4} xxl={4}>
                                            <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                    <Typography variant="subtitle2" gutterBottom  component="div">AJUSTE VALORIZADO EN SOLES: </Typography>
                                                </Grid>
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                    <Controls.InputComponent className={(data?.TOTAL_AJUSTE > 0 ? "css-border-green" : data?.TOTAL_AJUSTE < 0 ? "css-border-red" : '')} disabled={true} type="decimal" name="TOTAL_AJUSTE" value={data?.TOTAL_AJUSTE || '0.000'}/>
                                                </Grid>                                                                                                 
                                            </Stack>
                                        </Grid>
                                    </Stack>

                                    <TablePagination
                                        rowsPerPageOptions={[5, 10, 25, { label: 'Todos', value: -1 }]}
                                        component="div"
                                        count={filterProductos?.length}
                                        rowsPerPage={rowsPerPage}
                                        page={page}
                                        onPageChange={handleChangePage}
                                        onRowsPerPageChange={handleChangeRowsPerPage}
                                    />
                                </Grid>
                            </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
                : null}
            </Grid>      
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    {/* <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} > */}
                        <React.Fragment>
                            <Box >
                                <Controls.AuditoriaComponent value={data}/>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={backUrl} />
                                    {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1)? <Controls.ButtonComponent disabled={disabled.BTN_GUARDAR} title="GUARDAR" className={(disabled.BTN_GUARDAR ? "button-disabled" : "button-blue")} icon={ICON.SAVE} onClick={() => save('Generado',pass)} /> : null}
                                    {(data.ID_ESTADO == 0 || data.ID_ESTADO == 1) ? <Controls.ButtonComponent disabled={disabled.BTN_PROCESAR} title="PROCESAR" className={(disabled.BTN_GUARDAR ? "button-disabled" : "button-principal")} icon={ICON.CHECK} onClick={() => save('Procesado',pass)} /> : null }
                                    {data.ID_ORDEN_AJUSTE_MENSUAL != "" && data.ID_ESTADO != 3 && data.ID_ESTADO != 4 && data.ID_ESTADO != 5 ? <Controls.ButtonComponent title="ANULAR" className={"button-danger"} icon={ICON.CLOSE} onClick={() => save('Anular',pass)} /> : null }
                                </Stack>
                            </Box>
                        </React.Fragment>                    
                    {/* </Paper> */}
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