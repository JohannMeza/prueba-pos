import React, { useEffect, useState, memo } from 'react';
import { useForm } from '../../../hooks/useForm';
import Controls from '../../../framework/components/Controls';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, TablePagination, Paper, Box, Typography, Switch, Radio} from '@mui/material';
import { LoadUtil } from '../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import { ICON } from '../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../util/MessageUtil';
import { useFormValidation } from '../../../hooks/useFormValidation';

export const ModalSearchPresentaciones = memo(({handleOpen, handleClose, params, selectPresentacion, addPresentacion}) => {
        
    const [ form, handleInputFormChange, reset ] = useForm({ ID_PRODUCTO: params?.ID_PRODUCTO, CODIGO_PRODUCTO: params?.CODIGO_PRODUCTO, NOMBRE_PRODUCTO: params?.NOMBRE_PRODUCTO, UNIDAD_MEDIDA: params?.UNIDAD_MEDIDA, ID_MARCA: 0, ID_MONEDA: 0,  PRESENTACION: '', });
    const [ presentaciones, setPresentaciones ] = useState([]);        
    const [ marcas, setMarcas ] = useState([]);                  
    const [ monedas, setMonedas ] = useState([]);      
    const [ openModalNewMarca, setOpenModalNewMarcas ] = useState(false);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    
    const searchPresentacionesByProducto = (rowsPerPage, page) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 145,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setPresentaciones(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
            }
        });
    }

    const loadMarcas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            params: { ID_PRODUCTO: form.ID_PRODUCTO},
            queryId: 144,
            fnOk: (resp) => {
                setMarcas(resp.dataList);
            }
        });
    }

    const loadMonedas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 136,
            fnOk: (resp) => {
                setMonedas(resp.dataList);
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchPresentacionesByProducto(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchPresentacionesByProducto(ev?.target?.value, 0);
    }

    const onHandleInputTableChange = (e, index, row) => {
        let list = [...presentaciones];

        const { name, value, checked, type } = e?.target;

        let new_list = list.map(x => {
            x[name] = false;
            return x;
        })
        new_list[index][name] = (type == 'checkbox' || type == 'radio') ? checked : value;

        setPresentaciones(new_list);

        if(selectPresentacion){
            selectPresentacion(row)
        }
        // setPresentacionSelect(row);
    };

    const handleAdd = () => {
        if(addPresentacion){
            addPresentacion();
        }
    }

    const handleOpenModalNewMarcas = () => {
        setOpenModalNewMarcas(!openModalNewMarca);
    }

    useEffect(() => {
        loadMarcas();
        loadMonedas();
        searchPresentacionesByProducto(pagination.rowsPerPage, pagination.page);
    }, [])

    return (
        <>
            <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Búsqueda de Presentación de Artículo" maxWidth="md">
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>                                      
                                <Box >
                                    <Controls.Title>Referencias de Artículo</Controls.Title>                                                 
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.InputComponent label="Código Artículo" name="CODIGO_PRODUCTO" value={form.CODIGO_PRODUCTO || ''} disabled={true}/>
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.InputComponent label="Descripción Artículo" name="NOMBRE_PRODUCTO" value={form.NOMBRE_PRODUCTO || ''} disabled={true}/>
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.InputComponent label="U. Inventario" name="UNIDAD_MEDIDA" value={form.UNIDAD_MEDIDA || ''} disabled={true}/>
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
                                    <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.SelectComponent label="Marca" list={marcas} name="ID_MARCA" onChange={handleInputFormChange} value={form.ID_MARCA}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.SelectComponent label="Moneda" list={monedas} name="ID_MONEDA" onChange={handleInputFormChange} value={form.ID_MONEDA}/>
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                            <Controls.InputComponent label="Ingrese Presentación" name="PRESENTACION" onChange={handleInputFormChange} value={form.PRESENTACION}/>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <br/>  
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                    <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchPresentacionesByProducto(pagination.rowsPerPage, pagination.page)} />
                                </Stack>
                            </React.Fragment>
                        </Paper>
                        <br/>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <React.Fragment>
                                <Box sx={{ width: '100%' }}>  
                                    <Controls.Title>Lista de Presentaciones</Controls.Title>
                                    <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
                                        <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={handleOpenModalNewMarcas} />
                                    </Stack>
                                    <br/> 

                                    <TableSearchPresentaciones 
                                        data = {presentaciones} 
                                        total = {pagination.total} 
                                        rowsPerPage = {pagination.rowsPerPage} 
                                        page = {pagination.page}
                                        onChangePage = {onChangePage}
                                        onChangeRow = {onChangeRow}
                                        onHandleInputTableChange = {onHandleInputTableChange}
                                    />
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
                                    <Controls.ButtonComponent title="Volver" className="button-secondary" icon={ICON.BACK} onClick={handleClose} />
                                    <Controls.ButtonComponent title="Aceptar" className="button-primary" icon={ICON.CHECK} onClick={handleAdd}/>
                                </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </Controls.ModalComponent>
            {(openModalNewMarca) ? <ModalAddPresentacion handleOpen={openModalNewMarca} handleClose={handleOpenModalNewMarcas} params={params} total={pagination.total} search={() => searchPresentacionesByProducto(10,0)} monedas={monedas}/> : null}
        </>
    )
})

