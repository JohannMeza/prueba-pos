import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { useForm } from '../../../../hooks/useForm';
import { EnvConstants } from '../../../../EnvConstants';
import { DateUtil } from '../../../../util/DateUtil';
import { MessageUtil } from '../../../../util/MessageUtil';

export const OrdenCompraAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm({DESDE: DateUtil.getFirstDate ,HASTA: DateUtil.getDateFormat(0), ID_TIENDA: 0, ID_PROVEEDOR: 0, ID_ESTADO: 0, ID_DOCUMENTO_COMPRA: 0 });
    const { DESDE, HASTA, ID_TIENDA, ID_PROVEEDOR, ID_ESTADO, ID_DOCUMENTO_COMPRA } = form;
    const [ tiendas, setTiendas ] = useState([]);
    const [ proveedores, setProveedores ] = useState([]);
    const [ estados, setEstados ] = useState([]);
    const [ documentos, setDocumentos ] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ checkAll, setCheckAll ] = useState(false);

    const handleChangeCheckAll = (e) => {
        const { checked } = e?.target;
        let new_list = [...list];
        new_list.map( x => {
            x.CHECK_ORDEN = checked;
        })
        setCheckAll(checked);
        setList(new_list);
    }

    const handleChangeCheck = (e, index) => {
        const { name, checked } = e?.target;
        let new_list = [...list];
        new_list[index][name] = checked;
        setList(new_list);
    };

    const loadTiendas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });  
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

    const loadEstados = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 160,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });
    }

    const loadDocumentoCompra = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 153,
            fnOk: (resp) => {
                setDocumentos(resp.dataList);
            }
        });
    }

    const searchOrdenCompra = (rowsPerPage, page) => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 161,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp.total, page, rowsPerPage})
                setCheckAll(false);
                setContext({...context, loader: false});
            }
        });
    }

    const onChangePage = (ev, page) => {
        searchOrdenCompra(pagination.rowsPerPage, page);
    }

    const onChangeRow = (ev) => {
        searchOrdenCompra(ev?.target?.value, 0);
    }

    const sendMail = () => {
        let send_check = list.filter(x => x.CHECK_ORDEN == true);
        if(send_check.length == 0 ){
            return MessageUtil('warning', 'Alerta!', 'Debe Seleccionar las Ordenes a Enviar');
        }
        // let recipient = "proveeedor@gmail.com";
        // window.location.href = "mailto:" + recipient + "?subject=Mail to " + recipient;
        alert('en construccion');
    }

    useEffect(() => {
        loadTiendas();
        loadProveedores();
        loadEstados();
        loadDocumentoCompra();
        searchOrdenCompra(pagination.rowsPerPage, pagination.page);
    }, [])

    return (
        <>
            <Grid container spacing={3} >            
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>                                      
                            <Box>
                                <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent type="date" label="Desde" name="DESDE" onChange={handleInputChange} value={DESDE}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.InputComponent type="date" label="Hasta" name="HASTA" onChange={handleInputChange} value={HASTA}/>
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tienda" list={tiendas} name="ID_TIENDA" onChange={handleInputChange} value={ID_TIENDA}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SearchComponent label="Proveedor" list={proveedores} name="ID_PROVEEDOR" onChange={handleInputChange} value={ID_PROVEEDOR}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Estado" list={estados} name="ESTADO" onChange={handleInputChange} value={ID_ESTADO}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                        <Controls.SelectComponent label="Tipo de Orden" list={documentos} name="ID_DOCUMENTO_COMPRA" onChange={handleInputChange} value={ID_DOCUMENTO_COMPRA}/>
                                    </Grid>
                                </Grid>
                            </Box>
                            <br/>  
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={() => searchOrdenCompra(pagination.rowsPerPage, pagination.page)} />
                            </Stack>
                        </React.Fragment>
                    </Paper>
                    <br/>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>
                            <TableOrdenCompra 
                                title = "Lista de Orden de Compra"
                                data = {list} 
                                total = {pagination.total} 
                                rowsPerPage = {pagination.rowsPerPage} 
                                page = {pagination.page}
                                onChangePage = {onChangePage}
                                onChangeRow = {onChangeRow}
                                onCheckAll = {handleChangeCheckAll}
                                checkAll = {checkAll}
                                onChangeCheck = {handleChangeCheck}
                            />
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Enviar" className="button-primary" icon={ICON.SEND} onClick={sendMail}/>
                            </Stack>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
})

const TableOrdenCompra = ({title, data, rowsPerPage, page, total, onChangePage, onChangeRow, onCheckAll, checkAll, onChangeCheck}) => {
    const { push } = useHistory();

    const handleInputTableChange = (e, index) => {
        
        if(onChangeCheck){
            onChangeCheck(e, index);
        }
    };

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

    const handleChangeCheckAll = (e) => {
        if(onCheckAll){
            onCheckAll(e);
        }
    }


    const headTable = [  
        { name: 'N° ORDEN DE COMPRA'},
        { name: 'F. EMISIÓN'},
        { name: 'TIENDA'},
        { name: 'PROVEEDOR'},                 
        { name: 'USUARIO'},
        { name: 'ESTADO'},
        { name: 'TIPO DE ORDEN'},
        { name: 'ACCIONES'}
    ];

    const newOC = () => push(`/compras/orden-compra/orden-compra/new`);
    const updateOC = (id) => push(`/compras/orden-compra/orden-compra/${id}`);
    
    return (
      <Box sx={{ width: '100%' }}>  
          <Controls.Title>{title}</Controls.Title>
          <Stack spacing={2} direction="row" justifyContent="right" alignItems="right">
            <Controls.ButtonComponent title="DESCARGAR" className={"button-secondary"} icon={ICON.FILE_DOWNLOAD} onClick={() => {}} />
            <Controls.ButtonComponent title="NUEVO" className="button-blue" icon={ICON.ADD} onClick={newOC} />
          </Stack>
          <br/>     
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} size="small">
              <TableHead className={"header-table"}>
                <TableRow>
                    <TableCell align="center"> Todos <Controls.CheckComponent checked={checkAll || false} name="checkAll" onChange={handleChangeCheckAll}/> </TableCell>
                    {
                        headTable?.map( head => ( <TableCell align="center" key={head.name}>{head.name}</TableCell> ))
                    }
                </TableRow>
              </TableHead>
              <TableBody>
              {(data?.length > 0) ? data.map((row,i) => (
                <TableRow key={row.ID_ORDEN_COMPRA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} >
                  <TableCell align="center"><Controls.CheckComponent checked={row.CHECK_ORDEN || false} name="CHECK_ORDEN" onChange={(e) => handleInputTableChange(e,i)}/> </TableCell>             
                  <TableCell align="center">{row.NRO_ORDEN_COMPRA}</TableCell>                  
                  <TableCell align="center">{row.FECHA_EMISION}</TableCell>              
                  <TableCell align="center">{row.TIENDA}</TableCell>
                  <TableCell align="center">{row.PROVEEDOR}</TableCell>
                  <TableCell align="center">{row.USUARIO}</TableCell>         
                  <TableCell align="center">{row.ESTADO}</TableCell>    
                  <TableCell align="center">{row.TIPO_ORDEN}</TableCell>
                  <TableCell align="center">                    
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateOC(row.ID_ORDEN_COMPRA)}/>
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