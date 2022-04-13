import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom'
import { Context } from '../../../../framework/layout/ContainerLayout';
import { useForm } from '../../../../hooks/useForm';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const PorcionamientoAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: 0, ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 0, ID_PRODUCTO: 0 });
    const { DESDE, HASTA, ID_TIENDA, ID_TIENDA_AREA_ALMACEN, ID_ESTADO, ID_PRODUCTO } = form; 

    const [ tiendas, setTiendas ] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ estados, setEstados] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });
    }

    const loadAreas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 90,
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });
    }

    const loadProductos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 143,
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });
    }

    const loadEstados = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 177,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });
    }

    const searchPorcionamiento = (rowsPerPage, page) => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 178,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
                setContext({...context, loader: false});
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchPorcionamiento(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchPorcionamiento(ev?.target?.value, 0);
    }


    useEffect(() => {      
        loadTiendas();
        loadAreas();
        loadProductos();
        loadEstados();
        searchPorcionamiento(pagination.rowsPerPage, pagination.page)
    }, []);
    
    return (
        <Grid container spacing={3} >  
            <Grid item xs={12}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                    <React.Fragment>                                      
                        <Box>
                            <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} value={ID_TIENDA}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.InputComponent type="date" label="Desde" name="DESDE" onChange={handleInputChange} value={DESDE}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.InputComponent type="date" label="Hasta" name="HASTA" onChange={handleInputChange} value={HASTA}/>
                                </Grid>  
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.SelectComponent label="Áreas" list={areas} name="ID_TIENDA_AREA_ALMACEN" onChange={handleInputChange} value={ID_TIENDA_AREA_ALMACEN}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.SearchComponent label='Ingresa Artículo' name="ID_PRODUCTO" list={productos || []} onChange={handleInputChange} value={ID_PRODUCTO}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                    <Controls.SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={ID_ESTADO}/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/>  
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                            <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchPorcionamiento(pagination.rowsPerPage, pagination.page)} />
                        </Stack>
                    </React.Fragment>
                </Paper>
                <br/>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <TablePorcionamiento 
                                title = "Lista de Porcionamiento"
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
})

const TablePorcionamiento = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow}) => {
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
        { name: 'PRODUCTO'},
        { name: 'ÁREA'},                
        { name: 'FECHA'},
        { name: 'ESTADO'}, 
        { name: 'ACCIONES'}
    ];

    const newPOR = () => push(`/almacen/porcionamiento/porcionamiento/new`);
    const updatePOR = (id) => push(`/almacen/porcionamiento/porcionamiento/${id}`);
    
    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newPOR} />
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
                <TableRow key={row.ID_PORCIONAMIENTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                  <TableCell align="center">{row.CORRELATIVO}</TableCell>                  
                  <TableCell align="center">{row.PRODUCTO}</TableCell>              
                  <TableCell align="center">{row.AREA}</TableCell>
                  <TableCell align="center">{row.FECHA}</TableCell>      
                  <TableCell align="center">{row.ESTADO}</TableCell>    
                  <TableCell align="center">                    
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updatePOR(row.ID_PORCIONAMIENTO)}/>
                        <Controls.ButtonIconComponent title="Imprimir" icon={ICON.PRINT} onClick={() => {}}/>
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
