import React, { useEffect, useState, useContext, memo } from 'react';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid, Typography} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { MessageUtil } from '../../../../util/MessageUtil';

export const StockProductosAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset,setData ] = useForm({
        ID_TIENDA:0,
        FECHA_CORTE: DateUtil.getFirstDate, 
        HORA_CORTE: DateUtil.getDateFormat(0,'HH:mm'), 
        AREAS: [], 
        TIPO_PRODUCTOS: [], 
        CATEGORIAS: [], 
        TIPOS_STOCK: []
    });
    const [ tienda, setTiendas] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ categoriaProducto, setCategoriaProducto ] = useState([]);
    const [ tiposStock, setTiposStock ] = useState([
        {value:1,label: 'Sin Stock'},
        {value:2,label: 'Con Stock'},
        {value:3,label: 'Negativos'},
    ]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ openModalConfiguracionReporte, setOpenModalConfiguracionReporte ] = useState(false);

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
                if(resp?.dataList?.length == 1){
                    setData({...form, ID_TIENDA: resp.dataList[0].value});
                }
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

    const loadTiposProducto = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 105,
            fnOk: (resp) => {
                setTipoProducto(resp.dataList);
            }
        });  
    };

    const loadCategoriasProducto = (TIPO_PRODUCTOS) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 239,
            params: {TIPO_PRODUCTOS},
            fnOk: (resp) => {
                setCategoriaProducto(resp.dataList);
            }
        });  
    };
        
    const searchStockProductos = (rowsPerPage, page) => {
        if(form.ID_TIENDA == 0){
            MessageUtil('warning','Mensaje', 'No ha seleccionado una tienda.');
            return;
        }
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 235,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp?.total || 0, page, rowsPerPage});
                setLoader(false);
            }
        });
    };

    const onChangePage = (ev, page) => {
        searchStockProductos(pagination.rowsPerPage, page);
    };

    const onChangeRow = (ev) => {
        searchStockProductos(ev?.target?.value, 0);
    };

    useEffect(() => {           
        loadTiendas();
        searchStockProductos(pagination.rowsPerPage, pagination.page);
        loadTiposProducto();
    }, []);

    useEffect(() => {       
        searchAreabyTienda(form.ID_TIENDA);
    }, [form.ID_TIENDA]);

    useEffect(() => {       
        loadCategoriasProducto(form.TIPO_PRODUCTOS);
    }, [form.TIPO_PRODUCTOS]);

    const searchReportStockProductos = () => {
        if(form.ID_TIENDA == 0){
            MessageUtil('warning','Mensaje', 'No ha seleccionado una tienda.');
            return;
        }
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_URL_REPORT_BASE(),
            queryId: 243,
            params: {...form},
            fnOk: (resp) => {
                const link = document.createElement('a');
                link.href = resp?.mime + resp?.base64;
                link.download = resp?.fileName;
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
            }
        });
    };


    return (
        <Grid container spacing={2} >
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                 
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>                                
                                <Controls.SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleInputChange} value={form.ID_TIENDA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>                                
                                <Controls.SearchComponent 
                                multiple
                                label="Áreas"
                                name="AREAS"
                                list={areas || []}
                                value={form.AREAS}
                                onChange={handleInputChange}
                                />
                            </Grid>      
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>                                
                                <Controls.SearchComponent 
                                multiple
                                label="Tipo de Producto"
                                name="TIPO_PRODUCTOS"
                                list={tipoProducto || []}
                                value={form.TIPO_PRODUCTOS}
                                onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>                                
                                <Controls.SearchComponent 
                                multiple
                                label="Categoria"
                                name="CATEGORIAS"
                                list={categoriaProducto || []}
                                value={form.CATEGORIAS}
                                onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>                                
                                <Controls.SearchComponent 
                                multiple
                                label="Tipos Stock"
                                name="TIPOS_STOCK"
                                list={tiposStock || []}
                                value={form.TIPOS_STOCK}
                                onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <Controls.InputComponent type="date" label="Fecha de Corte" name="FECHA_CORTE" onChange={handleInputChange} value={form.FECHA_CORTE}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <Controls.InputComponent type="time" label="Hora de Corte" name="HORA_CORTE" onChange={handleInputChange} value={form.HORA_CORTE}/>
                            </Grid>                          
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <Controls.InputComponent type="text" label="Ingresa Producto" name="NOMBRE_PRODUCTO" onChange={handleInputChange} value={form.NOMBRE_PRODUCTO} icon={ICON.SEARCH}/>
                            </Grid>

                        </Grid>
                    </Box>
                    <br/>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.DELETE} onClick={reset} />
                        <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchStockProductos(pagination.rowsPerPage, 0)} />
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                    <TableStockProductos
                        title = "Listado de Productos Almacén"
                        data = {list}
                        total = {pagination.total}
                        rowsPerPage = {pagination.rowsPerPage}
                        page = {pagination.page}
                        onChangePage = {onChangePage}
                        onChangeRow = {onChangeRow}
                        filter = {form}
                    />                
                </React.Fragment>
            </Paper>

            <Grid container spacing={2} sx={{ paddingTop: 2,paddingRight: 2}}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>                   
                    <React.Fragment>
                        <Box >
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="VOLVER" className={"button-secondary"} icon={ICON.BACK} />
                                <Controls.ButtonComponent title="REPORTE" className={"button-blue"} icon={ICON.PRINT} onClick={() => setOpenModalConfiguracionReporte(!openModalConfiguracionReporte)}/>
                                <Controls.ButtonComponent title="DESCARGAR" className={"button-principal"} icon={ICON.FILE_DOWNLOAD} onClick={searchReportStockProductos}/>
                            </Stack>
                        </Box>
                    </React.Fragment>
                </Grid>
            </Grid>

            {
                (openModalConfiguracionReporte) && <ModalConfiguracionReporte filter={form} handleOpen={openModalConfiguracionReporte} handleClose={() => setOpenModalConfiguracionReporte(!openModalConfiguracionReporte)} />
            }

            </Grid>
        </Grid>
                   
       
    );
});

