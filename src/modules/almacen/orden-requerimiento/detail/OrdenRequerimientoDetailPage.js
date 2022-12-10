import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Save} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Grid,Stack, TextField } from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import Table from '@mui/material/Table';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Autocomplete from '@mui/material/Autocomplete';
import AddIcon from '@mui/icons-material/Add';
import PublishIcon from '@mui/icons-material/Publish';
import AuditoriaComponent from '../../../../framework/components/form/footer/AuditoriaComponent';

export const OrdenRequerimientoDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_ORDEN_REQUERIMIENTO: '',CORRELATIVO: '',SUBALMACEN: '',CATEGORIA: '', PRODUCTOS: [],FLG_ESTADO: true});
    const [ areas, setAreas] = useState([]);
    const [ familias, setFamilias] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ unidad_medida, setUnidadMedida] = useState([]);
    const [ articuloSelect, setArticuloSelect] = useState({});


    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: (target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value
        });
    }

    const id = localStorage.getItem('id');

    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 94,
            params: {...data, ID_USER: UserUtil.getUserId(), ID_ORDEN_REQUERIMIENTO: id},
            fnOk: (resp) => {
                let message = resp?.message;
                if(message !== null){
                    MessageUtil('success','En Hora Buena', message);
                    push('/almacen/orden-requerimiento/orden-requerimiento-admin');
                } else {
                    let error = JSON.parse(resp?.error);
                    MessageUtil(error.type,error.title, error.message);
                }
            }
        });
    }

    const handleInputTableChange = (e, index) => {
        const { name, value } = e.target;
        const list = [...data.PRODUCTOS];
        list[index][name] = value;
        setData({...data,PRODUCTOS: list});
      };

    const add = () => {       
        if(Object.keys(articuloSelect).length > 0){
            let IS_Repetido = data.PRODUCTOS.filter(x => x.ID_PRODUCTO == articuloSelect.id);
            debugger;
            if(IS_Repetido.length == 0){
                setData({...data,PRODUCTOS: [...data.PRODUCTOS, 
                    {ID_PRODUCTO: articuloSelect.id,CODIGO_PRODUCTO: articuloSelect.CODIGO_PRODUCTO, NOMBRE_PRODUCTO: articuloSelect.label, CANTIDAD: 0, ID_UNIDAD_MEDIDA: articuloSelect.ID_UNIDAD_MEDIDA, UNIDAD_MEDIDA: articuloSelect.UNIDAD_MEDIDA,OBSERVACION: '',ID: (data.PRODUCTOS.length + 1), FLG_NUEVO: true}
                ]})
            } else {
                MessageUtil('warning','Advertencia!', "El artículo ya se encuentra seleccionado."); 
            }            
        } else {
            MessageUtil('warning','Advertencia!', "No ha seleccionado un artículo."); 
        }
    }

    useEffect(() => {           
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 90,
            fnOk: (resp) => {
                setAreas(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 91,
            fnOk: (resp) => {
                setFamilias(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 92,
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });
 
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 98,
            params:{ id },
            fnOk: (resp) => {
                let response = {...resp.dataObject};
                if(response.ID_ORDEN_REQUERIMIENTO !== undefined){
                    let JData = {...response,PRODUCTOS: JSON.parse(response.PRODUCTOS)};    
                    setData({...JData});
                }
            }
        });
    }, []);

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>                   
                        <Box >
                            <Title>Datos Generales del Proceso</Title>
                            <div className='div-header-new'>
                                        <div className='div-correlativo'> {(id === '') ? 'Nro. Código autogenerado' : data.CORRELATIVO}  </div>
                                        <div className='div-new-update'> {(id === '') ? 'NUEVO' : 'EDICIÓN'} </div>
                                    </div>  
                                    <br/> 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <SelectComponent label="Área" list={areas} name="Area" onChange={handleInputChange} value={data.Area}/>
                                </Grid>
                            </Grid>
                        </Box>                                                
                </Paper>
                <br/> 

                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Box >
                        <Title>Ingreso de Artículos</Title>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                            <Autocomplete
                            style={{ width: "100%" }}                             
                            size="small"
                            options={productos} 
                            autoHighlight
                            getOptionLabel={(option) => option.label}
                            onChange={(event, newValue) => {
                                setArticuloSelect(newValue);
                              }}
                            // renderOption={(props, option) => (
                            // <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                            // <img
                            //     loading="lazy"
                            //     width="20"
                            //     src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
                            //     srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
                            //     alt=""
                            // />
                            // {option.label} ({option.code}) +{option.phone}
                            // </Box>
                            // )}
                            renderInput={(params) => (
                                <TextField
                                {...params}
                                label="Ingrese Artículo"
                                inputProps={{
                                    ...params.inputProps,
                                    autoComplete: 'new-password', // disable autocomplete and autofill
                                }}
                                />
                            )}
                            />
                            </Grid>    

                            <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <Button className="button-blue" variant="contained" startIcon={< AddIcon/>} size="small" onClick={add}> AÑADIR </Button> 
                                    <Button className={"button-secondary"} variant="contained" startIcon={< PublishIcon/>} size="small" onClick={() => alert("En construccón...")}> IMPORTAR </Button> 
                                </Stack>
                            </Grid>
                                 
                            
                            
                        </Grid>                 
                    </Box>
                    <br/>
                    <Box >
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <TableContainer component={Paper}>
                                    <Table size="small" aria-label="a dense table" >
                                        <TableHead className={"header-table"}>
                                            <TableRow>
                                                <TableCell align="center">CÓDIGO</TableCell>
                                                <TableCell align="center">NOMBRE DE ARTÍCULOS</TableCell>
                                                <TableCell align="center">CANT. REQ.</TableCell>
                                                <TableCell align="center">UNID. MED.</TableCell>                                   
                                                <TableCell align="center">OBSERVACIÓN</TableCell>
                                                <TableCell align="center">CANT. ATENDIDA</TableCell>
                                                <TableCell align="center">ACCIONES                                                
                                                {/* <Button color="success" variant="contained" startIcon={<AddIcon />} onClick={add}>                                                        
                                                </Button>                                                */}
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {(data.PRODUCTOS?.length > 0) ? data.PRODUCTOS?.map((row, i) => (
                                            <TableRow key={row.ID + i}>                                        
                                            <TableCell align="center" key={row.CODIGO_PRODUCTO}>{row.CODIGO_PRODUCTO}</TableCell>
                                            <TableCell align="center" key={row.NOMBRE_PRODUCTO}>{row.NOMBRE_PRODUCTO}</TableCell>
                                            <TableCell align="center">
                                                <InputComponent type="number" min="0" name="CANTIDAD" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD}/>
                                            </TableCell>
                                            <TableCell align="center" key={row.UNIDAD_MEDIDA}>{row.UNIDAD_MEDIDA}</TableCell>                                    
                                            <TableCell align="center">
                                                <InputComponent type="text" name="OBSERVACION" onChange={(e) => handleInputTableChange(e, i)} value={row.OBSERVACION}/>
                                            </TableCell>
                                            <TableCell align="center">
                                            <InputComponent type="number" min="0" disabled={true} name="CANTIDAD_ATENDIDA" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD_ATENDIDA}/>
                                            </TableCell>                                            
                                            <TableCell align="center"> 
                                                <IconButton aria-label="delete">
                                                <DeleteIcon color="error"
                                                onClick={() => {
                                                    if(row.FLG_NUEVO){
                                                        data.PRODUCTOS.map((x,idx) => {
                                                            if ( row.ID_PRODUCTO == x.ID_PRODUCTO && row.ID == x.ID && x.FLG_NUEVO == true) {
                                                                data.PRODUCTOS.splice(idx, 1); 
                                                            }
                                                            x.ID = idx + 1;
                                                            })                                                               
                                                    }
                                                    setData({...data,PRODUCTOS: [...data.PRODUCTOS]})
                                                }}
                                                />
                                                </IconButton>
                                            </TableCell>                                            
                                            </TableRow>
                                            )): <></>}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                                </Grid>
                            </Grid>
                        </Box>
                </Paper>
                <br/>
                <AuditoriaComponent value={data} />
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                    <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/almacen/orden-requerimiento/orden-requerimiento-admin')} > Volver </Button>
                    <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                </Stack>
            </>
        )
}