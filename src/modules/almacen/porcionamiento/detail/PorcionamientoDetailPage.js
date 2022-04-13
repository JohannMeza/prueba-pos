import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Grid,Stack,Table,TableCell,TableContainer,TableHead,TableBody,TableRow,Typography } from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UrlUtil } from '../../../../util/UrlUtil';
import {DateUtil} from '../../../../util/DateUtil';

export const PorcionamientoDetailPage = () => {
    const { push } = useHistory();  
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    
    const initialValues = {
        ID_PORCIONAMIENTO: 0, 
        CORRELATIVO: '', 
        ID_TIENDA: 0, 
        ID_TIENDA_AREA_ALMACEN: 0, 
        FECHA_PROCESO: '',
        ID_PRODUCTO: 0,
        ID_UNIDAD_INVENTARIO: 0,
        CODIGO_PRODUCTO: '',
        UNIDAD_INVENTARIO: '',
        OBSERVACION: '',
        STOCK_ACTUAL: 0,
        CANTIDAD_PORCIONAR: 0,
        RESULTADO: 0,
        MERMA: 0,
        PORCENTAJE_MERMA: 0,
        PORCIONAMIENTO_DETALLE: [],
        ID_ESTADO: 0,
        ESTADO: 'NUEVO'
    };
    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('ID_TIENDA' in fieldValues){
            temp.ID_TIENDA = (fieldValues.ID_TIENDA == 0) ? 'Seleccionar Tienda!' : '';
        }
        if ('ID_TIENDA_AREA_ALMACEN' in fieldValues){
            temp.ID_TIENDA_AREA_ALMACEN = (fieldValues.ID_TIENDA_AREA_ALMACEN == 0) ? 'Seleccionar Área!' : '';
        }
        if ('ID_PRODUCTO' in fieldValues){
            temp.ID_PRODUCTO = (fieldValues.ID_PRODUCTO == 0) ? 'Seleccionar Producto!' : '';
        }
        if ('CANTIDAD_PORCIONAR' in fieldValues){
            temp.CANTIDAD_PORCIONAR = (fieldValues.CANTIDAD_PORCIONAR == 0) ? 'Ingrese Cantidad a Porcionar!' : '';
        }
        data?.PORCIONAMIENTO_DETALLE?.map((x,i) => {
            temp[`CANTIDAD_RESULTANTE_${i}`] = (x.CANTIDAD_RESULTANTE == '' || x.CANTIDAD_RESULTANTE == null || x.CANTIDAD_RESULTANTE == undefined) ? 'Ingrese Cantidad a Porcionar!' : ((x.CANTIDAD_RESULTANTE == 0) ? 'La Cantidad debe ser mayor a 0' : '');
        })
        
        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }
    
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate)
    const [ tiendas, setTiendas ] = useState([]);
    const [ areas, setAreas ] = useState([]);
    const [ productos, setProductos ] = useState([]);
    const [ articuloSelect, setArticuloSelect] = useState(0);
    const [ confirmDialog, setConfirmDialog ] = useState({ isOpen: false, title: '', subTitle: '' });


    const handleInputChange = (e) => {
        handleInputFormChange(e);

        const { name, value } = e.target;
        
        if(name == 'ID_TIENDA'){
            loadAreasByTienda(value);
            loadProductosByTienda(value);
            setData({...data, ID_TIENDA: value, ID_TIENDA_AREA_ALMACEN: 0, ID_PRODUCTO: 0, CODIGO_PRODUCTO: '', UNIDAD_INVENTARIO: ''})
            setArticuloSelect(0);
        }
        if(name == 'ID_PRODUCTO'){
            if(data.ID_AREA == 0){
                return MessageUtil('warning','Advertencia!', "No ha seleccionado Área para la carga de información del producto."); 
            }
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                queryId: 173,
                params: {...data, ID_PRODUCTO: value },
                fnOk: (resp) => {
                    const objProd = resp?.dataObject;
                    setData({...data, ID_PRODUCTO: value, CODIGO_PRODUCTO: objProd?.CODIGO_PRODUCTO, UNIDAD_INVENTARIO: objProd?.UNIDAD_INVENTARIO, STOCK_ACTUAL: objProd?.STOCK_ACTUAL})
                }
            });
        }
        if(name == 'CANTIDAD_PORCIONAR'){
            let MERMA = parseFloat(value - data.RESULTADO).toFixed(3);
            let PORCENTAJE_MERMA = parseFloat(MERMA / value * 100).toFixed(3);

            setData({...data, CANTIDAD_PORCIONAR: value, MERMA, PORCENTAJE_MERMA})
            
        }

        
    }

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/almacen/porcionamiento/porcionamiento-admin');

    const saveByEstados = (ID_ESTADO) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 179,
            params: {...data, ID_ESTADO, PORCIONAMIENTO_DETALLE: JSON.stringify(data?.PORCIONAMIENTO_DETALLE)},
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
            const cant_detalle = data?.PORCIONAMIENTO_DETALLE?.length;
    
            if(ID_ESTADO == 1){
                if( cant_detalle == 0 ){
                    return MessageUtil("warning","Alerta", "No es posible Guardar sin artículos agregados!");
                }
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Guardar el Porcionamiento?',
                    subTitle: ``,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
                
            }
    
            if(ID_ESTADO == 2){
                let array_cantidad = data?.PORCIONAMIENTO_DETALLE?.filter( x => x.CANTIDAD_RESULTANTE == '' || x.CANTIDAD_RESULTANTE == 0);
                if( array_cantidad.length == cant_detalle ){
                    return MessageUtil("warning","Alerta", "No es Posible generar el Porcionamiento sin cantidad resultante!");
                }
                else{
                    data?.PORCIONAMIENTO_DETALLE.map((x,idx) => {
                        // if ( x.ID === row.ID  && x.ID_PORCIONAMIENTO_DETALLE === row.ID_PORCIONAMIENTO_DETALLE) {
                            if(x.CANTIDAD == '' || x.CANTIDAD == 0){
                                data?.PORCIONAMIENTO_DETALLE.splice(idx, 1); 
                            }
                        // }
                        x.ID = idx + 1;
                    })      
                    setData({...data, PORCIONAMIENTO_DETALLE: data?.PORCIONAMIENTO_DETALLE}); 
                }
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Generar el Porcionamiento?',
                    subTitle: `# ${data?.CORRELATIVO}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }
    
            if(ID_ESTADO == 3){
    
                let array_cantidad = data?.PORCIONAMIENTO_DETALLE?.filter( x => x.CANTIDAD == '' || x.CANTIDAD == 0);
                if(array_cantidad.length == cant_detalle){
                    return MessageUtil("warning","Alerta", "Todas las cantidades deben ser mayores a 0!");
                }
    
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Procesar el Porcionamiento?',
                    subTitle: `# ${data?.CORRELATIVO}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
    
            }
    
            if(ID_ESTADO == 4){
                setConfirmDialog({
                    isOpen: true,
                    title: 'Desea Anular el Porcionamiento?',
                    subTitle: `# ${data?.CORRELATIVO}`,
                    onConfirm: () => { 
                        saveByEstados(ID_ESTADO);
                    }
                })
            }
        }
    }

    const handleInputTableChange = (e, index) => {
        const { name, value } = e.target;
        console.log('data',data)
        const data_v = data;
        const list = [...data.PORCIONAMIENTO_DETALLE];
        list[index][name] = value;

        

        let cant_porc = list.reduce((sum, current) => parseFloat(sum) + parseFloat(current.CANTIDAD_RESULTANTE || 0), 0);

        let MERMA = parseFloat(data_v.CANTIDAD_PORCIONAR - cant_porc).toFixed(3);
        let PORCENTAJE_MERMA = parseFloat(MERMA / cant_porc * 100).toFixed(3);

        let obj = {...data_v, PORCIONAMIENTO_DETALLE: list, RESULTADO: parseFloat(cant_porc).toFixed(3), MERMA, PORCENTAJE_MERMA}

        setData({...obj});

        
        validate({[`${name}_${index}`]: value })
    };

    const add = () => {       
        if(articuloSelect != 0){
            let IS_Repetido = data.PORCIONAMIENTO_DETALLE.filter(x => x.ID_PRODUCTO == articuloSelect);

            if(IS_Repetido.length == 0){
                LoadUtil.loadByQueryId({
                    url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                    queryId: 173,
                    params: {...data, ID_PRODUCTO: articuloSelect },
                    fnOk: (resp) => {
                        const objProd = resp?.dataObject;
                        setData({...data, PORCIONAMIENTO_DETALLE: [...data.PORCIONAMIENTO_DETALLE, {...objProd, CANTIDAD_RESULTANTE: ''}]})
                    }
                });
            } 
            else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }      
            setArticuloSelect(0);      
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    }

    const deleteRow = (row) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Desea Eliminar esta línea de Porcionamiento?',
            subTitle: `Producto: ${row?.NOMBRE_PRODUCTO}`,
            onConfirm: () => { 
                data?.PORCIONAMIENTO_DETALLE.map((x,idx) => {
                    if ( x.ID === row.ID  && x.ID_PORCIONAMIENTO_DETALLE === row.ID_PORCIONAMIENTO_DETALLE) {
                        data?.PORCIONAMIENTO_DETALLE.splice(idx, 1); 
                    }
                    x.ID = idx + 1;
                })      
                setData({...data, PORCIONAMIENTO_DETALLE: data?.PORCIONAMIENTO_DETALLE}); 
                MessageUtil('success','En Hora Buena!', 'Se Eliminó la linea Seleccionada!');
             }
        })
        
    }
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
    
    const editable = (data?.ID_ESTADO == 3 || data?.ID_ESTADO == 4) ? true : false;

    useEffect(() => {  
        loadTiendas();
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
                                        <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : data?.CORRELATIVO}  </div>
                                        <div className='div-new-update'> { data?.ESTADO } </div>
                                    </div>  
                                    <br/>    
                                    <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                            <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} error={errors.ID_TIENDA} value={data?.ID_TIENDA} disabled={editable}/>
                                        </Grid>  
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                            <Controls.SelectComponent label="Áreas" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputChange} error={errors.ID_TIENDA_AREA_ALMACEN} value={data?.ID_TIENDA_AREA_ALMACEN} disabled={editable}/>
                                        </Grid>    
                                        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                            <Controls.InputComponent label="Procesado El" name="FECHA_PROCESO" value={DateUtil.dateFormat(data?.FECHA_PROCESO) || ''} disabled={true}/>
                                        </Grid>  
                                    </Grid>
                                </Box>
                            </React.Fragment>
                        </Paper>
                    </Grid>
                    {/**Producto a Porcionar */} 
                    <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box>
                                    <Controls.Title>Producto a Porcionar</Controls.Title>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                            <Controls.SearchComponent label='Ingresa Artículo' name="ID_PRODUCTO" list={productos || []} onChange={handleInputChange} error={errors.ID_PRODUCTO} value={data.ID_PRODUCTO} disabled={editable}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                            <Controls.InputComponent label="N° Código" disabled={true} name="CODIGO_PRODUCTO" onChange={handleInputChange} value={data.CODIGO_PRODUCTO}/>
                                        </Grid>

                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                    <Typography>UNIDAD INVENTARIO: </Typography>
                                                </Grid>
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                    <Controls.InputComponent label="" disabled={true} name="UNIDAD_INVENTARIO" onChange={handleInputChange} value={data.UNIDAD_INVENTARIO}/>
                                                </Grid>
                                            </Stack>                 
                                        </Grid>

                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <Controls.TextAreaComponent label="Ingresa Observación" name="OBSERVACION" onChange={handleInputChange} value={data.OBSERVACION} disabled={editable}/>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </React.Fragment>
                        </Paper>
                    </Grid>
                    {/**Cálculo de la Operación */} 
                    <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box>
                                    <Controls.Title>Cálculo de la Operación</Controls.Title>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} sx={{textAlign: 'center'}}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    Stock Actual
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="" name="STOCK_ACTUAL" onChange={handleInputChange} value={parseFloat(data.STOCK_ACTUAL).toFixed(3)} disabled={true}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    { data.UNIDAD_INVENTARIO }
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    
                                                </Grid>
                                            </Stack>                 
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} sx={{textAlign: 'center'}}>
                                            <Stack direction="row" spacing={1} alignItems="center" className="css-label-blue">
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    Cant. Porcionar
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="" name="CANTIDAD_PORCIONAR" type="decimal" min={0} max={data.STOCK_ACTUAL} onChange={handleInputChange} error={errors.CANTIDAD_PORCIONAR} value={data.CANTIDAD_PORCIONAR}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    { data.UNIDAD_INVENTARIO }
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                </Grid>
                                            </Stack>                 
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} sx={{textAlign: 'center'}}>
                                            <Stack direction="row" spacing={1} alignItems="center" className="css-label-green">
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    Resultado
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="" name="RESULTADO" type="decimal" min={0} onChange={handleInputChange} value={parseFloat(data.RESULTADO).toFixed(3)} disabled={true}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    { data.UNIDAD_INVENTARIO }
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                </Grid>
                                            </Stack>                 
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} sx={{textAlign: 'center'}}>
                                            <Stack direction="row" spacing={1} alignItems="center" className="css-label-red">
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    Merma
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="" name="MERMA" type="decimal" min={0} onChange={handleInputChange} value={parseFloat(data.MERMA).toFixed(3)} disabled={true}/>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    { data.UNIDAD_INVENTARIO }
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                    <Controls.InputComponent label="" name="PORCENTAJE_MERMA" onChange={handleInputChange} value={data.PORCENTAJE_MERMA + '%'} disabled={true}/>
                                                </Grid>
                                            </Stack>                 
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
                                        <Controls.Title>Productos Porcionados</Controls.Title>
                                        <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                        <Controls.SearchComponent
                                                            label="Ingrese Artículo"
                                                            list={productos || []}
                                                            value={articuloSelect}
                                                            onChange={e => setArticuloSelect(e.target.value)}
                                                        />
                                                    </Grid>
                                                    <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                        <Stack direction="row" spacing={1} alignItems="start">
                                                            <Controls.ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={add} />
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
                                                            <TableCell align="center" sx={{minWidth: '200px !important'}}>PRODUCTO DE ALMACÉN</TableCell>
                                                            <TableCell align="center">CANT. PORCIONABLE</TableCell>
                                                            <TableCell align="center">UNIDAD INVENTARIO</TableCell>  
                                                            <TableCell align="center">ACCIONES</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {(data?.PORCIONAMIENTO_DETALLE?.length > 0) ? data?.PORCIONAMIENTO_DETALLE?.map((row,i) => (
                                                                <TableRow key={`${row?.ID_PORCIONAMIENTO_DETALLE}_${i}`}>
                                                                    <TableCell align="center">{row?.CODIGO_PRODUCTO}</TableCell>
                                                                    <TableCell align="center">
                                                                        {(!editable) ? <Controls.SearchComponent label="" list={productos || []} value={row?.ID_PRODUCTO} onChange={e => handleInputTableChange(e,i)} /> : row.NOMBRE_PRODUCTO}
                                                                    </TableCell>
                                                                    <TableCell align="center">
                                                                        {(!editable) ? <Controls.InputComponent className="input-table" type="decimal" min={0} max={data.CANTIDAD_PORCIONAR} name="CANTIDAD_RESULTANTE" error={errors[`CANTIDAD_RESULTANTE_${i}`]} onChange={e => handleInputTableChange(e,i)} value={row?.CANTIDAD_RESULTANTE || ''}/>  : parseFloat(row.CANTIDAD_RESULTANTE).toFixed(3)}     
                                                                    </TableCell>
                                                                    <TableCell align="center">{row?.UNIDAD_INVENTARIO}</TableCell>
                                                                    <TableCell align="center"> 
                                                                        <Controls.ButtonIconComponent title="Eliminar" icon={ICON.DELETE} onClick={() => deleteRow(row)}/>
                                                                    </TableCell>
                                                                </TableRow>
                                                        )) : <></>}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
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
            </>
        )
}