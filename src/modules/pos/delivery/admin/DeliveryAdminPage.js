import React, { useEffect,useState,useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Table, TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography, TableContainer, TableBody } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import FooterComponent from './FooterComponent';

export const DeliveryAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIPO_LISTADO:1, ID_TIPO_FILTRO: 1, DESCRIPCION: ''});
    const [ list, setList ] = useState([]);
    const [ pedido, setPedidos] = useState([]);

    const changeTipoListado = (ID_TIPO_LISTADO) => {
        setData({...form, ID_TIPO_LISTADO: ID_TIPO_LISTADO});
    }; 

    const searchPedidos = () => {
        
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 352,
            params: {...form},
            fnOk: (resp) => {                
                setPedidos(resp.dataList);
                setLoader(false);
            }
        });
    };

    useEffect(() => {           
        searchPedidos();
    }, []);

    useEffect(() => {       
        searchPedidos();
    }, [form.ID_TIPO_LISTADO]);

    return (
        <IndexLayout footerBar={<FooterComponent />}>
            <Grid container spacing={2}>
            {/* sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} */}
                <Grid item xs={12}>
                    <Box>
                        <Grid container spacing={1}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >                                
                                <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ width: '100%',textAlign: 'center',display: 'flex',flexDirection: 'row',}}>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                                        <Controls.ButtonComponent title="PEDIDOS" className={(form.ID_TIPO_LISTADO == 1 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(1)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="SALÓN" className={(form.ID_TIPO_LISTADO == 2 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(2)}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
                                        <Controls.ButtonComponent title="DIFERIDOS" className={(form.ID_TIPO_LISTADO == 3 ? "button-secondary" : "button-light-blue")} size={"medium"} sx={{ width: '100%'}}
                                        onClick={() => changeTipoListado(3)}/>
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
                    <Stack direction="row" spacing={2} alignItems="center" className="color-principal" sx={{ padding: "0 20px" }}>
                        <Box>000 pedidos ingresos</Box>
                        <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
                            <Box>Status 01</Box>
                        </Box>
                        <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
                            <Box>Status 02</Box>
                        </Box>
                        <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
                            <Box>Status 03</Box>
                        </Box>
                        <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <Box sx={{ p: 1 }} className="css-bg-celeste">00</Box>
                            <Box>Status 04</Box>
                        </Box>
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

const dataPedidos = [
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
  { id: "001", numero_cuenta: "Nº 00000000000", name: "Camarero’s name", time: "05 min", cant_productos: "14 productos", cant: "04", precio: "S/. 140.00" },
]

const TableListaPedidos = ({title, rowsPerPage, page, total, onChangePage, onChangeRow, filter, data}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);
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
            push(`/pos/delivery/delivery-pagos-pedido/${row.ID_PEDIDO}`);
        }  else if (row.ID_ESTADO === 7) {
            push(`/pos/delivery/delivery-pedido-anulado/${row.ID_PEDIDO}`);
        } else {
            push(`/pos/delivery/delivery-toma-pedido/${row.ID_PEDIDO}`);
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
    )
}