import React, { useState, useEffect, memo } from 'react';
import {Box, Grid } from '@mui/material';
import { UserUtil } from '../../../../util/UserUtil';
import moment from 'moment';

const AuditoriaComponent = memo(({value}) => {
    
  const [timer, setTimer] = useState('');
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    let counter;
    if (toggle) {
      counter = setInterval(() => setTimer(timer => timer = moment().format('DD/MM/YYYY HH:mm:ss')), 1000);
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
                <h6 className='bg-base'>{value?.USUARIO_CREACION || UserUtil.getUserAuth().username}</h6>
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
                <h6 className='h6-space'>Fecha Creación:</h6>                                                
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                <h6 className='bg-base'>{ (value?.FECHA_CREACION == undefined ||value?.FECHA_CREACION == null || value?.FECHA_CREACION == '') ? timer : value?.FECHA_CREACION }</h6>                                                
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
                <h6>Fecha Modific:</h6>                                                
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={2} xl={2} xxl={2}>
                <h6 className='bg-base'>{value?.FECHA_MODIFICACION || ''}</h6>                                                
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={1} xl={1} xxl={1}>
                <h6>Modificado por:</h6>
            </Grid>
            <Grid item xs={12} sm={6} md={3} lg={2} xl={1} xxl={1} >
                <h6 className='bg-base'>{value?.USUARIO_MODIFICACION || ''}</h6>
            </Grid>
        </Grid>
    </Box>
    <br/>    
    </>    
  );
})

export default AuditoriaComponent;