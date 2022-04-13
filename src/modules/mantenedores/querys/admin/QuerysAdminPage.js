import React, { useEffect, useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const QuerysAdminPage = () => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm( {descripcion: ''} );
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ list, setList ] = useState([]);

    const searchQuerys = (rowsPerPage, page) => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 4,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage});
                setContext({...context, loader: false});
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchQuerys(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchQuerys(ev?.target?.value, 0);
    }

    useEffect(() => {
        searchQuerys(pagination.rowsPerPage, pagination.page);
    }, []);
    
    return (
        <>
            <Grid container spacing={3} >            
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>                                      
                            <Box >
                                <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent label="Descripción" name="descripcion" onChange={handleInputChange} value={form.descripcion}/>
                                    </Grid>  
                                </Grid>
                            </Box>
                            <br/>  
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Borrar" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchQuerys(pagination.rowsPerPage, pagination.page)} />
                            </Stack>
                        </React.Fragment>
                    </Paper>
                    <br/>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>
                            <TableQuerys 
                                title = "Lista de Querys"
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
        </>
    );
}


const TableQuerys = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow}) => {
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
        { name: 'Id'},
        { name: 'Descripción'},
        { name: 'Tipo de Query'},
        { name: 'Opciones'},
    ];

    const newQuery = () => push(`/mantenedores/querys/querys/new`);
    const updateQuery = (id) => push(`/mantenedores/querys/querys/${id}`);
    
    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newQuery} />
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
                <TableRow key={`table-row-${i}`} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                    <TableCell align="center">{row.id}</TableCell>
                    <TableCell align="center">{row.descripcion}</TableCell>
                    <TableCell align="center">{row.tipo_query}</TableCell>
                    <TableCell align="center">
                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateQuery(row.id)}/>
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