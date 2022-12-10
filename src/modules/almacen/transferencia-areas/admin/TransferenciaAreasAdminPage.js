import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom'
import { Button, Paper, Box, Stack, Grid  } from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import TableAdminTransferenciaAreas from './TableAdminTransferenciaAreas';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import {List_Filtros} from '../../../../constants/combosConstants';
import {FilterList,DeleteSweep} from '@mui/icons-material';
import {DateUtil} from '../../../../util/DateUtil';

export const TransferenciaAreasAdminPage = () => {
    const { push } = useHistory()
    const [form, handleInputChange, reset] = useForm({ID_TIENDA: null,DESDE: DateUtil.getDateFormat(30) ,HASTA: DateUtil.getDateFormat(0),ID_TIENDA_AREA_ALMACEN_ORIGEN: null,ID_TIENDA_AREA_ALMACEN_DESTINO: null,ID_ESTADO: 0});
    const [listTable, setListTable] = useState([]);
    const [areas, setAreas] = useState([]);
    const [tienda, setTiendas] = useState([]);
    const [estados, setEstados] = useState([]);    
    const [pagination, setPagination] = useState( { StartRow: 10, EndRow: 0, Total: 0 } );
    
    const searchTransferAreas = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 157,
            IsPaginated: true,
            EndRow: pagination.EndRow,
            StartRow: pagination.StartRow,
            OrderBy: '',
            params: {...form},
            fnOk: (resp) => {
                setListTable(resp.dataList);
                setPagination({...pagination,Total: resp.total})
            }
        });
    }

    const searchAreabyTienda = (ID_TIENDA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 152,
            params: {ID_TIENDA:ID_TIENDA},
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });       
    };

    const changeTienda = ({ target }) => {
        handleInputChange({ target });
        searchAreabyTienda(target.value);
    }

    useEffect(() => {       

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 182,
            fnOk: (resp) => {
                setEstados(resp.dataList);
            }
        });

        searchTransferAreas();

    }, []);
    
    const headTable = [      
        { name: 'NUMERACIÓN'},
        { name: 'ÁREA ORIGEN'},
        { name: 'FECHA PROCESO'},
        { name: 'ÁREA DESTINO'},
        { name: 'ESTADO'},
        { name: 'ACCIONES'}
    ];

    return (
        <Grid container spacing={3}>            
            <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                <React.Fragment>                                      
                    <Box >
                        <Title>Filtros de Búsqueda</Title>                                                 
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <SelectComponent label="Tienda" list={tienda} name="ID_TIENDA" onChange={changeTienda} value={form.ID_TIENDA}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <InputComponent type="date" label="Desde" name="DESDE" onChange={handleInputChange} value={form.DESDE}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <InputComponent type="date" label="Hasta" name="HASTA" onChange={handleInputChange} value={form.HASTA}/>
                            </Grid>  
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <SelectComponent label="Área Origen" list={areas} name="ID_TIENDA_AREA_ALMACEN_ORIGEN" onChange={handleInputChange} value={form.ID_TIENDA_AREA_ALMACEN_ORIGEN}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <SelectComponent label="Área Destino" list={areas} name="ID_TIENDA_AREA_ALMACEN_DESTINO" onChange={handleInputChange} value={form.ID_TIENDA_AREA_ALMACEN_DESTINO}/>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={2}>
                                <SelectComponent label="Estado" list={estados} name="ID_ESTADO" onChange={handleInputChange} value={form.ID_ESTADO}/>
                            </Grid>
                        </Grid>
                    </Box>
                    <br/>  
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                        <Button variant="contained" className={"button-secondary"} startIcon={<DeleteSweep/>} onClick={reset} > Borrar Selección </Button>
                        <Button variant="contained" className={"button-principal"} startIcon={<FilterList/>} onClick={searchTransferAreas}> Filtrar </Button>
                    </Stack>
                </React.Fragment>
            </Paper>
            <br/>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <React.Fragment>
                <TableAdminTransferenciaAreas 
                    columns={headTable} 
                    data={listTable} 
                    title="Transferencia entre Áreas" 
                    total={pagination.Total} 
                    startRow={pagination.StartRow} 
                    endRow={pagination.EndRow}
                    filter={form}
                    onChangePage={(ev,page) => {
                        LoadUtil.loadByQueryId({
                            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
                            queryId: 157,
                            IsPaginated: true,
                            EndRow: page,
                            StartRow: 10,
                            OrderBy: '1',
                            params: {...form},
                            fnOk: (resp) => {
                                setListTable(resp.dataList);
                                setPagination({Total: resp.total})
                            }
                        });                        
                        setPagination({EndRow: page});
                    }}                          
                />
                </React.Fragment>
            </Paper>
            </Grid>
        </Grid>
                   
       
    );
}
