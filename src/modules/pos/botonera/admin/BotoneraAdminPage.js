import React, { useEffect, useState, memo } from 'react'
import { useHistory  } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid, Typography } from '@mui/material';
import { MessageUtil } from '../../../../util/MessageUtil';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import Controls from '../../../../framework/components/Controls';
import categoria from '../../../../assets/img/categoria.svg'
import { ICON } from '../../../../framework/components/form/icons/Icons';
import moment from 'moment';
import { UserUtil } from '../../../../util/UserUtil';

const BotoneraAdminPage = () => {
  const { push } = useHistory();
  const [selectedCategories, setSelectedCategories] = useState(0);
  const [data, setData] = useState([]);

  const nuevoPedido = () => {
    localStorage.setItem('id', '');
    push(`/pos/delivery/delivery-toma-pedido`);
    // push(`/pos/vitrina/toma-pedido`);
  };

  const footerBar = 
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
      <Box sx={{width: '85%'}}>
        <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
          <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}> 
            <Typography sx={{marginTop: '5px'}}> PROGRAMAR </Typography> 
          </Box> 
          <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
            onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')} > 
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
          <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center'}}
            onClick={nuevoPedido}> 
            <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> 
          </Box>
        </Stack>
      </Box>
    </Stack>;
  
  return (
    <>
      <IndexLayout>
        <Grid container spacing={3} >
          <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', width: '95%', margin: 'auto' }} >
              <React.Fragment>
                {/* <Box style={{ backgroundColor: 'blue', width: '40%' }}> */}
                <Box style={{ width: '40%' }}>
                  <Controls.Title>Categorías y Subcategorías</Controls.Title>
                  <figure style={{ margin: 0, width: '345px', marginTop: '11px' }}>
                    <img style={{ width: '345px' }} src={categoria} alt="categoria" />
                    <figcaption style={{ paddingLeft: '10px', fontSize: '16px' }}>Imagén de Referencia Botonera de Categorías</figcaption>
                  </figure>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '28px' }} >
                    <Typography sx={{ width: '345px', fontWeight: '500', color: '#070942' }}>Puedes ingresar 9 Categorías en los botones, los demas serán visualizados en "Ver Mas"</Typography> 
                    <Grid item xs={12} sm={6} md={4} lg={4} xl={4} xxl={4} >
                      <Controls.ButtonComponent title="AÑADIR" className="button-blue" icon={ICON.ADD}  />
                    </Grid>
                  </Stack>
                  <Grid item xs={12} style={{ marginTop: '20px' }}>
                    <TableCategorias/>
                  </Grid>
                  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" style={{ marginTop: '15px', marginBottom: '45px' }} >
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>{`(${selectedCategories})`}</span>
                    <Typography variant='body2' sx={{ fontSize: '16px' }}>Categorías ingresadas de</Typography> 
                    <span style={{ fontWeight: '500', fontSize: '20px' }}>(09)</span>
                  </Stack>
                </Box>
              </React.Fragment>
            </Paper>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                  <Box style={{ width: '95%', margin: 'auto', marginBottom: '44px' }}>
                    <AuditoriaComponent value={data}/>
                    <Stack spacing={2} direction="row" justifyContent="center" alignItems="center" >
                      <Controls.ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK}/>
                      <Controls.ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE}/>
                    </Stack>
                  </Box>
                </React.Fragment>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </IndexLayout>
    </>
  )
}

const TableCategorias = () => {
  const [data, setData] = useState([]);
 
  const headTable = [  
    { name: 'CATEGORÍA'},
    { name: 'BOTÓN'},
    { name: ''}
  ];
  return (
    <>
       <Box sx={{ width: '100%' }}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 400 }} size="small">
            <TableHead className={"header-table"}>
              <TableRow>
                {
                  headTable?.map(head => (<TableCell align="left" key={head.name}>{head.name}</TableCell>))
                }
              </TableRow>
            </TableHead>
            <TableBody>
              {(data?.length > 0) ? data.map((row, i) => (
                <TableRow key={row?.ID_MOVIMIENTO} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell align="left">{row?.CORRELATIVO_TRANSACCION}</TableCell>
                  <TableCell align="left">{row?.UNIDAD}</TableCell>
                  <TableCell align="right">{row?.CANTIDAD_INGRESO?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.CANTIDAD_SALIDA?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.PRECIO?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.PRECIO_PROMEDIO?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.STOCK_ACTUAL?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.SALDO_VALORIZADO?.toFixed(3)}</TableCell>
                  <TableCell align="right">{row?.ESTADO}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell
                    p={10}
                    colSpan={headTable?.length + 1}
                    align="left"
                  >
                    Aquí se añadirán las categorías ingresadas
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  )
}

const AuditoriaComponent = memo(({value}) => {
    
  const [timer, setTimer] = useState('');
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    let counter;
    if (toggle) {
      counter = setInterval(() => setTimer(timer => timer = moment().format('DD/MM/YYYY hh:mm:ss a')), 1000);
    }
    return () => {
      clearInterval(counter);
    };
  }, [toggle]);

  return (
    <>    
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Creado por:</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1}>
          <h6 className='bg-base'>{value?.USERNAME || UserUtil.getUserAuth().username}</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6 className='h6-space'>Fecha Creación:</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
          <h6 className='bg-base'>{ (value?.FECHA_CREACION == undefined ||value?.FECHA_CREACION == null || value?.FECHA_CREACION == '') ? timer : value?.FECHA_CREADA }</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Fecha Modific:</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
          <h6 className='bg-base'>{value?.FECHA_MODIFICADA || ''}</h6>                                                
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
          <h6>Modificado por:</h6>
        </Grid>
        <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1} >
          <h6 className='bg-base'>{value?.USERNAME || ''}</h6>
        </Grid>
      </Grid>
    </Box>
    <br/>    
    </>    
  );
})
 
export default BotoneraAdminPage