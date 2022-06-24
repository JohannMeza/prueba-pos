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
import { MessageUtil } from '../../../../util/MessageUtil';
import TomaPedido  from '../../components/TomaPedido';
import FechaEntregaPedido from "../../components/FechaEntregaPedido";

export const TomaPedidoPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas    
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ ambiente, setAmbiente ] = useState(1);
    const [ openGrupo, setOpenGrupo ] = useState(false);
    const [ openSubGrupo, setOpenSubGrupo ] = useState(false);
    const [ categoria, setCategoria] = useState([]);
    const [ subCategoria, setSubCategoria] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ filterProducto, handleInputChange2, reset,setData ] = useForm({ID_CATEGORIA:0, ID_SUB_CATEGORIA: 0, ID_PRODUCTO: 0});


    const footerBar = 
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
        <Box sx={{width: '85%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}        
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
                <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> </Box>
            </Stack>
        </Box>
    </Stack>;

    const onClickGrupo = (e) => {
        setOpenGrupo(true);
    }


    const onClickSubGrupo = () => {
        setOpenSubGrupo(true);
    }

    const handleInputChange= (e,value,key) => {
        debugger
        setData({...filterProducto,[key]: value});
    }

    const loadCategorias = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 335,
            fnOk: (resp) => {
                setCategoria(resp.dataList);
            }
        });
    };

    const loadSubCategorias = (ID_CATEGORIA) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 336,
            params: {ID_CATEGORIA},
            fnOk: (resp) => {
                console.log(resp.dataList);
                setSubCategoria(resp.dataList);
            }
        });
    };

    const loadProductos = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });
    };

    useEffect(() => {           
        loadCategorias();
    }, []);

    useEffect(() => {           
        loadSubCategorias(filterProducto.ID_CATEGORIA);
    }, [filterProducto.ID_CATEGORIA]);


    return (
        <IndexLayout footerBar={footerBar}>
            <Grid container spacing={1}>
  
                <TomaPedido />
  
                {/* <FechaEntregaPedido /> */}


                <Grid item xs={6}>
                    <Paper sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                        <Box>
                            <Box>
                                <Controls.InputSearchComponent
                                label="Ingresa Texto de Búsqueda"
                                name="TEXTO_BUSQUEDA"
                                icon={ICON.SEARCH}
                                />
                            </Box>
                            <Box>
                                <Stack direction="row" sx={{ flexWrap: "wrap" }}>
                                {(categoria?.length > 0) ? categoria.map((row,i) => (
                                    <Box sx={{width: '20%', height: '68px', background: '#D6D8F9',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }} onClick={(e) => handleInputChange(e,row.value, 'ID_CATEGORIA')}>{row.label}</Box>                                    
                                )) : null
                                }
                                <Box sx={{width: '20%', height: '68px', background: '#D6D8F9',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }} onClick={onClickGrupo}>VER MÁS</Box>
                                </Stack>
                            </Box>
                            <br/>
                            <Box sx={(openGrupo) ? {display: 'block'} : {display: 'none'}}>
                                <Stack direction="row" sx={{ flexWrap: "wrap" }}>
                                    {(subCategoria?.length > 0) ? subCategoria.map((row,i) => (
                                        <Box sx={{width: '20%', padding: '25px 0', background: '#D6D8F9',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#FEFAF2', color: '#fff'} }} onClick={(e) => handleInputChange(e,row.value, 'ID_SUB_CATEGORIA')}>{row.label}</Box>
                                    )) : null
                                    }
                                    <Box sx={{width: '20%', padding: '25px 0', background: '#D6D8F9',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#FEFAF2', color: '#fff'} }} onClick={onClickSubGrupo}>VER MÁS</Box>
                                </Stack>
                            </Box>
                            <br/>
                            <Box sx={(openSubGrupo) ? {display: 'block'} : {display: 'none'}}>
                                <Stack direction="row" sx={{ flexWrap: "wrap" }}>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>PRODUCTOS</Box>
                                    <Box sx={{width: '20%', padding: '25px 0',  textAlign:'center',  outline: 'solid 1px #ccc', cursor: 'pointer', userSelect: 'none', '&:hover': {background: '#070942', color: '#fff'} }}>VER MÁS</Box>
                                </Stack>
                            </Box>
                        </Box>

                        
                    </Paper>
                    </Grid>

            </Grid>            
         </IndexLayout>
    );
});