const TableStockProductos = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, filter}) => {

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

    const headTable = [      
        { name: 'TIPO DE PRODUCTO'},
        { name: 'CATEGORÍA'},
        { name: 'SUBCATEGORÍA'},
        { name: 'PRODUCTO'},
        { name: 'ÁREA'},
        { name: 'UNID. INV'},
        { name: 'STOCK TOTAL'},
        // { name: 'PRECIO PROMEDIO'},
        { name: 'STOCK VALORIZADO'},
    ];
    
    const searchReportAjusteDiario = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_URL_REPORT_BASE(),
            queryId: 222,
            params: {...filter},
            fnOk: (resp) => {
                const link = document.createElement('a');
                link.href = resp?.mime + resp?.base64;
                link.download = resp?.fileName;
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
            }
        });
    };

    return (
      <Box sx={{ width: '100%' }}>
          <Controls.Title>{title}</Controls.Title>
          <br/>     
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} size="small">
                <TableHead className={"header-table"}>
                    <TableRow>
                        {
                            headTable?.map( head => ( <TableCell key={head.name}>{head.name}</TableCell> ))
                        }
                    </TableRow>
                </TableHead>
                <TableBody>
                {(data?.length > 0) ? data.map((row,i) => (
                    <TableRow key={row.ID_MOVIMIENTO + row.CODIGO_PRODUCTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell>{row.TIPO_PRODUCTO}</TableCell>
                    <TableCell>{row.CATEGORIA}</TableCell>
                    <TableCell>{row.SUB_CATEGORIA}</TableCell>
                    <TableCell>{row.PRODUCTO}</TableCell>
                    <TableCell>{row.AREA}</TableCell>
                    <TableCell>{row.UNIDAD_MEDIDA}</TableCell>
                    <TableCell className='css-bg-stock'>{parseFloat(row.STOCK_ACTUAL).toFixed(3)}</TableCell>
                    {/* <TableCell>{row.PRECIO_PROMEDIO}</TableCell> */}
                    <TableCell>{row.SALDO_VALORIZADO}</TableCell>
                    </TableRow>
                )) : (
                    <TableRow>
                      <TableCell p={10} colSpan={headTable?.length} align="center">
                        No existen resultados en la búsqueda realizada
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
                </Table>
            </TableContainer>
            <TablePagination  
                component="div"        
                count={total || 0}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />           
      </Box>
    );
}

const ModalConfiguracionReporte = memo(({handleOpen, handleClose, filter}) => {
        

    const [ data, handleInputFormChange, reset,setData ] = useForm({ID_TIPO_REPORTE:1, ID_TIPO_AGRUPAMIENTO: 1});
    
    const handleInputChange = ({target}) => {    
        debugger;
        // let nombre = target.name;
        // let valor = target.value;
        setData({...data, [target.name]: target.value});
    }

    const [ tipoReporte, setTipoReporte ] = useState([
        {value: 1, label: 'Reporte Simple'},
        {value: 2, label: 'Reporte para toma de Inventario'}
    ]);

    const [ tipoAgrupamiento, setTipoAgrupamiento ] = useState([
        {value: 1, label: 'Sin Agrupamiento'},
        {value: 2, label: 'Categorías y Subcategorías'}
    ]);

    const searchReportStockProductos = () => {
        if(filter.ID_TIENDA == 0){
            MessageUtil('warning','Mensaje', 'No ha seleccionado una tienda.');
            return;
        }
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_URL_REPORT_STOCK_PRODUCTOS_PDF(),
            queryId: 238,
            params: {...filter,...data},
            fnOk: (resp) => {
                debugger;
                let message = resp?.message;
                if(message !== undefined){
                    const link = document.createElement('a');
                    link.href = resp?.mime + resp?.base64;
                    link.download = resp?.fileName;
                    document.body.appendChild(link);
                    link.click();
                    link.parentNode.removeChild(link);
                } else {
                    let error = JSON.parse(resp);
                    MessageUtil('error','Mensaje', 'Error al descargar Reporte.');                        
                }                              
            }
        });
    };

    return (
        <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="CONFIGURACIÓN DE REPORTE" maxWidth="sm">
            <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Typography variant="subtitle2" gutterBottom  component="div">Selecciona tipo de reporte: </Typography>                   
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={3} alignItems="center">
                        <Controls.RadioComponent list={tipoReporte} name="ID_TIPO_REPORTE" value={data.ID_TIPO_REPORTE || ''} onChange={handleInputChange} row/> 
                    </Stack>                 
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Typography variant="subtitle2" gutterBottom  component="div">Tipo de Agrupamiento: </Typography>                   
                </Grid>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Controls.RadioComponent list={tipoAgrupamiento} name="ID_TIPO_AGRUPAMIENTO" value={data.ID_TIPO_AGRUPAMIENTO || ''} onChange={handleInputChange} row/> 
                    </Stack>                 
                </Grid>
            </Grid>
            <br/>
            <Grid container spacing={2} sx={{ pl: 2 }}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Controls.ButtonComponent title="CANCELAR" className="button-secondary" icon={ICON.BACK} onClick={handleClose}/>
                            <Controls.ButtonComponent title="CONFIRMAR" className="button-principal" icon={ICON.SAVE} onClick={searchReportStockProductos} />
                        </Stack>
                    </React.Fragment>
                </Grid>
            </Grid>
        </Controls.ModalComponent>
    )
})