export const TableSearchPresentaciones = memo(({data, rowsPerPage, page, total, onChangePage, onChangeRow, onHandleInputTableChange}) => {
    
    const handleChangePage = (event, newPage) => {
        if(onChangePage){
        onChangePage(event, newPage);
        }
    };

    const handleChangeRowsPerPage = (event) => {
        if(onChangeRow){
        onChangeRow(event);
        }
    };

    const handleCheckTableChange = (ev, index, row) => {
        if(onHandleInputTableChange){
            onHandleInputTableChange(ev, index, row);
        }
    }

    const headTable = [  
        { name: '#'},    
        { name: 'PRESENTACIÓN'},
        { name: 'MARCA'},
        { name: 'PRECIO'},
        { name: 'MONEDA'},                 
        { name: 'PROVEEDOR'},
    ];

    return (
        <>  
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
                {(data?.length > 0) ? data.map((row,i) => {
                    return(
                        <TableRow key={row.ID_PRODUCTO_PRESENTACION}>
                            <TableCell align="center"><Radio name="FLG_CHECK" size="small" checked={row.FLG_CHECK} onChange={ev => handleCheckTableChange(ev, i, row)}/></TableCell>                  
                            <TableCell align="center">{row.DESCRIPCION_PRESENTACION}</TableCell>              
                            <TableCell align="center">{row.DESCRIPCION_MARCA}</TableCell>
                            <TableCell align="center">{parseFloat(row.PRECIO).toFixed(3)}</TableCell>
                            <TableCell align="center">{row.MONEDA}</TableCell>         
                            <TableCell align="center">{row.PROVEEDOR}</TableCell>
                        </TableRow>
                        )
                    }) : <></>}
                </TableBody>
                </Table>
            </TableContainer>
            <TablePagination  
                    component="div"        
                    count={total || 1}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    
    );
})

