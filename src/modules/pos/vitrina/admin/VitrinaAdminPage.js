import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid,
    ButtonGroup, Typography } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import { MessageUtil } from '../../../../util/MessageUtil';
import FooterComponent from './FooterComponent';

export const VitrinaAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIPO_LISTADO:1, ID_TIPO_FILTRO: 1, DESCRIPCION: ''});
    const [ tienda, setTiendas] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ estados, setEstados] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pedido, setPedidos] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ ambiente, setAmbiente ] = useState(1);
    const { push } = useHistory();

    const searchPedidos = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 352,
            params: {...form},
            fnOk: (resp) => {               
                console.log(resp) 
                setPedidos(resp.dataList);
                setLoader(false);
            }
        });
    };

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
    
    const loadEstados = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 191,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });
    };

    const searchAjusteDiario = (rowsPerPage, page) => {    
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 190,
            IsPaginated: true,
            StartRow: rowsPerPage,
            EndRow: page,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setPagination({total: resp?.dataList?.length || 0, page, rowsPerPage});           
            }
        });
    };

    useEffect(() => {           
        loadTiendas();
        loadEstados();
        searchAjusteDiario(pagination.rowsPerPage, pagination.page);
    }, []);

    useEffect(() => {       
        searchAreabyTienda(form.ID_TIENDA);
    }, [form.ID_TIENDA]);

    useEffect(() => {   
        searchPedidos();
    }, [form.ID_TIPO_LISTADO]);

    const tomaPedido = () => {
        localStorage.setItem('id', '');
        push(`/pos/vitrina/vitrina-toma-pedido`);
        // push(`/pos/vitrina/toma-pedido`);
    };

    const footerBar = 
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
        <Box sx={{width: '85%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => searchAjusteDiario(pagination.rowsPerPage, pagination.page)}
                > 
                    <Typography sx={{marginTop: '5px'}}> PROGRAMAR </Typography> 
                </Box> 
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}
                > 
                    <Typography sx={{marginTop: '5px'}}> UNIR CUENTA </Typography> 
                </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}> 
                    <Typography sx={{marginTop: '5px'}}> TRANSFERIR P. </Typography> 
                </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}> 
                    <Typography sx={{marginTop: '5px'}}> SEPARACION </Typography> 
                </Box>
            </Stack>
        </Box>
        <Box sx={{width: '15%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1}}>
                <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center'}}
                onClick={tomaPedido}> 
                    <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> 
                </Box>
            </Stack>
        </Box>
    </Stack>;


    return (
        <IndexLayout footerBar={<FooterComponent />}>
            <Grid container spacing={2} >
            {/* sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} */}
                <Grid item xs={12} >
                    <Box>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >                                
                                <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                                        <Controls.ButtonComponent title="PEDIDOS" className={(ambiente == 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => setAmbiente(1)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="SALÓN" className={(ambiente == 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => setAmbiente(2)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="DIFERIDOS" className={(ambiente == 3 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => setAmbiente(3)}/>
                                    </Grid>
                                </ButtonGroup>
                            </Grid>                                                                                  
                            <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                <Controls.SelectComponent className="css-bg-white" label="" list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" primaryItem="ORDENAR POR..." onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                                <Controls.InputSearchComponent label="Ingresa Texto de Búsqueda" name="TEXTO_BUSQUEDA" onChange={handleInputChange} value={form.TEXTO_BUSQUEDA} icon={ICON.SEARCH}/>
                            </Grid>
                        </Grid>
                    </Box>
                </Grid>

                <Grid item xs={12}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="left">
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Stack direction="row" spacing={1}>
                                <Typography variant="subtitle2" gutterBottom  component="div">00</Typography>
                                <Typography variant="subtitle2" gutterBottom  component="div">Pedidos Ingresados</Typography>
                            </Stack>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Stack direction="row" spacing={1}>
                                <Typography variant="subtitle2" className='button-light-blue' gutterBottom  component="div">00</Typography>
                                <Typography variant="subtitle2" gutterBottom  component="div">Status 1</Typography>
                            </Stack>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Stack direction="row" spacing={1}>
                                <Typography variant="subtitle2" className='button-light-blue' gutterBottom  component="div">00</Typography>
                                <Typography variant="subtitle2" gutterBottom  component="div">Status 2</Typography>
                            </Stack>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Stack direction="row" spacing={1}>
                                <Typography variant="subtitle2" className='button-light-blue' gutterBottom  component="div">00</Typography>
                                <Typography variant="subtitle2" gutterBottom  component="div">Status 3</Typography>
                            </Stack>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Stack direction="row" spacing={1}>
                                <Typography variant="subtitle2" className='button-light-blue' gutterBottom  component="div">00</Typography>
                                <Typography variant="subtitle2" gutterBottom  component="div">Status 4</Typography>
                            </Stack>
                        </Grid>
                    </Stack>
                </Grid>

                <Grid item xs={12}>
                <TableListaPedidos                
                    title = "Ajuste Diario"
                    data = {pedido}
                />
                </Grid>
            </Grid>
        </IndexLayout>
    );
});

const TableListaPedidos = ({title, rowsPerPage, page, total, onChangePage, onChangeRow, filter, data}) => {
    const { push } = useHistory();

    const _new = () => {
        localStorage.setItem('id', '');
        push(`/almacen/ajuste-diario/ajuste-diario`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
    };

    const dirigirPedidos = (row) => {
        if (row.ID_ESTADO === 5) {
            push(`/pos/vitrina/vitrina-pagos-pedido/${row.ID_PEDIDO}`);
        }  else {
            push(`/pos/vitrina/vitrina-toma-pedido/${row.ID_PEDIDO}`);
        }
    }


    return (
      <Box sx={{ width: '100%', overflow: "auto", height: "520px" }} className="scrollbar-box">
        {(data?.length > 0) ? data.map((row,i) => (
            <Box sx={{ padding: "5px",paddingBottom: 1}} key={i} onClick={() => dirigirPedidos(row)}>
                <CardPedidoComponent idx={i} row={row}/>
            </Box>                                       
        )) : (
            <TableContainer>
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell p={10} colSpan={12} align="center">
                            No existen resultados en la búsqueda realizada
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            )}
      </Box>
    );
}