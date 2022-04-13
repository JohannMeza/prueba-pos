import React, { useEffect, useState } from 'react';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { Button, Paper, Box, Grid, Stack,Typography,Table,TableCell,TableContainer,TableHead,TableBody,TableRow,Switch,Radio,IconButton} from "@mui/material";
import Title from "../../../../framework/layout/dashboard-layout/Title";
import SearchComponent from "../../../../framework/components/form/search/SearchComponent";
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { MessageUtil } from '../../../../util/MessageUtil';
import {Save} from "@material-ui/icons";
import AuditoriaComponent from '../../../../framework/components/form/footer/AuditoriaComponent';
import ModalAreaProduccion from '../detail/ModalAreaProduccionDetailPage';
import ModalImpresora from '../detail/ModalImpresoraDetailPage';
import EditIcon from '@mui/icons-material/Edit';

export const AreasTiendaAdminPage = () => {
    const [tiendas, setTiendas] = useState([]);
    const [areas, setAreas] = useState([]);
    const [areasSelect, setAreasSelect] = useState([]);
    const [ data, setData ] = useState({ID_TIENDA: null,NOMBRE: null,AREAS_ALMACEN: [],AREAS_PRODUCCION: [],PUNTOS_IMPRESION: [],AUDITORIA: []});
    const [openModal, setOpenModal] = useState(false);
    const [openModalImpresora, setOpenModalImpresora] = useState(false);
    const [newImpresora, setNewImpresora] = useState(true);
    const [idTiendaAreaProduccion, setIdTiendaAreaProduccion] = useState(null);
    const [idTiendaImpresora, setIdTiendaImpresora] = useState(null);    

  const ListTiendaAreaAlmacen = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 108,
      params: {ID_TIENDA: data.ID_TIENDA},
      fnOk: (resp) => {
        setData({...data,AREAS_ALMACEN: resp.dataList});
      }
    });    
  }

  const ListTiendaAreaProduccion = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 121,
      params: {ID_TIENDA: data.ID_TIENDA},
      fnOk: (resp) => {
        setData({...data,AREAS_PRODUCCION: resp.dataList});
      }
    });    
  }

  const ListTiendaImpresora = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 139,
      params: {ID_TIENDA: data.ID_TIENDA},
      fnOk: (resp) => {
        setData({...data,PUNTOS_IMPRESION: resp.dataList});
      }
    });    
  }

  const ListConfiguracionTiendaAreas = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 125,
      params: {ID_TIENDA: data.ID_TIENDA},
      fnOk: (resp) => {
        let response = {...resp.dataObject};    
        let Obj = {...response,
          AREAS_ALMACEN: JSON.parse(response.AREAS_ALMACEN),
          AREAS_PRODUCCION: JSON.parse(response.AREAS_PRODUCCION),
          PUNTOS_IMPRESION: JSON.parse(response.PUNTOS_IMPRESION),
          AUDITORIA: JSON.parse(response.AUDITORIA),
        }
        setData({...Obj});
      }
    });    
  }
  
  const saveConfiguracionTienda = () => {        
    if(data.ID_TIENDA == null){
      MessageUtil('warning','Advertencia!', "No ha seleccionado una Tienda."); 
      return;
    }
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 127,
      params: {...data},
      fnOk: (resp) => {
          let message = resp?.message;
          if(message == null){
            let error = JSON.parse(resp?.error);
            MessageUtil(error.type,error.title, error.message);              
          } else {
            ListConfiguracionTiendaAreas();        
          }
      }
  })
}

  const saveTiendaAlmacen = () => {        
    if(data.ID_TIENDA == null){
      MessageUtil('warning','Advertencia!', "No ha seleccionado una Tienda."); 
      return;
    }

    if(areasSelect.length == 0){
      MessageUtil('warning','Advertencia!', "No ha seleccionado un Área."); 
      return;
    }

    let IS_Repetido = false;
    let filterArea = [];

    areasSelect.map((e) => {
      filterArea = data.AREAS_ALMACEN.filter(x => x.ID_AREA_ALMACEN == e.value);
      IS_Repetido = filterArea.length > 0 ? true : false; 
    })

    if(!IS_Repetido){
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 106,
        params: {ID_TIENDA:data.ID_TIENDA, AREAS: areasSelect},
        fnOk: (resp) => {
            let message = resp?.message;
            if(message == null){
              let error = JSON.parse(resp?.error);
              MessageUtil(error.type,error.title, error.message);              
            } else {
              ListConfiguracionTiendaAreas();
            }
        }
      });
    } else {
      MessageUtil('warning','Advertencia!', 'El Área "'+filterArea[0].NOMBRE+'" ya se encuentra agregada.'); 
    }   
  } 

  const handleInputTableChange = (e,index,Key) => {    
    const { name, value } = e.target;
    const list = [...data[Key]];
    list[index][name] = (e.target.type == 'checkbox' || e.target.type == 'radio') ? e.target.checked : e.target.value;
    setData({...data,[Key]: list});
  };

  const changeAlmacenPrincipal = (e,index) => {   
    const { name, value } = e.target; 
    const list = [...data.AREAS_ALMACEN];
    let Flg_Principal = !list[index][name];
    let filterAlmacenPrincipal = data.AREAS_ALMACEN.filter(x => x.FLG_PRINCIPAL == true);
    if(filterAlmacenPrincipal.length > 0 && Flg_Principal == true ){
      MessageUtil('warning','Advertencia!', "Ya ha seleccionado un Área Principal."); 
      return;
    }else {
      list[index][name] = !list[index][name];
      setData({...data,AREAS_ALMACEN: list});
    }    
  };

  useEffect(() => {
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 107,
        fnOk: (resp) => {
          setTiendas(resp.dataList);
        }
    });

    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 90,
      fnOk: (resp) => {
        setAreas(resp.dataList);
      }
    });
  }, []);

  useEffect(() => {
    ListConfiguracionTiendaAreas();
  }, [data.ID_TIENDA]);


  return (
    <Grid container spacing={3}>     
      <Grid item xs={12}>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <Box>
              <Title>Selección de Tiendas {data.NOMBRE == null ? '': ' > ' + data.NOMBRE}</Title>           
            </Box>
            <br />            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4}>
              <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead className={"header-table"}>
                        <TableRow>
                            <TableCell align="center">TIENDAS</TableCell>
                            <TableCell align="center"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(tiendas?.length > 0) ? tiendas?.map((row, i) => (
                        <TableRow key={row.ID_TIENDA} hover onClick={() => {
                          setData({...data,ID_TIENDA: row.ID_TIENDA,NOMBRE: row.DESCRIPCION_DETALLADA});
                          }}>
                        <TableCell align="center">{row.DESCRIPCION_DETALLADA}</TableCell>                                                                                                  
                        <TableCell align="center">                           
                            <ArrowForwardIosIcon/>                           
                        </TableCell>                                            
                        </TableRow>
                        )): <></>}
                    </TableBody>
                </Table>
              </TableContainer>
              </Grid>

              <Grid item xs={12} sm={6} md={8} lg={8} xl={8} xxl={8}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                        ADMINISTRA ÁREAS DE LA TIENDA
                    </Typography>
                </Grid>  
                
                <Grid container spacing={2}>                            
                  <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  <SearchComponent 
                  multiple
                  label="Áreas"
                  list={areas} 
                  value={areasSelect}          
                  onChange={(e, value) => setAreasSelect([...value])} 
                  />
                  </Grid>
                  
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2} xxl={2}>
                      <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                          <Button disabled={data.ID_TIENDA? false: true} className={"button-principal"}  variant="contained" startIcon={< AddIcon/>} size="small" onClick={saveTiendaAlmacen}> AÑADIR </Button> 
                      </Stack>
                  </Grid>                          
                </Grid>
                <br />
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <TableContainer component={Paper}>
                  <Table size="small" aria-label="a dense table" >
                      <TableHead className={"header-table"}>
                          <TableRow>
                              <TableCell align="center">ÁREA ALMACEN</TableCell>
                              <TableCell align="center">ALMACEN PRINCIPAL</TableCell>
                              <TableCell align="center">ESTADO</TableCell>
                          </TableRow>
                      </TableHead>
                      <TableBody>
                          {(data.AREAS_ALMACEN?.length > 0) ? data.AREAS_ALMACEN?.map((row, i) => (
                          <TableRow key={row.ID_TIENDA_AREA_ALMACEN}>                                        
                          <TableCell align="center">{row.NOMBRE}</TableCell>
                          <TableCell align="center"> 
                            <Radio name="FLG_PRINCIPAL" checked={row.FLG_PRINCIPAL} onClick={(e) => changeAlmacenPrincipal(e, i)} />         
                          </TableCell>    
                          <TableCell align="center">                          
                            <Switch name="ESTADO" checked={row.ESTADO} onChange={(e) => handleInputTableChange(e, i,'AREAS_ALMACEN')}/>  
                          </TableCell>                                        
                          </TableRow>
                          )): <></>}
                      </TableBody>
                  </Table>
                </TableContainer>
                </Grid>  
                <br />
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                        ADMINISTRA ÁREAS DE PRODUCCION
                    </Typography>
                </Grid>

                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>                
                <TableContainer component={Paper}>
                  <Table size="small" aria-label="a dense table" >
                      <TableHead className={"header-table"}>
                          <TableRow>
                              <TableCell align="center">ÁREA DE PRODUCCION</TableCell>  
                              <TableCell align="center">ESTADO</TableCell>                            
                              <TableCell align="center">
                                <Button disabled={data.ID_TIENDA? false: true} className={"button-principal"} variant="contained" size="small" startIcon={<AddIcon />} 
                                onClick={() => {
                                  setOpenModal(!openModal); 
                                  setIdTiendaAreaProduccion(null)
                                  }} > Nuevo 
                                </Button>
                              </TableCell>
                          </TableRow>
                      </TableHead>
                      <TableBody>
                          {(data.AREAS_PRODUCCION?.length > 0) ? data.AREAS_PRODUCCION?.map((row, i) => (
                          <TableRow key={row.ID_TIENDA_AREA_PRODUCCION}>                                        
                          <TableCell align="center">{row.DESCRIPCION}</TableCell>
                          <TableCell align="center"> 
                            <Switch name="ESTADO" checked={row.ESTADO} onChange={(e) => handleInputTableChange(e, i,'AREAS_PRODUCCION')}/>  
                          </TableCell>
                          <TableCell align="center">
                            <IconButton 
                              onClick={() => {
                              setOpenModal(!openModal);                               
                              setIdTiendaAreaProduccion(row.ID_TIENDA_AREA_PRODUCCION);
                              }}>
                              <EditIcon className='css-font-blue'/>
                            </IconButton>
                          </TableCell>      
                          </TableRow>
                          )): <></>}
                      </TableBody>
                  </Table>
                </TableContainer>
                </Grid>  

                <br />
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Typography variant="h7" gutterBottom component="div" sx={{ display: 'flex-end', alignItems: 'center' }} color="text.primary">
                        ADMINISTRA PUNTOS DE IMPRESIÓN
                    </Typography>
                </Grid>   

                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <TableContainer component={Paper}>
                  <Table size="small" aria-label="a dense table" >
                      <TableHead className={"header-table"}>
                          <TableRow>
                              <TableCell align="center">CÓDIGO</TableCell>
                              <TableCell align="center">PUNTO DE IMPRESIÓN</TableCell>
                              <TableCell align="center">ESTADO</TableCell>
                              <TableCell align="center">
                                <Button disabled={data.ID_TIENDA? false: true} className={"button-principal"} variant="contained" size="small" startIcon={<AddIcon />} 
                                onClick={() => {
                                  setOpenModalImpresora(!openModalImpresora); 
                                  setIdTiendaImpresora(null);
                                  }} > Nuevo 
                                </Button>
                              </TableCell>
                          </TableRow>
                      </TableHead>
                      <TableBody>
                          {(data.PUNTOS_IMPRESION?.length > 0) ? data.PUNTOS_IMPRESION?.map((row, i) => (
                          <TableRow key={row.ID_TIENDA_IMPRESORA}>                                        
                            <TableCell align="center">{row.CODIGO}</TableCell>               
                            <TableCell align="center">{row.NOMBRE}</TableCell>                             
                            <TableCell align="center"> 
                              <Switch name="ESTADO" checked={row.ESTADO} onChange={(e) => handleInputTableChange(e, i,'PUNTOS_IMPRESION')}/>  
                            </TableCell>    
                            <TableCell align="center">
                              <IconButton 
                                onClick={() => {
                                setOpenModalImpresora(!openModalImpresora);                               
                                setIdTiendaImpresora(row.ID_TIENDA_IMPRESORA);
                                }}>
                                <EditIcon className='css-font-blue'/>
                              </IconButton>   
                            </TableCell>                                                                 
                          </TableRow>
                          )): <></>}
                      </TableBody>
                  </Table>
                </TableContainer>
                </Grid>  
              </Grid>


            </Grid>


            <AuditoriaComponent value={data.AUDITORIA} />
                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                    <Button color="success" variant="contained" startIcon={<Save />} onClick={saveConfiguracionTienda}> Guardar </Button>
                </Stack>          
          </React.Fragment>
          {openModal && <ModalAreaProduccion handleOpen={openModal} cargarData={ListTiendaAreaProduccion} idTienda={data.ID_TIENDA} idTiendaAreaProduccion={idTiendaAreaProduccion} handleClose={()=>{setOpenModal(false)}} />}
          {openModalImpresora && <ModalImpresora handleOpen={openModalImpresora} cargarData={ListTiendaImpresora} idTienda={data.ID_TIENDA} idTiendaImpresora={idTiendaImpresora} handleClose={()=>{setOpenModalImpresora(false)}} />}          
        </Paper>    
      </Grid>
    </Grid>
  );
};
