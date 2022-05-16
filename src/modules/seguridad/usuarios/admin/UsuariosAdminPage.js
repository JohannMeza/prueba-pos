import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid, Typography} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { List_Filtros } from "../../../../constants/combosConstants";

export const UsuariosAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm({ID_ESTADO:0, NOMBRE: ''});
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    
    const searchUsuarios = (rowsPerPage, page) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 204,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp?.dataList?.length || 0, page, rowsPerPage});
                setLoader(false);
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchUsuarios(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchUsuarios(ev?.target?.value, 0);
    }

    useEffect(() => {
        searchUsuarios(pagination.rowsPerPage, pagination.page);
    }, []);
    
    return (
        <Grid container spacing={2} >
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                 
                        <Grid container spacing={2} sx={{ paddingRight: 2, paddingBottom: 2}}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>                                
                                <Controls.SelectComponent label="Estado" list={List_Filtros.Estados} name="ID_ESTADO" onChange={handleInputChange} value={form.ID_ESTADO}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                                <Controls.InputComponent label="Búsqueda por Nombre" name="NOMBRE" onChange={handleInputChange} value={form.NOMBRE} icon={ICON.SEARCH}/>                            
                            </Grid>
                        </Grid>
                    </Box>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" sx={{ paddingRight: 2, paddingBottom: 2}}>
                        <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.DELETE} onClick={reset} />
                        <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchUsuarios(pagination.rowsPerPage, pagination.page)} />                     
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                    <TableUsuarios
                        title = "Listado de Usuarios"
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
});

const TableUsuarios = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow}) => {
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
        { name: 'CÓDIGO'},
        { name: 'NOMBRE DE USUARIO'},
        { name: 'PERFIL'},
        { name: 'ESTADO'},
        { name: 'ACCIONES'}
    ];

    const _new = () => {
        localStorage.setItem('id', '');
        push(`/seguridad/usuarios/usuarios`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/seguridad/usuarios/usuarios/${id}`);
    };

    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={_new} />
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
                    <TableRow key={row.ID_USUARIO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                    <TableCell align="center">{row.ID_USUARIO}</TableCell>
                    <TableCell align="center">{row.NOMBRE_USUARIO}</TableCell>
                    <TableCell align="center">{row.PERFIL}</TableCell>
                    <TableCell align="center">{row.ESTADO}</TableCell>              
                    <TableCell align="center">                    
                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                            <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => update(row.ID_USUARIO)}/>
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