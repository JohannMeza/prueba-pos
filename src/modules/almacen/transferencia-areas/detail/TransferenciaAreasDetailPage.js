import React, { useEffect, useState, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid,Stack, TextField,Table,TableCell,TableContainer,TableHead,TableBody,TableRow,Autocomplete} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import {DateUtil} from '../../../../util/DateUtil';
import { Context } from '../../../../framework/layout/ContainerLayout';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { debug } from 'loglevel';

export const TransferenciaAreasDetailPage = () => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const initialValues = {
        ID_ORDEN_TRANSFERENCIA: localStorage.getItem('id'),
        CORRELATIVO: '',
        ID_TIENDA: 0,
        FECHA_PROCESADO: DateUtil.getDateFormat(0),
        ID_TIENDA_AREA_ALMACEN_ORIGEN: 0,
        ID_TIENDA_AREA_ALMACEN_DESTINO: 0,      
        PRODUCTOS: [],
        ID_ESTADO: 1
    };

    // 1 Guardado  
    // 2 Procesado  
    // 3 Anulado  
    // 4 Eliminado  
    // 5 Extorno  

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('FECHA_PROCESADO' in fieldValues){
            temp.FECHA_PROCESADO = (fieldValues.FECHA_PROCESADO == '') ? 'Ingresar Fecha Procesado!' : '';
        }
        if ('ID_TIENDA_AREA_ALMACEN_ORIGEN' in fieldValues){            
            temp.ID_TIENDA_AREA_ALMACEN_ORIGEN = (fieldValues.ID_TIENDA_AREA_ALMACEN_ORIGEN == 0 ) ? 'Seleccionar Área Origen!' : '';
            temp.ID_TIENDA_AREA_ALMACEN_ORIGEN = (fieldValues.ID_TIENDA_AREA_ALMACEN_ORIGEN == fieldValues.ID_TIENDA_AREA_ALMACEN_DESTINO) ? 'Área Origen y Destino iguales.!' : temp.ID_TIENDA_AREA_ALMACEN_ORIGEN;
        }
        if ('ID_TIENDA_AREA_ALMACEN_DESTINO' in fieldValues){            
            temp.ID_TIENDA_AREA_ALMACEN_DESTINO = (fieldValues.ID_TIENDA_AREA_ALMACEN_DESTINO == 0 ) ? 'Seleccionar Área Destino!' : '';
            temp.ID_TIENDA_AREA_ALMACEN_DESTINO = (fieldValues.ID_TIENDA_AREA_ALMACEN_DESTINO == fieldValues.ID_TIENDA_AREA_ALMACEN_ORIGEN) ? 'Área Origen y Destino iguales.!' : temp.ID_TIENDA_AREA_ALMACEN_ORIGEN;
        }

        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    //Hook general para los values, campos requeridos y el change
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
    const [ areas, setAreas] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ articuloSelect, setArticuloSelect ] = useState(0);
    const [ tienda, setTiendas] = useState([]);

    const handleInputChange = (e) => {
        handleInputFormChange(e);        
        const { name, value } = e.target;
        if(name == 'ID_TIENDA'){
            loadAreasByTienda(value);
            loadProductosByTienda(value);
        }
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



    // const changeTienda = ({ target }) => {
    //     setData({...data,[ target.name ]: target.value});
    //     searchAreabyTienda(target.value);
    // }

    const save = (TIPO_SAVE) => {              
        if(validate()){           
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 156,
                params: {...data, ID_ORDEN_TRANSFERENCIA: data.ID_ORDEN_TRANSFERENCIA, TIPO_SAVE: TIPO_SAVE},
                fnOk: (resp) => {
                    let message = resp?.message;
                    if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/almacen/transferencia-areas/transferencia-areas-admin');
                    } else {
                    let error = JSON.parse(resp?.error);
                    MessageUtil(error.type,error.title, error.message);
                    }
                }
            });
        }
        
        
    };
    
    const searchProductobyArea = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 152,
            params: {ID_TIENDA:ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    };

    const handleInputTableChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.PRODUCTOS];
        list[index][name] = value;
        setData({...data,PRODUCTOS: list});
    };

    const add = () => {
        debugger
        const _Producto = productos.find(x => x.value == articuloSelect);
        // if(_Producto.length > 0){
        if(Object.keys(_Producto).length > 0){        
            let IS_Repetido = data.PRODUCTOS.filter(x => x.ID_PRODUCTO == _Producto.value);            
            if(IS_Repetido.length == 0){
                LoadUtil.loadByQueryId({
                    url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                    queryId: 174,
                    params:{ 
                        ID_TIENDA: data.ID_TIENDA,
                        ID_TIENDA_AREA_ALMACEN: data.ID_TIENDA_AREA_ALMACEN_ORIGEN,
                        ID_PRODUCTO: _Producto.value
                     },
                    fnOk: (resp) => {       
                        let response = {...resp.dataObject};
                        if(response.STOCK_ACTUAL > 0){
                            setData({...data,PRODUCTOS: [...data.PRODUCTOS, 
                                {ID_PRODUCTO: _Producto.value,CODIGO_PRODUCTO: _Producto.CODIGO_PRODUCTO, NOMBRE_PRODUCTO: _Producto.label,CANTIDAD_INVENTARIO:response.STOCK_ACTUAL, PRECIO_PROMEDIO:response.PRECIO_PROMEDIO, CANTIDAD_CONSUMO: 1, ID_UNIDAD_MEDIDA: _Producto.ID_UNIDAD_MEDIDA, UNIDAD_MEDIDA: _Producto.UNIDAD_MEDIDA,ID: (data.PRODUCTOS.length + 1), FLG_NUEVO: true,ESTADO: 1}
                            ]});                            
                            setArticuloSelect(0);
                        } else {
                            MessageUtil('warning','Advertencia!', "El artículo no cuenta con Stock."); 
                        }                       
                    }
                });                
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    }


    const loadTransferenciaAreas = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 155,
            params:{ ID_ORDEN_TRANSFERENCIA: data.ID_ORDEN_TRANSFERENCIA },
            fnOk: (resp) => {       
                let response = {...resp.dataObject};               
                if(response.ID_ORDEN_TRANSFERENCIA !== undefined){
                    let JData = {...response,PRODUCTOS: JSON.parse(response.PRODUCTOS)};    
                    setData({...JData});
                    loadAreasByTienda(response.ID_TIENDA);
                    loadProductosByTienda(response.ID_TIENDA);
                }
                setContext({...context, loader: false});
            },
            fnError: () => {
                setContext({...context, loader: false});
            }
        });        
    };

    const bloqueado = data.ID_ESTADO == 1 ? false : true;
    const editable = data.ID_ESTADO == 1 ? true : false;

    useEffect(() => {    
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });
        loadTransferenciaAreas();
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>                   
                        <Box >
                            <Title>Datos Generales del Proceso</Title>
                            <div className='div-header-new'>
                                <div className='div-correlativo'> {(data.ID_ORDEN_TRANSFERENCIA === 'new') ? 'Nro. Código autogenerado' : data.CODIGO_PRODUCTO}  </div>
                                <div className='div-new-update'> {(data.ID_ORDEN_TRANSFERENCIA === 'new') ? 'NUEVO' : 'EDICIÓN'} </div>
                            </div>  
                            <br/> 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.SelectComponent disabled={bloqueado} label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleInputChange} error={errors.ID_TIENDA} value={data.ID_TIENDA}/>                                  
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <Controls.InputComponent type="date" label="Procesado el" name="FECHA_PROCESADO" onChange={handleInputChange} error={errors.FECHA_PROCESADO} value={data.FECHA_PROCESADO}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <Controls.SelectComponent label="Área de Origen" list={areas} name="ID_TIENDA_AREA_ALMACEN_ORIGEN" onChange={handleInputChange} error={errors.ID_TIENDA_AREA_ALMACEN_ORIGEN} value={data.ID_TIENDA_AREA_ALMACEN_ORIGEN}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <Controls.SelectComponent label="Área de Destino" list={areas} name="ID_TIENDA_AREA_ALMACEN_DESTINO" onChange={handleInputChange} error={errors.ID_TIENDA_AREA_ALMACEN_DESTINO} value={data.ID_TIENDA_AREA_ALMACEN_DESTINO}/>                                    
                                </Grid>
                                                  
                            </Grid>
                        </Box>                                                
                </Paper>
                <br/> 

                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Box >
                        <Title>Artículos de Salida</Title>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                            <Controls.SearchComponent
                                label="Ingrese Artículo"
                                list={productos || []}
                                value={articuloSelect}
                                onChange={(ev) => setArticuloSelect(ev.target.value)}
                            />                            
                            </Grid>

                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Button className="button-blue" variant="contained" startIcon={< AddIcon/>} size="small" onClick={add}> AÑADIR </Button> 
                                    {/* <Button className={"button-secondary"} variant="contained" startIcon={< PublishIcon/>} size="small" onClick={() => alert("En construccón...")}> IMPORTAR </Button>  */}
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
                                                <TableCell align="center">PRODUCTO</TableCell>
                                                <TableCell align="center">CANTIDAD INVENTARIO</TableCell>                                              
                                                <TableCell align="center">UNID. INVENTARIO</TableCell>                                   
                                                <TableCell align="center">CANTIDAD CONSUMO</TableCell>
                                                <TableCell align="center">UNID. CONSUMO</TableCell>
                                                <TableCell align="center">ACCIONES</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {(data.PRODUCTOS?.length > 0) ? data.PRODUCTOS?.map((row, i) => (
                                            <TableRow key={row.ID + i}>                                        
                                            <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                            <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                            <TableCell align="center">{row.CANTIDAD_INVENTARIO || 0}</TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                            <TableCell align="center">
                                                <Controls.InputComponent type="decimal" min={0} max={row.CANTIDAD_INVENTARIO} name="CANTIDAD_CONSUMO" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD_CONSUMO}/>                                                
                                            </TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                            <TableCell align="center"> 
                                                <IconButton aria-label="delete"
                                                onClick={() => {                                                  
                                                    data.PRODUCTOS.map((x,idx) => {
                                                        if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID) {
                                                            data.PRODUCTOS.splice(idx, 1); 
                                                        }
                                                        x.ID = idx + 1;
                                                        })
                                                    setData({...data,PRODUCTOS: [...data.PRODUCTOS]})
                                                }}
                                                >
                                                <DeleteIcon className='css-font-blue'/>
                                                </IconButton>
                                            </TableCell>
                                            </TableRow>
                                            )): <></>}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                                </Grid>
                            </Grid>
                        </Box>
                </Paper>
                <br/>       
                <Controls.AuditoriaComponent value={data}/>
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                    <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={() => push('/almacen/transferencia-areas/transferencia-areas-admin')} />
                    {data.ID_ESTADO == 1 ? <Controls.ButtonComponent title="GUARDAR" className={"button-blue"} icon={ICON.SAVE} onClick={() => save('Guardado')} /> : <></>}
                    {data.ID_ESTADO == 1 ? <Controls.ButtonComponent title="GENERAR" className={"button-principal"} icon={ICON.CHECK} onClick={() => save('Procesado')} /> : <></> }
                    {data.ID_ORDEN_TRANSFERENCIA != "" && data.ID_ESTADO != 3 && data.ID_ESTADO != 4 && data.ID_ESTADO != 5 ? <Controls.ButtonComponent title="ANULAR" className={"button-danger"} icon={ICON.CLOSE} onClick={() => save('Anular')} /> : <></> }
                </Stack>
            </>
        )
}