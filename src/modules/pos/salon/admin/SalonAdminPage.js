import React, { useEffect, useState, useContext, memo } from 'react';
import './Salon.css';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Paper, Box, Button, ButtonGroup, Card, CardActions, CardContent, CardHeader } from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import CssBaseline from "@mui/material/CssBaseline";
import { Global } from "@emotion/react";

const Item = styled(Paper)(({ theme }) => ({
    // ...theme.typography.body2,
    textAlign: 'center',
    // color: theme.palette.text.secondary,
    width: '100px',
    height: '60px',
    marginLeft: '10px'
    // lineHeight: '60px',
    // gridTemplateColumns: { md: '1fr 1fr 1fr 1fr' }
}));

export const SalonAdminPage = memo((props) => {
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    
    const [ visible, setVisible ] = useState(true);
    const [ ambiente, setAmbiente ] = useState(1);
    
    const { window } = props;
    const [open, setOpen] = useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const container = window !== undefined ? () => window().document.body : undefined;


    return (
        <IndexLayout>
            {/* <div className='box-layout'>
                <div className='cuerpo_div_abajo' style={visible ? {display: 'block'} : {display: 'none'}}>
                    <div className='cuerpo_abrir'>
                    <div className='text-center'>
                        <p>ABRIR MESAS YY</p>
                    </div>
                    </div>
                    <div className='div_flecha_abajo' onClick={clickVisible}> {ICON.KEY_DOWN} </div>
                    <br/>
                    <Grid container spacing={2} >
                        <Grid item xs={12} >
                            <Box>
                                <Grid container spacing={1}>
                                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3} >    
                                        MESAS
                                    </Grid>                                                      
                                    <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                                        <Controls.SelectComponent className="css-bg-white" label="" list={List_Filtros.Vitrina} name="ID_TIPO_ORDEN" primaryItem="ORDENAR POR..." onChange={handleInputChange} value={form.ID_TIPO_ORDEN}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={5} lg={4} xl={4} xxl={4}>
                                        <Controls.InputSearchComponent label="Ingresa Mesa o N° de cuenta" name="TEXTO_BUSQUEDA" onChange={handleInputChange} value={form.TEXTO_BUSQUEDA} icon={ICON.SEARCH}/>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Grid>
                    </Grid>
                </div>
                <div className='cuerpo_div_arriba' style={!visible ? {display: 'block'} : {display: 'none'}}>
                    <Grid container spacing={2} >
                        <Grid item xs={12} >
                            <Box>
                                <Grid container spacing={1}>
                                    <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} >    
                                        <ButtonGroup variant="contained" sx={{ width: '100%',textAlign: 'center'}}>
                                            {/* <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} >
                                                <Controls.ButtonComponent title="PRIMER" className={"button-secondary"} size={"medium"} sx={{ width: '100%'}}
                                                onClick={() => setAmbiente(1)}/>
                                             </Grid> 
                                         <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                             
                                                <Controls.ButtonComponent title="SEGUNDO PISO" className={"button-secondary"} size={"medium"} sx={{ width: '100%'}}
                                                onClick={() => setAmbiente(2)}/>
                                             </Grid> 
                                        </ButtonGroup>
                                    </Grid>      
                                </Grid>
                            </Box>
                        </Grid>
                    </Grid>
                    <br/>
                    <Grid container spacing={2}>
                    {[lightTheme].map((theme, index) => (
                        <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                            <Box>
                                <Grid container spacing={2}>
                                    
                                        {[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1].map((elevation) => (
                                            <Grid item xs={12} sm={6} md={3} lg={3} xl={3} xxl={3}>
                                                <Item key={elevation} elevation={2}>
                                                    {`0000`}
                                                    <br/>
                                                    {ICON.PERSON} 000
                                                </Item>
                                            </Grid>
                                        ))}
                                </Grid>
                            </Box>
                        </Grid>
                    ))}
                    </Grid>
                    <br/>
                    <div className='div_flecha_arriba' onClick={clickVisible}>
                    <div className='text-center'> 
                        <p>{ICON.KEY_UP} </p>
                    </div>
                    </div>
                    <div className='div_cerrar_mesas' >CERRAR MESAS YY </div>
                </div>
            </div> */}

            <Box sx={{mt: -3}}>
                {/* <CssBaseline /> */}
                <Global styles={{ ".MuiDrawer-root > .MuiPaper-root": { height: "100%",  verflow: "visible" } }} />
                <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "#00497E", color: 'white', height: '50px' }}>
                    <Box onClick={toggleDrawer(true)}> Abrir Mesas { ICON.FORK } </Box>
                </Box>
                <Box
                    sx={{
                    textAlign: "center",
                    pt: 1,
                    backgroundColor: "#00497E",
                    marginLeft: "15.85%",
                    marginRight: "15.85%",
                    borderRadius: "0px 0px 15px 15px", 
                    color: 'white', 
                    height: '50px'
                    
                    }}
                >
                    <Box onClick={toggleDrawer(true)}> { ICON.KEY_DOWN_DOUBLE } </Box>
                </Box>
                <SwipeableDrawer
                    container={container}
                    anchor="bottom"
                    open={open}
                    onClose={toggleDrawer(false)}
                    onOpen={toggleDrawer(true)}
                >
                    <Box sx={{ width: "100%", position: "fixed", bottom: "0" }} >
                        <Box sx={{ textAlign: "center", backgroundColor: "#00497E", marginLeft: "15.85%", marginRight: "15.85%", borderRadius: "15px 15px 0px 0px", color: 'white', height: '50px' }} >
                            <Box onClick={toggleDrawer(false)}> { ICON.KEY_UP_DOUBLE } </Box>
                        </Box>
                        <Box sx={{ textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "#00497E", color: 'white', height: '50px' }}>
                            <Box onClick={toggleDrawer(false)}> Cerrar Mesas { ICON.FORK }</Box>
                        </Box>
                    </Box>
                </SwipeableDrawer>
                </Box>
        </IndexLayout>
    );
});