export const ModalAddPresentacion = memo(({handleOpen, handleClose, params, total, search, monedas}) => {

    const [ proveedores, setProveedores] = useState([]);    

    const initialValues = { ID_PRODUCTO_PRESENTACION: 0, CODIGO_MARCA: '',  DESCRIPCION_MARCA: '',  DESCRIPCION_PRESENTACION: '',  EQUIVALENTE: 0,  OBSERVACION: '',  ID_PROVEEDOR: 0, ID_MONEDA: 0, PRECIO: 0, ESTADO: true,  };
    const validate = (fieldValues = data) => {
        let temp = { ...errors }
        if ('DESCRIPCION_PRESENTACION' in fieldValues){
            temp.DESCRIPCION_PRESENTACION = (fieldValues.DESCRIPCION_PRESENTACION == '') ? 'Ingrese Presentación!' : '';
        }
        if ('EQUIVALENTE' in fieldValues){
            temp.EQUIVALENTE = (fieldValues.EQUIVALENTE == '') ? 'Ingrese Equivalente!' : ((EQUIVALENTE == 0) ? 'Equivalencia debe ser mayor a 0' : '');
        }

        setErrors({ ...temp })

        if (fieldValues == data){
            return Object.values(temp).every(x => x == "")
        }
    }   
    const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate)
    

    // const [ dataMarca, setDataMarca ] = useState({ ID_PRODUCTO_PRESENTACION: 0, CODIGO_MARCA: '',  DESCRIPCION_MARCA: '',  DESCRIPCION_PRESENTACION: '',  EQUIVALENTE: 0,  OBSERVACION: '',  ID_PROVEEDOR: 0, ID_MONEDA: 0, PRECIO: 0, ESTADO: true,  } );    
    
    const {ID_PRODUCTO_PRESENTACION, CODIGO_MARCA, DESCRIPCION_MARCA, DESCRIPCION_PRESENTACION, EQUIVALENTE, OBSERVACION, ID_PROVEEDOR, ID_MONEDA, PRECIO, ESTADO} = data;

    // const handleInputMarcasChange = ({target}) => setDataMarca({ ...dataMarca, [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value) });

    const save = () => {
        if(validate()){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 146,
                params: {...data, ID_PRODUCTO: params?.ID_PRODUCTO},
                fnOk: (resp) => {
                    let message = resp?.message;
                    MessageUtil('success','En Hora Buena', message);
                    search();
                    handleClose();
                }
            });
        }
    }

    const generaCodigoMarcas = () => {
        const cant = total + 1;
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
        
        setData({...data, CODIGO_MARCA: correlativo, ID_MONEDA: 115});
    }

    const loadProveedores = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 104,
            fnOk: (resp) => {
                setProveedores(resp.dataList);
            }
        });
    }

    useEffect(() => {
        loadProveedores();
        generaCodigoMarcas();
    }, [])

    return (
        <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Marca Y Presentación" maxWidth="sm">
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>                                      
                            <Box >
                                <Controls.Title>Referencias de Artículo</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.InputComponent label="Código Artículo" name="CODIGO_PRODUCTO" value={params.CODIGO_PRODUCTO || ''} disabled={true}/>
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.InputComponent label="Descripción Artículo" name="NOMBRE_PRODUCTO" value={params.NOMBRE_PRODUCTO || ''} disabled={true}/>
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.InputComponent label="U. Inventario" name="UNIDAD_MEDIDA" value={params.UNIDAD_MEDIDA || ''} disabled={true}/>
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
                                <Controls.Title>Añadir Marca y Presentación</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                    <Controls.InputComponent label="Código Marca" name="CODIGO_MARCA" onChange={handleInputFormChange} value={CODIGO_MARCA || ''} disabled={true}/>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                    <Controls.InputComponent label="Descripción de Marca" name="DESCRIPCION_MARCA" onChange={handleInputFormChange} value={DESCRIPCION_MARCA || ''}/>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Controls.InputComponent label="Descripción de Presentación" name="DESCRIPCION_PRESENTACION" onChange={handleInputFormChange} error={errors?.DESCRIPCION_PRESENTACION} value={DESCRIPCION_PRESENTACION || ''}/>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                    <Controls.InputComponent label="Equivalente" name="EQUIVALENTE" onChange={handleInputFormChange} error={errors.EQUIVALENTE} value={EQUIVALENTE || ''} type="number"/>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                            <Typography>Estado: </Typography>
                                        </Grid>
                                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                            <Switch name="ESTADO" checked={ESTADO ? ESTADO : false} onChange={handleInputFormChange}/>
                                        </Grid>
                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                            <Typography>{ (ESTADO) ? ' Activado' : '    Desactivado'}</Typography>
                                        </Grid>
                                    </Stack>                 
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                    <Controls.SearchComponent list={proveedores} name="ID_PROVEEDOR" value={ID_PROVEEDOR || 0} label="Buscar Proveedor" onChange={handleInputFormChange} />
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                            <Typography>Precio: </Typography>
                                        </Grid>
                                        <Grid item xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                            <Controls.InputComponent label="" name="PRECIO" onChange={handleInputFormChange} value={PRECIO|| ''} type="number" format="decimal" dec={3}/>
                                        </Grid>
                                    </Stack>
                                </Grid> 
                                <Grid item xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                                    <Controls.SelectComponent list={monedas} name="ID_MONEDA" value={ID_MONEDA || 0} label="Moneda" onChange={handleInputFormChange} />
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Controls.InputComponent label="Observación" name="OBSERVACION" onChange={handleInputFormChange} value={OBSERVACION || ''}/>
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
                    <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Controls.ButtonComponent title="Volver" className="button-secondary" icon={ICON.BACK} onClick={handleClose} />
                            <Controls.ButtonComponent title="Guardar" className="button-principal" icon={ICON.SAVE} onClick={save} />
                        </Stack>
                    </React.Fragment>
                </Grid>
            </Grid>
            
        </Controls.ModalComponent>
    )
})
