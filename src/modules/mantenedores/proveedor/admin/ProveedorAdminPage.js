import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Paper, Box, Stack, Grid} from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { List_Filtros } from '../../../../constants/combosConstants';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import Controls from '../../../../framework/components/Controls';

export const ProveedorAdminPage = memo(() => {
    const { setLoader } = useContext(Context);
    const [ data, handleInputChange, reset, setData ] = useForm({ID_PROVEEDOR: 0, ESTADO: 0});
    const { ID_PROVEEDOR, ESTADO } = data;
    
    const [ list, setList ] = useState([]);
    const [ proveedores, setProveedores ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

    const loadProveedores = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 104,
            fnOk: (resp) => {
                setProveedores(resp.dataList);
            }
        });
    }

    const searchProveedores = (rowsPerPage, page) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 59,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...data},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
                setLoader(false);
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchProveedores(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchProveedores(ev?.target?.value, 0);
    }

    useEffect(() => {
        loadProveedores();
        searchProveedores(pagination.rowsPerPage, pagination.page);
    }, []);
    
    return (
        <Grid container spacing={2}>            
            <Grid item xs={12}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>                                      
                        <Box >
                            <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <Controls.SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={ESTADO}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <Controls.SearchComponent label="Proveedor" name="ID_PROVEEDOR" list={proveedores} onChange={handleInputChange} value={ID_PROVEEDOR}/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/>  
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                            <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchProveedores(pagination.rowsPerPage, 0)} />
                        </Stack>
                    </React.Fragment>
                </Paper>
                <br/>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <TableProveedor 
                        title = "Listado de Proveedores"
                        data = {list} 
                        total = {pagination.total} 
                        rowsPerPage = {pagination.rowsPerPage} 
                        page = {pagination.page}
                        onChangePage = {onChangePage}
                        onChangeRow = {onChangeRow}
                    />
                </Paper>
            </Grid>
        </Grid>
    );
})


const TableProveedor = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow}) => {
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

    const newProveedor = () => push(`/mantenedores/proveedor/proveedor/new`);
    const updateProveedor = (id) => push(`/mantenedores/proveedor/proveedor/${id}`);

    const headTable = [      
        { name: 'CÓDIGO'},
        { name: 'RAZÓN SOCIAL'},
        { name: 'RUC'},
        { name: 'ESTADO'},
        { name: 'Opciones'},
    ];

    return (
        <Box sx={{ width: '100%' }}>  
            <Controls.Title>{title}</Controls.Title>
                <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
                    <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
                    <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newProveedor} />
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
                        <TableRow key={row.ID_PROVEEDOR} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onDoubleClick={() => updateProveedor(row.ID_PROVEEDOR)}>
                            <TableCell>{row.CODIGO}</TableCell>                  
                            <TableCell>{row.RAZON_SOCIAL}</TableCell>              
                            <TableCell>{row.RUC}</TableCell>
                            <TableCell>{row.ESTADO}</TableCell>
                            <TableCell>                    
                                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                                    <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateProveedor(row.ID_PROVEEDOR)}/>
                                </Stack>
                            </TableCell>
                        </TableRow>
                        )) : <></>}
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