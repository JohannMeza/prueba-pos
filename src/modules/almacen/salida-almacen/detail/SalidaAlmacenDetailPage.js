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

export const SalidaAlmacenDetailPage = () => {
    const { push } = useHistory();
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const id = localStorage.getItem('id');
    const [ data, setData ] = useState({
        ID_ORDEN_SALIDA: id,
        CORRELATIVO: '',
        TIENDA: null,
        FECHA_PROCESADO: DateUtil.getDateFormat(0),
        ID_TIENDA_AREA_ALMACEN: null,
        MOTIVO_SALIDA: null, 
        PRODUCTOS: [],
        ID_ESTADO: 1});
    const [ error, setError ] = useState({});
    const [ areas, setAreas] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ articuloSelect, setArticuloSelect] = useState({});
    const [ tienda, setTiendas] = useState([]);
    const [ motivosSalida, setMotivosSalida] = useState([]);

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

 
    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: (target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value
        });
        if(target.name == 'TIENDA'){
            loadAreasByTienda(target.value);
            loadProductosByTienda(target.value);
        }
    }

    const save = (TIPO_SAVE) => {       
        if(data.TIENDA == null){
            MessageUtil('warning','¡Advertencia!', 'No ha seleccionado la Tienda.');
            setError({TIENDA:true});
            return;
        }
        if(data.ID_TIENDA_AREA_ALMACEN == null){
            MessageUtil('warning','¡Advertencia!', 'No ha seleccionado el Área.');
            setError({AREA:true});
            return;
        }
        if(data.MOTIVO_SALIDA == null){
            MessageUtil('warning','¡Advertencia!', 'No ha seleccionado el Motivo de Salida.');
            setError({MOTIVO_SALIDA:true});
            return;
        }

        if(data.PRODUCTOS.length == 0){
            MessageUtil('warning','¡Advertencia!', 'No ha seleccionado Productos.');
            return;
        }    
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 141,
            params: {...data, TIPO_SAVE: TIPO_SAVE},
            fnOk: (resp) => {
                let message = resp?.message;
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/almacen/salida-almacen/salida-almacen-admin');
                } else {
                    let error = JSON.parse(resp?.error);
                    MessageUtil(error.type,error.title, error.message);
                }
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
        if(Object.keys(articuloSelect).length > 0){            
            let IS_Repetido = data.PRODUCTOS.filter(x => x.ID_PRODUCTO == articuloSelect.value);            
            if(IS_Repetido.length == 0){
                LoadUtil.loadByQueryId({
                    url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                    queryId: 174,
                    params:{ 
                        ID_TIENDA: data.TIENDA,
                        ID_TIENDA_AREA_ALMACEN: data.ID_TIENDA_AREA_ALMACEN,
                        ID_PRODUCTO: articuloSelect.value
                     },
                    fnOk: (resp) => {       
                        let response = {...resp.dataObject};
                        if(response.STOCK_ACTUAL > 0){
                            setData({...data,PRODUCTOS: [...data.PRODUCTOS, 
                                {ID_PRODUCTO: articuloSelect.value,CODIGO_PRODUCTO: articuloSelect.CODIGO_PRODUCTO, NOMBRE_PRODUCTO: articuloSelect.label,CANTIDAD_INVENTARIO:response.STOCK_ACTUAL, PRECIO_PROMEDIO:response.PRECIO_PROMEDIO, CANTIDAD_CONSUMO: 1, ID_UNIDAD_MEDIDA: articuloSelect.ID_UNIDAD_MEDIDA, UNIDAD_MEDIDA: articuloSelect.UNIDAD_MEDIDA,ID: (data.PRODUCTOS.length + 1), FLG_NUEVO: true, ESTADO: 1}
                            ]})                            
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


    const loadSalidaAlmacen = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 148,
            params:{ ID_ORDEN_SALIDA: data.ID_ORDEN_SALIDA },
            fnOk: (resp) => {       
                let response = {...resp.dataObject};
                if(response.ID_ORDEN_SALIDA !== undefined){
                    let JData = {...response,PRODUCTOS: JSON.parse(response.PRODUCTOS)};    
                    setData({...JData});
                    loadAreasByTienda(response.TIENDA);
                    loadProductosByTienda(response.TIENDA);
                }
                setContext({...context, loader: false});
            },
            fnError: () => {
                setContext({...context, loader: false});
            }
        });        
    }

    useEffect(() => {    
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        })

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 140,
            fnOk: (resp) => {
                setMotivosSalida(resp.dataList);
            }
        }); 

        loadSalidaAlmacen();
        
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>                   
                        <Box >
                            <Title>Datos Generales del Proceso</Title>
                            <div className='div-header-new'>
                                <div className='div-correlativo'> {(data.ID_ORDEN_SALIDA === '') ? 'Nro. Código autogenerado' : data.CODIGO_PRODUCTO}  </div>
                                <div className='div-new-update'> {(data.ID_ORDEN_SALIDA === '') ? 'NUEVO' : 'EDICIÓN'} </div>
                            </div>  
                            <br/> 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <SelectComponent disabled={(data.ID_ORDEN_SALIDA != '' ? true : false)} error={error.TIENDA} label="Tienda" list={tienda} name="TIENDA" onChange={handleInputChange} value={data.TIENDA}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <InputComponent error={error.FECHA_PROCESADO} type="date" label="Procesado el" name="FECHA_PROCESADO" onChange={handleInputChange} value={data.FECHA_PROCESADO}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <SelectComponent disabled={(data.ID_ORDEN_SALIDA != '' ? true : false)} error={error.ID_TIENDA_AREA_ALMACEN} label="Área" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputChange} value={data.ID_TIENDA_AREA_ALMACEN}/>
                                </Grid>
                                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                    <SelectComponent error={error.MOTIVO_SALIDA} label="Motido de Salida" list={motivosSalida} name="MOTIVO_SALIDA" onChange={handleInputChange} value={data.MOTIVO_SALIDA}/>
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
                            <Autocomplete                            
                            style={{ width: "100%" }}                             
                            size="small"
                            options={productos} 
                            autoHighlight
                            getOptionLabel={(option) => option.label}
                            onChange={(event, newValue) => {
                                setArticuloSelect(newValue);
                              }}  
                            renderInput={(params) => (
                                <TextField
                                {...params}
                                label="Ingrese Artículo"
                                inputProps={{
                                    ...params.inputProps,
                                    autoComplete: 'new-password', // disable autocomplete and autofill
                                }}
                                />
                            )}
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
                                            <TableCell align="center">{row.CANTIDAD_INVENTARIO}</TableCell>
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
                    <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} onClick={() => push('/almacen/salida-almacen/salida-almacen-admin')} />
                    {data.ID_ESTADO == 1 ? <Controls.ButtonComponent title="GUARDAR" className={"button-blue"} icon={ICON.SAVE} onClick={() => save('Guardado')} /> : <></>}
                    {data.ID_ESTADO == 1 ? <Controls.ButtonComponent title="GENERAR" className={"button-principal"} icon={ICON.CHECK} onClick={() => save('Procesado')} /> : <></> }
                    {data.ID_ORDEN_SALIDA != "" && data.ID_ESTADO != 3 && data.ID_ESTADO != 4 && data.ID_ESTADO != 5 ? <Controls.ButtonComponent title="ANULAR" className={"button-danger"} icon={ICON.CLOSE} onClick={() => save('Anular')} /> : <></> }
                </Stack>
            </>
        )
}