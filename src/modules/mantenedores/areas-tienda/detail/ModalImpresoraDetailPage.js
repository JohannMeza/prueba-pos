import React, { useEffect, useState } from 'react';
import { Button,Grid,Switch,Stack,Typography  } from '@mui/material';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { Save } from "@material-ui/icons";
import { MessageUtil } from '../../../../util/MessageUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ModalImpresoraDetailPage = ({handleOpen,handleClose,idTienda,cargarData,idTiendaImpresora}) => {
    const initialState = {ID_TIENDA: idTienda,ID_TIENDA_IMPRESORA: idTiendaImpresora,CODIGO: 'Código Autogenerado',NOMBRE: '',MODELO: '',MARCA: '',IP:'',DOMAIN_NAME:'',ESTADO:true};
    const [ data, setData ] = useState(initialState);
    let flagNew = idTiendaImpresora? false : true;
    const handleInputChange = ({ target }) => {
        setData({...data,[ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value)});
    }

    const reset = () => {
        setData(initialState);
    }

    const save = () => {              
        if(data.NOMBRE == ''){
            MessageUtil('warning','Advertencia!', "Ingresar Nombre.");
        } else if(data.MODELO == ''){
            MessageUtil('warning','Advertencia!', "Ingresar Modelo.");
        } else if(data.IP == ''){
            MessageUtil('warning','Advertencia!', "Ingresar IP.");        
        } else if(data.DOMAIN_NAME == ''){
            MessageUtil('warning','Advertencia!', "Ingresar Domain Name.");        
        } else {
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 134,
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
        if(data?.ID_TIENDA_IMPRESORA){
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
                queryId: 138,
                params:{ ID_TIENDA_IMPRESORA: data?.ID_TIENDA_IMPRESORA},      
                fnOk: (resp) => {
                    let response = {...resp.dataObject};
                    setData({...resp.dataObject});
                }
            });
        }        
    }, []);


    return (
      <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={flagNew? 'NUEVA IMPRESORA' : 'EDICIÓN IMPRESORA'} onBackDrop>
        <Grid container spacing={3}>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                    <InputComponent label="N° Código" disabled={true} name="CODIGO" onChange={handleInputChange} value={data.CODIGO}/>
                </Grid>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Typography>ESTADO:</Typography>
                <Switch disabled={flagNew} name="ESTADO" checked={data.ESTADO} onChange={handleInputChange}/>
                <Typography>{data.ESTADO? 'Activado' : 'Inactivado'}</Typography>
              </Stack>
            </Grid>
            
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Nombre de impresora" name="NOMBRE" onChange={handleInputChange} value={data.NOMBRE}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Modelo de impresora" name="MODELO" onChange={handleInputChange} value={data.MODELO}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Marca de Impresora" name="MARCA" onChange={handleInputChange} value={data.MARCA}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="IP de la Impresora" name="IP" onChange={handleInputChange} value={data.IP}/>
            </Grid>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <InputComponent label="Domain Name de la Impresora" name="DOMAIN_NAME" onChange={handleInputChange} value={data.DOMAIN_NAME}/>
            </Grid>
        </Grid>
        <br />
        <Grid container spacing={2} sx={{ pl: 2 }}>
            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon />} size="small" onClick={handleClose}> Volver </Button>
                            <Button className="button-principal" variant="contained" startIcon={<Save />} size="small"
                            onClick={save}
                            > Guardar </Button>
                        </Stack>
                </React.Fragment>
            </Grid>
          </Grid>

      </ModalComponent>
    );
}

export default ModalImpresoraDetailPage;