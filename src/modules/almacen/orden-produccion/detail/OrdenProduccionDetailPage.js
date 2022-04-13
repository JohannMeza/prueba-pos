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
import {DateUtil} from '../../../../util/DateUtil';
import AuditoriaComponent from '../../../../framework/components/form/footer/AuditoriaComponent';

export const OrdenProduccionDetailPage = () => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID_ORDEN_PRODUCCION: '',CORRELATIVO: '',FECHA_PROCESADO: DateUtil.getDateFormat(0),SUBALMACEN: '',CATEGORIA: '', PRODUCTOS: [],FLG_ESTADO: true});
    const [ areas, setAreas] = useState([]);
    const [ familias, setFamilias] = useState([]);
    const [ productos, setProductos] = useState([]);
    const [ articuloSelect, setArticuloSelect] = useState({});
    const [ tienda, setTiendas] = useState([]);

    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: (target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value
        });
    }

    const id = localStorage.getItem('id');
    console.log(id);
    const save = () => {       
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 94,
            params: {...data, ID_ORDEN_PRODUCCION: id},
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
            queryId: 92,
            fnOk: (resp) => {
                setProductos(resp.dataList);
            }
        });

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 22,
            fnOk: (resp) => {
                setTiendas(resp.dataList);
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
                                <div className='div-correlativo'> {(id === '') ? 'Nro. Código autogenerado' : data.CODIGO_PRODUCTO}  </div>
                                <div className='div-new-update'> {(id === '') ? 'NUEVO' : 'EDICIÓN'} </div>
                            </div>  
                            <br/> 
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <SelectComponent label="Tienda" list={tienda} name="TIENDA" onChange={handleInputChange} value={data.TIENDA}/>
                                </Grid> 
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <InputComponent type="date" label="Procesado el" name="FECHA_PROCESADO" onChange={handleInputChange} value={data.FECHA_PROCESADO}/>
                                </Grid>
                                <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <SelectComponent label="AREA" list={areas} name="AREA" onChange={handleInputChange} value={data.AREA}/>
                                </Grid>
                                {/* <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                                    <SelectComponent label="Categoría" list={familias} name="CATEGORIA" onChange={handleInputChange} value={data.CATEGORIA}/>
                                </Grid>                             */}
                            </Grid>
                        </Box>                                                
                </Paper>
                <br/> 

                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Box >
                        <Title>Artículos Producidos</Title>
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
                                    {/* <Button className={"button-secondary"} variant="contained" startIcon={< PublishIcon/>} size="small" onClick={() => alert("En construccón...")}> IMPORTAR </Button>  */}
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
                                            <TableRow key='tb-producto'>
                                                <TableCell align="center">CÓDIGO</TableCell>
                                                <TableCell align="center">PRODUCTO</TableCell>
                                                <TableCell align="center">CANTIDAD INICIAL</TableCell>
                                                <TableCell align="center">U. INVENTARIO</TableCell>
                                                <TableCell align="center">PRECIO UNIT</TableCell>
                                                <TableCell align="center">SUBTOTAL</TableCell>                                   
                                                <TableCell align="center">CANTIDAD SALIDA</TableCell>
                                                <TableCell align="center">U. CONSUMO</TableCell>
                                                <TableCell align="center">ACCIONES</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {(data.PRODUCTOS?.length > 0) ? data.PRODUCTOS?.map((row, i) => (
                                            <TableRow key={row.ID + i}>                                        
                                            <TableCell align="center">{row.CODIGO_PRODUCTO}</TableCell>
                                            <TableCell align="center">{row.NOMBRE_PRODUCTO}</TableCell>
                                            <TableCell align="center">
                                                <InputComponent type="number" min="0" name="CANTIDAD" onChange={(e) => handleInputTableChange(e, i)} value={row.CANTIDAD}/>
                                            </TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                            <TableCell align="center">{row.PRECIO_UNITARIO}</TableCell>
                                            <TableCell align="center">{row.SUB_TOTAL}</TableCell>                                  
                                            <TableCell align="center">
                                                <InputComponent type="text" name="OBSERVACION" onChange={(e) => handleInputTableChange(e, i)} value={row.OBSERVACION}/>
                                            </TableCell>
                                            <TableCell align="center">{row.UNIDAD_MEDIDA}</TableCell>
                                            <TableCell align="center"> 
                                                <IconButton aria-label="delete">
                                                <DeleteIcon className='css-font-blue'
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
                    <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => push('/almacen/orden-produccion/orden-produccion-admin')} > Volver </Button>
                    <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Guardar </Button>
                </Stack>
            </>
        )
}