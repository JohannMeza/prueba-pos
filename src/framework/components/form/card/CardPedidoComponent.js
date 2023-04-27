import React, { useState, useEffect, memo } from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import Divider from '@mui/material/Divider';
import { Stack, Grid, Paper } from '@mui/material';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import Chip from '@mui/material/Chip';
import { ComponentsUtil } from "../../../../util/ComponentsUtil";
import Controls from '../../Controls';
import useAdminContext from '../../../../hooks/useAdminContext';

const CardPedidoComponent = memo(({idx,row, pedidosSeleccionados = [], sx, value}) => {
  const theme = useTheme();

  const { isAdmin, optionsAdmin } = useAdminContext();
  return (
    <Card key={`${row?.ID_PEDIDO}_${idx}`} sx={{display: "flex", flexDirection: "column", borderRadius: '0.9rem', ...sx}} elevation={6}> 
      <Grid container spacing={2}>
        <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1} alignSelf="stretch" textAlign="center"
        sx={{ height: "auto", display: "flex", alignItems: "center" }}
        className={(
          row.ID_ESTADO === 1 // ORDEN VACIA
          ? "card-gradient-gris-100" 
          : row.ID_ESTADO === 2 // ORDEN INCOMPLETA
          ? "card-secundario-1" 
          : row.ID_ESTADO === 3 // ORDEN ENVIADA
          ? "card-principal-turquesa" 
          : row.ID_ESTADO === 4 // PEDIDO SIN MOVIMIENTO
          ? "card-auxiliar-rojo-pantone"
          :  row.ID_ESTADO === 5 // ORDEN CERRADA
          ? "card-principal-lila"
          :  row.ID_ESTADO === 6 // ORDEN UNIDAD TRANSFERIDA
          ? ""
          : row.ID_ESTADO === 7 // ORDEN ANULADA
          ? "card-gradient-gris-700"
          : row.ID_ESTADO === 8 // ORDEN DIFERIDA
          ? "card-auxiliar-rosa-pantone"
          : ""
        )}
        >
          <Typography           
          sx={{
            width: "100%",
            textAlign: "center",
            borderTopLeftRadius: '0.9rem',
            borderBottomLeftRadius: '0.9rem'}}
          variant="subtitle2" 
          gutterBottom  
          component="div">
            {(row.NRO_MESA || row.NRO_MESA === '') ? row.NRO_MESA : row.ABREVIATURA}
            </Typography>          
        </Grid>

        <Grid item xs={12} sm={6} md={11} lg={11} xl={11} xxl={11} sx={{borderLeft: '1px solid gray'}}>

          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <Grid container spacing={2} sx={{ paddingRight: 2, paddingTop: 0.5}}>

              <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                  <Typography variant="subtitle2" gutterBottom  component="div">{row.CORRELATIVO}</Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left" sx={{color:'gray'}}>
                    {ICON.PERSON}
                    <Typography variant="subtitle2" gutterBottom  component="div">{row.COLABORADOR}</Typography>
                  </Stack>
                </Stack>
              </Grid>

              <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                  {row?.TIEMPO &&
                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                      {ICON.TIMER_OUTLINE}
                      <Typography variant="subtitle2" gutterBottom  component="div">{row.TIEMPO}</Typography>
                    </Stack>
                  }
                  <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                    {ICON.ASSIGNMENT}
                    <Typography variant="subtitle2" gutterBottom  component="div">{row.CANTIDAD_PRODUCTO}</Typography>
                  </Stack>
                </Stack>
              </Grid>

              {
                row.COMENSALES !== null && 
                <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1}>
                  <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="left">
                      {ICON.GROUP}
                      <Typography variant="subtitle2" gutterBottom  component="div">{row.COMENSALES}</Typography>
                    </Stack>
                  </Stack>
                </Grid>
              }

              <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                
              {(row.ID_ESTADO == 8)? 
              (
                <Stack direction="column" spacing={0.5} alignItems="left" justifyContent="left">
                  <Chip label={`FP: ${row.DESDE}`} color="primary" variant="outlined" size="small"/>
                  <Chip label={`FE: ${row.HASTA}`} color="warning" variant="outlined" size="small"/>                  
                </Stack>
                )
              : null
              }
                
              </Grid>

              <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2} alignSelf="center">
                <Stack direction="row" spacing={0.5}>
                  {/* <Typography variant="subtitle2" gutterBottom  component="div">S/{ComponentsUtil.formatMoney(row.MONTO)}</Typography>                   */}
                  <Typography variant="subtitle2" gutterBottom  component="div">{row.MONTO}</Typography>                  
                </Stack>
              </Grid>

              {
                ((optionsAdmin.UNIR_CUENTA || optionsAdmin.SEPERACION_CUENTA || optionsAdmin.TRANSFERIR_PRODUCTOS) && (row.CUENTA_INDEPENDIENTE !== false || value !== 2)) && 
                <Grid item xs={1} alignItems="center">
                  <Controls.CheckComponent checked={pedidosSeleccionados[row.ID_PEDIDO] ? true : false} />
                </Grid>
              }
            </Grid>
          </Grid>

          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            {
              row.OBSERVACION && 
              <Typography variant="subtitle2" gutterBottom  component="div" sx={{ color: "gray", display: "flex", alignItems: "center", gap: "5px" }}>{ICON.MESSAGE} {row.OBSERVACION}</Typography>
            }
          </Grid>
        </Grid>
      </Grid>
    </Card>
  );
});


export default CardPedidoComponent;