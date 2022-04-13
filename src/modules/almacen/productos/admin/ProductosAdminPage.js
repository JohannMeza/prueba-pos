import React, { useEffect, useState, useContext } from 'react';
import { Button, Paper, Box, Grid, Stack, Tab } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { FamiliaTable } from './FamiliaTable';
import { List_Filtros } from '../../../../constants/combosConstants';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Context } from '../../../../framework/layout/ContainerLayout';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';

export const ProductosAdminPage = (props) => {
    const [ form, handleInputChange, reset ] = useForm( {ID_FAMILIA: '', ID_TIPO_PRODUCTO: '', PRODUCTO: '',  FLG_ESTADO: 1});
    const [ tipoProducto, setTipoProducto ] = useState([]);
    const [ listTable, setListTable ] = useState([]);
    const [ familias, setFamilias ] = useState([]);
    const [ subFamilias, setSubFamilias ] = useState([]);
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ context, setContext ] = useContext(Context);

    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };

    const cargarTipoProducto = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 105,
            fnOk: (resp) => {
              setTipoProducto(resp.dataList);
            }
        });
      }

    const cargarFamilias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            fnOk: (resp) => {
                setFamilias(resp.dataList);
            }
        });
    }

    // const cargarSubFamilias = () => {
    //     LoadUtil.loadByQueryId({
    //         url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
    //         queryId: 95,
    //         fnOk: (resp) => {
    //             setSubFamilias(resp.dataList);
    //         }
    //     });
    // }
    
    const cargarTablaWithParams = () => {
        setContext({...context, loader: true});
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 30,
            params: {...form},
            fnOk: (resp) => {
                setListTable(resp.dataList);
                setContext({...context, loader: false});
            }
        });
    }

    useEffect(() => {
        cargarTipoProducto();
        cargarFamilias();
        cargarTablaWithParams();
    }, []);

    return (
        <>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={handleChange} aria-label="lab API tabs example">
                        <Tab label="PRODUCTOS ALMACÉN" value="1" />
                        <Tab label="RECETA PROPIEDAD" value="2" />
                        <Tab label="COMBINACIONES" value="3" />
                    </TabList>
                    </Box>
                    <TabPanel value="1">
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                            <React.Fragment>
                                <Box >
                                    <Controls.Title>Filtros de Búsqueda</Controls.Title>
                                    <br/>    
                                    <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12, xl: 12, xxl: 12 }}>
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Tipo de Producto" name="ID_TIPO_PRODUCTO" list={tipoProducto} onChange={handleInputChange} value={form.ID_TIPO_PRODUCTO}/>
                                        </Grid> 
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Familia" list={familias} name="ID_FAMILIA" onChange={handleInputChange} value={form.ID_FAMILIA}/>
                                        </Grid> 
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.InputComponent label="Ingrese Artículo" name="PRODUCTO" onChange={handleInputChange} value={form.PRODUCTO}/>
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                            <Controls.SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={form.FLG_ESTADO}/>
                                        </Grid> 
                                    </Grid>
                                </Box>
                                <br/> 
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                    <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={cargarTablaWithParams} />
                                </Stack>
                            </React.Fragment>
                        </Paper>
                        <br/>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>
                            <FamiliaTable list={listTable || []} cargarData={cargarTablaWithParams}/>
                        </React.Fragment>
                        </Paper>
                    </TabPanel>
                    <TabPanel value="2">RECETA PROPIEDAD</TabPanel>
                    <TabPanel value="3">COMBINACIONES</TabPanel>
                </TabContext>
            </Box>
        </>
    );
}
