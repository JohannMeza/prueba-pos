import React, { useEffect, useState } from 'react';
import { Button,Grid,Switch,Stack,Typography  } from '@mui/material';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import {Save} from "@material-ui/icons";
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ModalAreaProduccionDetailPage = ({handleOpen,handleClose,cargarData,idTienda,idTiendaAreaProduccion}) => {
    
    const initialState = {ID_TIENDA: idTienda,ID_TIENDA_AREA_PRODUCCION: idTiendaAreaProduccion,CODIGO: 'Código Autogenerado',DESCRIPCION: '',DESCRIPCION_RESUMIDA: '',OBSERVACION: '',FLG_ESTADO:true};
    const [ data, setData ] = useState(initialState);  
    let flagNew = idTiendaAreaProduccion? false : true;
    const handleInputChange = ({ target }) => {
        setData({...data,[ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value)});
    }

    const reset = () => {
        setData(initialState);
    }
      
    const save = () => {
        if(data.DESCRIPCION == ''){
            MessageUtil('warning','Advertencia!', "Ingresar Descripción.");
        } else if(data.DESCRIPCION_RESUMIDA == ''){
            MessageUtil('warning','Advertencia!', "Ingresar Descripción Resumida.");
        } else {
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 122,
                params: {...data, ID_TIENDA: idTienda},
                fnOk: (resp) => {
                    let message = resp?.message;
                    if(message !== null){
                        MessageUtil('success','En Hora Buena', message);
                        cargarData();
                        handleClose();
                        reset();                       
                    } else {
                        let error = JSON.parse(resp?.error);
                        MessageUtil(error.type,error.title, error.message);
                    }
                }
            });
        }
    }

    useEffect(() => {    
        if(data?.ID_TIENDA_AREA_PRODUCCION){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                queryId: 137,
                params:{ ID_TIENDA_AREA_PRODUCCION: data?.ID_TIENDA_AREA_PRODUCCION},      
                fnOk: (resp) => {
                    let response = {...resp.dataObject};
                    setData({...resp.dataObject});
                }
            });
        }        
    }, []);

    return (
      <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={flagNew? 'NUEVA ÁREA DE PRODUCCIÓN' : 'EDICIÓN ÁREA DE PRODUCCIÓN'} reset={reset} onBackDrop>
        <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Typography>ESTADO:</Typography>
                <Switch disabled={flagNew} name="FLG_ESTADO" checked={data.FLG_ESTADO} onChange={handleInputChange}/>
                <Typography>{data.FLG_ESTADO? 'Activado' : 'Inactivado'}</Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                <InputComponent label="N° Código" disabled={true} name="CODIGO" onChange={handleInputChange} value={data.CODIGO}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Descripción del Área de producción" name="DESCRIPCION" onChange={handleInputChange} value={data.DESCRIPCION}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Descripción resumida del Área de producción" name="DESCRIPCION_RESUMIDA" onChange={handleInputChange} value={data.DESCRIPCION_RESUMIDA}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Ingresa Obsercación" name="OBSERVACION" onChange={handleInputChange} value={data.OBSERVACION}/>
            </Grid>
        </Grid>
        <br />
        <Grid container spacing={2} sx={{ pl: 2 }}>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon />} size="small" 
                            onClick={() => {
                                handleClose();
                                reset()}}> 
                            Volver 
                            </Button>
                            <Button className="button-principal" variant="contained" startIcon={<Save />} size="small" onClick={save}> Guardar </Button>
                        </Stack>
                </React.Fragment>
            </Grid>
          </Grid>
      </ModalComponent>
    );
}

export default ModalAreaProduccionDetailPage;