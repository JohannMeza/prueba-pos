import React, { useEffect, useState, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Paper, Box, Stack, Grid} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import { List_Filtros } from '../../../../constants/combosConstants';
import { ButtonComponent, ButtonIconComponent } from '../../../../framework/components/form/button/ButtonComponent';
import { SearchComponent } from '../../../../framework/components/form/search/SearchComponent';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const ProveedorAdminPage = () => {
    const [ data, handleInputChange, reset, setData ] = useForm({PROVEEDOR: { value: 0, label: 'Seleccione'}, ESTADO: 0});
    const { PROVEEDOR, ESTADO } = data;
    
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
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 59,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...data, ID_PROVEEDOR: PROVEEDOR.value},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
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
                            <Title>Filtros de Búsqueda</Title>                                                 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={ESTADO}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
                                    <SearchComponent label="Proveedor" name="PROVEEDOR" list={proveedores} onChange={(ev, newValues) => setData(data, "PROVEEDOR", newValues)} value={PROVEEDOR}/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/>  
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                            <ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchProveedores(pagination.rowsPerPage, pagination.page)} />
                        </Stack>
                    </React.Fragment>
                </Paper>
                <br/>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <TableProveedor 
                            title = "Listado de Proveedores"
                            data = {list} 
                            total = {pagination.total} 
                            rowsPerPage = {pagination.rowsPerPage} 
                            page = {pagination.page}
                            onChangePage = {onChangePage}
                            onChangeRow = {onChangeRow}
                        />
                    </React.Fragment>
                </Paper>
            </Grid>
        </Grid>
    );
}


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
            <Title>{title}</Title>
                <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
                    <ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
                    <ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newProveedor} />
                </Stack>
            <br/>     
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} size="small">
                    <TableHead className={"header-table"}>
                        <TableRow>
                            {
                                headTable?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                            }
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(data?.length > 0) ? data.map((row,i) => (
                        <TableRow key={row.ID_PROVEEDOR} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                            <TableCell align="center">{row.CODIGO}</TableCell>                  
                            <TableCell align="center">{row.RAZON_SOCIAL}</TableCell>              
                            <TableCell align="center">{row.RUC}</TableCell>
                            <TableCell align="center">{row.ESTADO}</TableCell>
                            <TableCell align="center">                    
                                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                                    <ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateProveedor(row.ID_PROVEEDOR)}/>
                                    <ButtonIconComponent title="Imprimir" icon={ICON.PRINT} onClick={() => {}}/>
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