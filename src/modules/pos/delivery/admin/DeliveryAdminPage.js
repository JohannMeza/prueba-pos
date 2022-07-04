import React, { useEffect,useState,useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography } from '@mui/material';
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

const TableListaPedidos = ({title, rowsPerPage, page, total, onChangePage, onChangeRow, filter}) => {
    const { push } = useHistory();
    const { setLoader } = useContext(Context);

    const getPedidos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 0,
            params: {},
            fnOk: (resp) => {
              setLoader(false)
            //   MessageUtil("success", "En hora buena!!", resp.message)
            //   push(`/pos/delivery/delivery-toma-pedido/${resp.dataObject.ID_PEDIDO}`)
            }
        });  
    }


    const data = [
        {ID: 1, CORRELATIVO: 'N° 00000000001',COLABORADOR: 'Jhon Molina Gonzales', TIEMPO: '0h 59 min', CANTIDAD_PRODUCTO:'00 Prod.',COMENSALES:'002',MONTO:'S/ 000.00', ID_ESTADO:1},
        {ID: 2, CORRELATIVO: 'N° 00000000002',COLABORADOR: 'Luis Espino E.', TIEMPO: '2h 00 min', CANTIDAD_PRODUCTO:'02 Prod.',COMENSALES:'010',MONTO:'S/ 250.00',ID_ESTADO:2},
        {ID: 3, CORRELATIVO: 'N° 00000000003',COLABORADOR: 'Kevin Kevin Kevin', TIEMPO: '0h 30 min', CANTIDAD_PRODUCTO:'03 Prod.',COMENSALES:'001',MONTO:'S/ 105.00',ID_ESTADO:3},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4},
    ]

    const _new = () => {
        localStorage.setItem('id', '');
        push(`/almacen/ajuste-diario/ajuste-diario`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
    };

    useEffect(() => {
        getPedidos()
    }, [])

    return (
        <Box sx={{ width: '100%', overflow: "auto", height: "520px" }} className="scrollbar-box">
        {(data?.length > 0) ? data.map((row,i) => (
            <Box sx={{ padding: "5px",paddingBottom: 1}} key={i}>
                <CardPedidoComponent idx={i} row={row}/>
            </Box>                                       
        )) : (
            <TableRow>
                <TableCell p={10} colSpan={12} align="center">
                No existen resultados en la búsqueda realizada
                </TableCell>
            </TableRow>
            )}
        </Box>
    )
}