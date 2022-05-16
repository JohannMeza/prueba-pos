import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const AjusteMensualAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset, setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    const [ tienda, setTiendas] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ estados, setEstados] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
  
    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
                if(resp?.dataList?.length == 1){
                    setData({...form, ID_TIENDA: resp.dataList[0].value});
                    searchAjusteMensual(pagination.rowsPerPage, pagination.page,resp.dataList[0].value);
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
    
    const loadEstados = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 199,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });
    };

    const searchAjusteMensual = (rowsPerPage, page,ID_TIENDA) => {        
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 200,
            IsPaginated: true,
            StartRow: rowsPerPage || 10,
            EndRow: page || 0,
            OrderBy: '',
            params: {...form,ID_TIENDA: (ID_TIENDA || form.ID_TIENDA)},
            fnOk: (resp) => {
                setList(resp.dataList);                
                setPagination({total: resp?.dataList?.length || 0, page, rowsPerPage});
                setLoader(false);
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchAjusteMensual(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchAjusteMensual(ev?.target?.value, 0);
    }

    useEffect(() => {           
        loadTiendas();
        loadEstados();
        searchAjusteMensual();
    }, []);

    useEffect(() => {       
        searchAreabyTienda(form.ID_TIENDA);
    }, [form.ID_TIENDA]);

    return (
        <Grid container spacing={2} >
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                 
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>                                
                                <Controls.SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={handleInputChange} value={form.ID_TIENDA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Controls.InputComponent type="date" label="Desde" name="DESDE" max={form.HASTA} onChange={handleInputChange} value={form.DESDE}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Controls.InputComponent type="date" label="Hasta" name="HASTA" min={form.DESDE} onChange={handleInputChange} value={form.HASTA}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Controls.SelectComponent label="Área" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputChange} value={form.ID_TIENDA_AREA_ALMACEN}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Controls.SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={form.ID_ESTADO}/>
                            </Grid>
                        </Grid>
                    </Box>
                    <br/>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.DELETE} onClick={reset} />
                        <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchAjusteMensual(pagination.rowsPerPage, pagination.page)} />                     
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                    <TableAjusteDiario
                        title = "Ajuste Mensual"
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
            </Grid>
        </Grid>
                   
       
    );
});

const TableAjusteDiario = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, filter}) => {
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
        { name: 'NUMERACIÓN'},
        { name: 'ÁREA'},
        { name: 'FECHA'},
        { name: 'USUARIO'},
        { name: 'ESTADO'},
        { name: 'ACCIONES'}
    ];

    const _new = () => {
        localStorage.setItem('id', '');
        push(`/almacen/ajuste-mensual/ajuste-mensual`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/almacen/ajuste-mensual/ajuste-mensual/${id}`);
    };

    const searchReportAjusteMensual = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_URL_REPORT_BASE(),
            queryId: 223,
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
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">          
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={searchReportAjusteMensual} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={_new} />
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
                {(data?.length > 0) ? data.map((row,i) => (
                    <TableRow key={row.ID_ORDEN_AJUSTE_MENSUAL} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onClick={() => update(row.ID_ORDEN_AJUSTE_MENSUAL)}>
                    <TableCell>{row.CORRELATIVO}</TableCell>
                    <TableCell>{row.AREA}</TableCell>
                    <TableCell>{row.FECHA_PROCESADO}</TableCell>
                    <TableCell>{row.RESPONSABLE}</TableCell>
                    <TableCell>{row.ESTADO}</TableCell>
                    <TableCell align="center">                    
                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                            <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => update(row.ID_ORDEN_AJUSTE_MENSUAL)}/>                      
                        </Stack>
                    </TableCell>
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