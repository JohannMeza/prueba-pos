import React, { useEffect, useState, useContext } from 'react';
import { useHistory  } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Button, Paper, Box, Grid,Stack,Table,TableCell,TableContainer,TableHead,TableBody,TableRow} from '@mui/material';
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
import { ConfiguracionComponent } from '../storage/ConfiguracionComponent';

export const OrdenProduccionDetailPage = () => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const initialValues = {
        ID_ORDEN_PRODUCCION: localStorage.getItem('id'),
        CORRELATIVO: '',
        ID_TIENDA: 0,
        FECHA_PROCESADO: DateUtil.getDateFormat(0,'YYYY-MM-DDTHH:mm'),
        ID_TIENDA_AREA_ALMACEN: 0,   
        PRODUCTOS: [],
        ID_ESTADO: 0,
        ESTADO: 'NUEVO'
    };

    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('FECHA_PROCESADO' in fieldValues){
            temp.FECHA_PROCESADO = (fieldValues.FECHA_PROCESADO == '') ? 'Ingresar Fecha Procesado!' : '';
        }
        if ('ID_TIENDA_AREA_ALMACEN' in fieldValues){            
            temp.ID_TIENDA_AREA_ALMACEN = (fieldValues.ID_TIENDA_AREA_ALMACEN == 0 ) ? 'Seleccionar Área!' : '';
        }
        if ('ID_MOTIVO_SALIDA' in fieldValues){            
            temp.ID_MOTIVO_SALIDA = (fieldValues.ID_MOTIVO_SALIDA == 0 ) ? 'Seleccionar Motivo Salida!' : '';
        }
        if ('PRODUCTOS' in fieldValues){
            temp.ID_PRODUCTO = (fieldValues?.PRODUCTOS?.length == 0) ? 'Ingresar Producto!' : '';
        }

        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    };

    //Hook general para los values, campos requeridos y el change
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate); 
    const [ areas, setAreas] = useState([]);
    const [ productos, setProductos] = useState([]);    
    const [ articuloSelect, setArticuloSelect ] = useState(0);
    const [ tienda, setTiendas] = useState([]);
    const [ disabled ] = ConfiguracionComponent(data);

    const loadTienda = () => {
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

    const loadProductosByTiendaArea = (ID_TIENDA,ID_AREA) => {
        debugger;
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 278,
            params: {ID_TIENDA: ID_TIENDA,ID_AREA: ID_AREA},
            fnOk: (resp) => {
                setProductos(resp.dataList);            
            }
        });
    };
 
    const save = (TIPO_SAVE) => {
        if(validate()){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 286,
                params: {...data, TIPO_SAVE: TIPO_SAVE},
                fnOk: (resp) => {
                    debugger
                    let message = resp?.message;
                    if(message !== null){
                        MessageUtil('success','En Hora Buena', message);
                        push('/almacen/orden-produccion/orden-produccion-admin');
                    } else {
                        let error = JSON.parse(resp?.error);
                        MessageUtil(error.type,error.title, error.message);
                    }
                }
            });
        };
    };

    const handleInputTableChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.PRODUCTOS];
        list[index][name] = value;

        let CANTIDAD_INVENTARIO = list[index]["CANTIDAD_INVENTARIO"];
        let CANTIDAD_CONSUMO = list[index]["CANTIDAD_CONSUMO"];
        let FACTOR_CONVERSION = list[index]["FACTOR_CONVERSION"];

        if(name == "CANTIDAD_INVENTARIO"){            
            list[index]["CANTIDAD_CONSUMO"] = parseFloat(CANTIDAD_INVENTARIO * FACTOR_CONVERSION).toFixed(3);
            // list[index]["CANTIDAD_INVENTARIO"] = parseFloat(CANTIDAD_INVENTARIO).toFixed(3);
        } else if(name == "CANTIDAD_CONSUMO"){
            list[index]["CANTIDAD_INVENTARIO"] = parseFloat(CANTIDAD_CONSUMO / FACTOR_CONVERSION).toFixed(3);
            // list[index]["CANTIDAD_CONSUMO"] = parseFloat(CANTIDAD_CONSUMO).toFixed(3);
        }
        list[index]["SUB_TOTAL"] = parseFloat(list[index]["CANTIDAD_INVENTARIO"] * list[index]["PRECIO_PROMEDIO"]).toFixed(3);

        setData({...data,PRODUCTOS: list});
    };

    const add = () => {
        const _Producto = productos?.find(x => x.value == articuloSelect);
         if(Object?.keys(_Producto || [])?.length > 0){
            let IS_Repetido = data.PRODUCTOS.filter(x => x.ID_PRODUCTO == _Producto.value);
            if(IS_Repetido.length == 0){
                LoadUtil.loadByQueryId({
                    url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                    queryId: 282,
                    params:{ 
                        ID_TIENDA: data.ID_TIENDA,
                        ID_TIENDA_AREA_ALMACEN: data.ID_TIENDA_AREA_ALMACEN,
                        ID_PRODUCTO: _Producto.value
                     },
                    fnOk: (resp) => {       
                        let response = {...resp.dataObject};
                        if(response.PRECIO_PROMEDIO > 0){
                            setData({...data,PRODUCTOS: [...data.PRODUCTOS, 
                                {
                                    ID_PRODUCTO: _Producto.value,
                                    CODIGO_PRODUCTO: _Producto.CODIGO_PRODUCTO, 
                                    NOMBRE_PRODUCTO: _Producto.label,
                                    // STOCK_DISPONIBLE: response.STOCK_ACTUAL,
                                    PRECIO_PROMEDIO: (parseFloat(response.PRECIO_PROMEDIO).toFixed(3)),
                                    CANTIDAD_INVENTARIO: 0,
                                    SUB_TOTAL: 0,
                                    ID_UNIDAD_MEDIDA: _Producto.ID_UNIDAD_MEDIDA,
                                    UNIDAD_MEDIDA: _Producto.UNIDAD_MEDIDA,
                                    FACTOR_CONVERSION: _Producto.FACTOR_CONVERSION,
                                    CANTIDAD_CONSUMO: 0,
                                    ID_UNIDAD_MEDIDA_CONSUMO: _Producto.ID_UNIDAD_MEDIDA_CONSUMO,
                                    UNIDAD_MEDIDA_CONSUMO: _Producto.UNIDAD_MEDIDA_CONSUMO,
                                    ID: (data.PRODUCTOS.length + 1),
                                    FLG_NUEVO: true, 
                                    ESTADO: 1}
                            ]});
                            setErrors({ ...errors,ID_PRODUCTO: ''});
                            setArticuloSelect(0);            
                        } else {
                            MessageUtil('warning','Advertencia!', "El artículo no cuenta con precio promedio."); 
                        }                       
                    }
                });                
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    };

    const loadOrdenProduccion = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 288,
            params:{ ID_ORDEN_PRODUCCION: data.ID_ORDEN_PRODUCCION },
            fnOk: (resp) => {       
                let response = {...resp.dataObject};
                if(response.ID_ORDEN_PRODUCCION !== undefined){
                    let JData = {...response,PRODUCTOS: JSON.parse(response.PRODUCTOS)};    
                    setData({...JData});
                    loadAreasByTienda(response.ID_TIENDA);
                    loadProductosByTiendaArea(response.ID_TIENDA,response.ID_TIENDA_AREA_ALMACEN);
                }
                setLoader(false);
            },
            fnError: () => {
                setLoader(false);
            }
        });        
    };

    useEffect(() => {    
        loadTienda();
        loadOrdenProduccion();        
    }, []);

    useEffect(() => {
        loadAreasByTienda(data.ID_TIENDA);
        // setData({...data,ID_TIENDA_AREA_ALMACEN: 0});
    }, [data.ID_TIENDA]);

    useEffect(() => {
        loadProductosByTiendaArea(data.ID_TIENDA,data.ID_TIENDA_AREA_ALMACEN);
    }, [data.ID_TIENDA_AREA_ALMACEN]);
    

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>                   
                        <Box >
                            <Controls.Title>Datos Generales del Proceso</Controls.Title>
                            <div className='div-header-new'>
                                <div className='div-correlativo'> {(data.ID_ORDEN_PRODUCCION == "") ? 'Nro. Código autogenerado' : data?.CORRELATIVO} </div>
                                <div className='div-new-update'> { data?.ESTADO } </div>
                            </div>  
                            <br/> 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleInputFormChange} value={data.ID_TIENDA} error={errors.ID_TIENDA} disabled={disabled.ID_TIENDA}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <InputComponent type="datetime-local" label="Procesado el" name="FECHA_PROCESADO" onChange={handleInputFormChange} value={data.FECHA_PROCESADO} error={errors.FECHA_PROCESADO} disabled={disabled.FECHA_PROCESADO}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <SelectComponent label="Área" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputFormChange} value={data.ID_TIENDA_AREA_ALMACEN} error={errors.ID_TIENDA_AREA_ALMACEN} disabled={disabled.ID_TIENDA_AREA_ALMACEN}/>
                                </Grid>
                            </Grid>
                        </Box>                                                
                </Paper>
                <br/> 

                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Box >
                        <Controls.Title>Artículos de Salida</Controls.Title>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <Controls.SearchComponent
                                    label="Ingrese Artículo"
                                    name="ID_PRODUCTO"
                                    list={productos || []}
                                    value={articuloSelect || 0}
                                    onChange={(ev) => setArticuloSelect(ev.target.value)}
                                    error={errors.ID_PRODUCTO}
                                    disabled={disabled.ID_PRODUCTO}
                                />
                            </Grid>    

                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Button className="button-blue" variant="contained" startIcon={< AddIcon/>} size="small" onClick={add}> AÑADIR </Button> 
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
                                                <TableCell align="center">CANTIDAD INICIAL</TableCell>
                                                <TableCell align="center">U. INVENTARIO</TableCell>
                                                <TableCell align="center">PRECIO UNIT</TableCell>
                                                <TableCell align="center">SUBTOTAL</TableCell>
                                                <TableCell align="center">CANTIDAD SALIDA</TableCell>
                                                <TableCell align="center">U. CONSUMO</TableCell>
                                                <TableCell align="center"></TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {(data.PRODUCTOS?.length > 0) ? data.PRODUCTOS?.map((row, i) => (
                                            <TableRow key={row.ID + i}>                                        
                                            <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                            <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                            <TableCell align="center">
                                                <Controls.InputComponent type="decimal" min={0} precision={3} name="CANTIDAD_INVENTARIO" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD_INVENTARIO} disabled={disabled.CANTIDAD_INVENTARIO}/>
                                            </TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                            <TableCell align="center">{row.PRECIO_PROMEDIO}</TableCell>
                                            <TableCell align="center">{row.SUB_TOTAL}</TableCell>
                                            <TableCell align="center">
                                                <Controls.InputComponent type="decimal" min={0} precision={3} name="CANTIDAD_CONSUMO" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD_CONSUMO} disabled={disabled.CANTIDAD_CONSUMO}/>
                                            </TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA_CONSUMO}</TableCell>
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
                                            )): (
                                                <TableRow>
                                                  <TableCell p={10} colSpan={9} align="center">
                                                    No existen productos
                                                  </TableCell>
                                                </TableRow>
                                              )}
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
                    <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={() => push('/almacen/orden-produccion/orden-produccion-admin')} />
                    {disabled.BTN_ELIMINAR? <Controls.ButtonComponent title="ELIMINAR" className={"button-danger"} icon={ICON.CLOSE} onClick={() => save('Anular')} /> : null}
                    {disabled.BTN_GUARDAR? <Controls.ButtonComponent title="GUARDAR" className={"button-blue"} icon={ICON.SAVE} onClick={() => save('Guardado')} /> : null}
                    {disabled.BTN_GENERAR? <Controls.ButtonComponent title="GENERAR" className={"button-principal"} icon={ICON.CHECK} onClick={() => save('Generado')} /> : null}
                    {disabled.BTN_GENERAR_EDIT? <Controls.ButtonComponent title="GUARDAR" className={"button-blue"} icon={ICON.SAVE} onClick={() => save('Generado')} /> : null}
                    {disabled.BTN_PROCESAR? <Controls.ButtonComponent title="PROCESAR" className={"button-principal"} icon={ICON.CHECK} onClick={() => save('Procesado')} /> : null}                    
                    {disabled.BTN_ANULAR? <Controls.ButtonComponent title="ANULAR" className={"button-danger"} icon={ICON.CLOSE} onClick={() => save('Anular')} /> : null}
                </Stack>
            </>
        )
}