import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { useForm } from '../../../../hooks/useForm';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { DownloadUtil } from '../../../../util/DownloadUtil';

export const SolicitudCompraAdminPage = memo(() => {
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset, setForm ] = useForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: 0, ID_AREA: 0, ID_ESTADO: 0});
    const { DESDE, HASTA, ID_TIENDA, ID_AREA, ID_ESTADO } = form;
    const [ areas, setAreas ] = useState([]);
    const [ tiendas, setTiendas ] = useState([]);
    const [ estados, setEstados ] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

    const handleChange = (e) => {
        const { name, value } = e.target;
        handleInputChange(e);
        if( name == 'ID_TIENDA'){
            loadAreas(value);
        }
    }

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
                if (resp.dataList?.length === 1) {
                    setForm({...form, ID_TIENDA: resp.dataList[0].value})
                }
            }
        });  
    }

    const loadAreas = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 90,
            params: {ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    }

    const loadEstados = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 147,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });
    }

    const searchSolicitudCompra = (rowsPerPage, page) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 150,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
                setLoader(false);
            }
        });
    }

    const downloadReport = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_URL_REPORT_BASE(),
            queryId: 242,
            params: {...form},
            fnOk: (resp) => {
                DownloadUtil.downloadBase64(resp);
            }
        });
    };

    const onChangePage = (ev, page) => {
        searchSolicitudCompra(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchSolicitudCompra(ev?.target?.value, 0);
    }

    useEffect( () => {
        loadTiendas();
        loadEstados();
        searchSolicitudCompra(pagination.rowsPerPage, pagination.page);
    }, [])
    
    return (
        <>
            <Grid container spacing={3} >            
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <Box>
                                <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent type="date" label="Desde" name="DESDE" max={HASTA} onChange={handleInputChange} value={DESDE}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent type="date" label="Hasta" name="HASTA" min={DESDE} onChange={handleInputChange} value={HASTA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} value={ID_TIENDA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Área" list={areas} name="ID_AREA" onChange={handleInputChange} value={ID_AREA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={ID_ESTADO}/>
                                    </Grid>
                                </Grid>
                            </Box>
                            <br/>  
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchSolicitudCompra(pagination.rowsPerPage, 0)} />
                            </Stack>
                    </Paper>
                    <br/>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <TableSolicitudCompra 
                            title = "Lista de Solicitud de Compra"
                            data = {list} 
                            total = {pagination.total} 
                            rowsPerPage = {pagination.rowsPerPage} 
                            page = {pagination.page}
                            onChangePage = {onChangePage}
                            onChangeRow = {onChangeRow}
                            downloadReport = {downloadReport}
                        />
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
});

const TableSolicitudCompra = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, downloadReport}) => {
    const { push } = useHistory();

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
        { name: 'N° SOL. DE COMPRA'},
        { name: 'F. EMISIÓN'},
        { name: 'TIENDA'},
        { name: 'ÁREA'},                 
        { name: 'USUARIO'},
        { name: 'ESTADO'},
        { name: 'ACCIONES'}
    ];

    const newSolicitud = () => push(`/compras/solicitud-compra/solicitud-compra/new`);
    const updateSolicitud = (id) => push(`/compras/solicitud-compra/solicitud-compra/${id}`);

    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={downloadReport} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newSolicitud} />
          </Stack>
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
              {
                (data?.length > 0) ? 
                data.map((row,i) => (
                  <TableRow key={row.ID_SOLICITUD_COMPRA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onDoubleClick={() => updateSolicitud(row.ID_SOLICITUD_COMPRA)}>
                    <TableCell>{row.NRO_SOLICITUD_COMPRA}</TableCell>                  
                    <TableCell>{row.FECHA_EMISION}</TableCell>              
                    <TableCell>{row.TIENDA}</TableCell>
                    <TableCell>{row.AREA}</TableCell>
                    <TableCell>{row.USUARIO}</TableCell>         
                    <TableCell>{row.ESTADO}</TableCell>
                    <TableCell>                    
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                          <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateSolicitud(row.ID_SOLICITUD_COMPRA)}/>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )) :
                <TableRow>
                    <TableCell p={10} colSpan={headTable?.length} align="center">
                      No existen resultados en la búsqueda realizada
                    </TableCell>
                </TableRow>
              }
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
      </Box>
    );
}