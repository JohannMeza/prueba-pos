import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Tab, Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { List_Filtros } from '../../../../constants/combosConstants';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Context } from '../../../../framework/layout/ContainerLayout';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import ModificadoresAdminPage from './ModificadoresAdminPage';
import VariantesAdminPage from './VariantesAdminPage';

export const ProductosAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm( {ID_CATEGORIA: 0, ID_SUB_CATEGORIA: 0, ID_TIPO_PRODUCTO: 0, PRODUCTO: '',  FLG_ESTADO: 1});
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ categorias, setCategorias ] = useState([]);
    const [ subCategorias, setSubCategorias ] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };

    const handleChangeForm = (e) => {
        handleInputChange(e);
        if(e.target.name == 'ID_TIPO_PRODUCTO'){
            cargarCategorias(e.target.value);
        }
        if(e.target.name == 'ID_CATEGORIA'){
            cargarSubCategorias(e.target.value);
        }
    }

    const cargarTipoProducto = () => {
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 105,
          fnOk: (resp) => {
            setTipoProducto(resp.dataList);
          }
      });
    }

    const cargarCategorias = (ID_TIPO_PRODUCTO = 0) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            params: {ID_TIPO_PRODUCTO},
            fnOk: (resp) => {
                setCategorias(resp.dataList);
            }
        });
    }

    const cargarSubCategorias = (ID_CATEGORIA = 0) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 95,
            params: {ID_CATEGORIA},
            fnOk: (resp) => {
                setSubCategorias(resp.dataList);
            }
        });
    }
    const searchProductos = (rowsPerPage, page) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 96,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: { ...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
                setLoader(false);
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchProductos(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchProductos(ev?.target?.value, 0);
    }
    // const cargarTablaWithParams = () => {
    //     setLoader(true);
    //     LoadUtil.loadByQueryId({
    //         url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    //         queryId: 30,
    //         params: {...form},
    //         fnOk: (resp) => {
    //             setListTable(resp.dataList);
    //             setLoader(false);
    //         }
    //     });
    // }

    useEffect(() => {
        cargarTipoProducto();
        searchProductos(pagination.rowsPerPage, pagination.page);
        // cargarCategorias();
        // cargarSubCategorias();
        //cargarTablaWithParams();
    }, []);

    return (
        <>
            <TabContext value={value}>
                <TabList onChange={handleChange}>
                    <Tab label="PRODUCTOS" value="1" />
                    <Tab label="MODIFICADORES" value="2" />
                    <Tab label="VARIANTES" value="3" />
                </TabList>
                <TabPanel value="1">
                    <Grid container spacing={3} >            
                        <Grid item xs={12}>
                            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                <Box>
                                    <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Tipo de Producto" name="ID_TIPO_PRODUCTO" list={tipoProducto} onChange={handleChangeForm} value={form.ID_TIPO_PRODUCTO}/>
                                        </Grid> 
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Categoría" list={categorias} name="ID_CATEGORIA" onChange={handleChangeForm} value={form.ID_CATEGORIA}/>
                                        </Grid> 
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Sub Categoría" list={subCategorias} name="ID_SUB_CATEGORIA" onChange={handleChangeForm} value={form.ID_SUB_CATEGORIA}/>
                                        </Grid> 
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.InputComponent label="Ingrese Produto" name="PRODUCTO" onChange={handleChangeForm} value={form.PRODUCTO} icon={ICON.SEARCH} onEnter={() => searchProductos(pagination.rowsPerPage, 0)}/>
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleChangeForm} value={form.FLG_ESTADO}/>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <br/>  
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                    <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={()=> searchProductos(pagination.rowsPerPage, 0)} />
                                </Stack>   
                            </Paper>
                            <br/>
                            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                                <React.Fragment>
                                    <ProductosTable 
                                        title = "Lista de Productos"
                                        data = {list} 
                                        total = {pagination.total} 
                                        rowsPerPage = {pagination.rowsPerPage} 
                                        page = {pagination.page}
                                        onChangePage = {onChangePage}
                                        onChangeRow = {onChangeRow}
                                    />
                                    {/* <CategoriaTable list={listTable || []} cargarData={cargarTablaWithParams}/> */}
                                </React.Fragment>
                            </Paper>
                        </Grid> 
                    </Grid>
                </TabPanel>
                <TabPanel value="2">
                    <ModificadoresAdminPage />
                </TabPanel>
                <TabPanel value="3">
                    <VariantesAdminPage />
                </TabPanel>
            </TabContext>
        </>
    );
});

const ProductosTable = memo(({title, data, rowsPerPage, page, total, onChangePage, onChangeRow}) => {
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
        { name: 'CODIGO'},
        { name: 'PRODUCTO'},
        { name: 'CATEGORÍA'},
        { name: 'SUB CATEGORÍA'},                 
        { name: 'ESTADO'}
    ];

    const newProducto = () => push(`/almacen/productos/productos/new`);

    const updateProducto = (id) => push(`/almacen/productos/productos/${id}`);

    
    
    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} size="small">
              <TableHead className={"header-table"}>
                <TableRow>
                    {
                        headTable?.map( head => ( <TableCell key={head.name}>{head.name}</TableCell> ))
                    }
                    <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={newProducto}/> </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
              {(data?.length > 0) ? data.map((row,i) => (
                <TableRow key={row.ID_PRODUCTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onDoubleClick={() => updateProducto(row.ID_PRODUCTO)}>
                    <TableCell align='right'>{row.CODIGO_PRODUCTO}</TableCell>                  
                    <TableCell>{row.NOMBRE_PRODUCTO}</TableCell>              
                    <TableCell>{row.CATEGORIA}</TableCell>
                    <TableCell>{row.SUB_CATEGORIA}</TableCell>      
                    <TableCell>{row.ESTADO}</TableCell>    
                    <TableCell>                    
                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                            <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateProducto(row.ID_PRODUCTO)}/>
                        </Stack>
                    </TableCell>
                </TableRow>
              )) :
              <TableRow>
                    <TableCell p={10} colSpan={headTable?.length + 1} align="center">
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
})