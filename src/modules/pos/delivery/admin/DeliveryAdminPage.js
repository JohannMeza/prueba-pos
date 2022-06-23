import React, { useState, memo } from 'react';
import { TableCell, Stack, TableRow, Box, Grid, ButtonGroup, Typography } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { DateUtil } from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import CardPedidoComponent from "../../../../framework/components/form/card/CardPedidoComponent";
import FooterComponent from './FooterComponent';
import { useHistory  } from 'react-router-dom';
import { TabContext, TabList, TabPanel } from '@mui/lab';


export const DeliveryAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    const [ tienda, setTiendas] = useState([]);
    const [ areas, setAreas] = useState([]);
    const [ estados, setEstados] = useState([]);
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ ambiente, setAmbiente ] = useState(1);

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
                        data = {list}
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

    const data = [
        {ID: 1, CORRELATIVO: 'N° 00000000001',COLABORADOR: 'Jhon Molina Gonzales', TIEMPO: '0h 59 min', CANTIDAD_PRODUCTO:'00 Prod.',COMENSALES:'002',MONTO:'S/ 000.00', ID_ESTADO:1},
        {ID: 2, CORRELATIVO: 'N° 00000000002',COLABORADOR: 'Luis Espino E.', TIEMPO: '2h 00 min', CANTIDAD_PRODUCTO:'02 Prod.',COMENSALES:'010',MONTO:'S/ 250.00',ID_ESTADO:2},
        {ID: 3, CORRELATIVO: 'N° 00000000003',COLABORADOR: 'Kevin Kevin Kevin', TIEMPO: '0h 30 min', CANTIDAD_PRODUCTO:'03 Prod.',COMENSALES:'001',MONTO:'S/ 105.00',ID_ESTADO:3},
        {ID: 4, CORRELATIVO: 'N° 00000000004',COLABORADOR: 'Gerson Ocrospoma C.', TIEMPO: '0h 00 min', CANTIDAD_PRODUCTO:'06 Prod.',COMENSALES:'000',MONTO:'S/ 90.00',ID_ESTADO:4}
    ]
    

    const _new = () => {
        localStorage.setItem('id', '');
        push(`/almacen/ajuste-diario/ajuste-diario`);
    };

    const update = (id) => {
        localStorage.setItem('id', `${id}`);
        push(`/almacen/ajuste-diario/ajuste-diario/${id}`);
    };


    return (
    <Grid container justifyContent="center" sx={{ padding: "5px", gap: "25px", height: "520px", overflow: "auto" }} className="scrollbar-box">
        { dataPedidos && 
          dataPedidos.map((el, index) => 
            <Grid item xs={12} key={index} sx={{ borderRadius: "15px", boxShadow: "0 4px 4px 0 rgba(0,0,0,.25)", border: "1px solid #ccc" }}>
              <Grid container sx={{ padding: "5px" }} className="color-principal">
                <Grid item xs={6}>
                  <Grid container>
                    <Grid item xs={2} sx={{ display: "flex", justifyContent: "center", alignItems: "center", borderRight: "1px solid #ccc" }}>{el.id}</Grid>
                    <Grid item xs={8} sx={{ padding: "10px" }}>
                      <Box className="color-principal">{el.numero_cuenta}</Box>
                      <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.name}</Box>
                    </Grid>
                    <Grid item xs={2} sx={{ padding: "10px" }}>
                      {/* <Controls.ButtonIconComponent icon={ICON.EDIT} title="Editar" onClick={() => setOpenModalCamareros(true)} /> */}
                    </Grid>
                  </Grid> 
                </Grid> 

                <Grid item xs={6}>
                  <Grid container>
                    <Grid item xs={5} sx={{ padding: "10px" }}>
                      <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.TIMER_OUTLINE}{el.time}</Box>
                      <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.cant_productos}</Box>
                    </Grid>
                    <Grid item xs={3} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                      <Box className="color-principal" sx={{ display: "flex", alignItems: "center", gap: "5px" }}>{ICON.PERSON}{el.cant}</Box>
                    </Grid>
                    <Grid item xs={4} sx={{ display: "flex", padding: "10px", alignItems: "center" }}>
                      <Box className="color-principal">{el.precio}</Box>
                    </Grid>
                  </Grid> 
                </Grid> 
              </Grid>
            </Grid>
          )
        }
    </Grid>
    )
}