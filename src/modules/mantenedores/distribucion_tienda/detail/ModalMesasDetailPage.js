import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import CloseIcon from '@mui/icons-material/Close';
import { Button,styled,Container,Grid,Icon,Dialog,DialogTitle,DialogContent,DialogActions,IconButton,FormControlLabel,Switch  } from '@mui/material';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import { EnvConstants } from '../../../../EnvConstants';
import ListaDistribucionDetailPage from './ListaDistribucionDetailPage';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

const BootstrapDialogTitle = (props) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};


const ModalMesasDetailPage = ({handleOpen,handleClose,Id_Ambiente,cargarData}) => {
    const { push } = useHistory();  
    const [ data, setData ] = useState({ID: '',ID_AMBIENTE: '',NOMBRE: '',NOMBRE_CORTO: '',CANTIDAD: '',FLG_ESTADO: 1});  
    const [ close, setClose ] = useState(handleOpen);   
    const handleInputChange = ({ target }) => {
        setData({
            ...data,
            [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value)
        });
    }

    const save = () => {        
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 53,
            params: {...data, ID_USER: UserUtil.getUserId(),ID_AMBIENTE: Id_Ambiente},
            fnOk: (resp) => {
                let message = resp?.message;       
                cargarData();
                handleClose();
            }
        });
    }


    return (
        <div>      
        <BootstrapDialog
            onClose={handleClose}
            aria-labelledby="customized-dialog-title"
            open={handleOpen}
            fullWidth={true}
            maxWidth={"md"}
        >
            <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
            Registrar Mesa
            </BootstrapDialogTitle>
            <DialogContent dividers>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                        <InputComponent label="Nombre" name="NOMBRE" onChange={handleInputChange} value={data.NOMBRE}/>
                    </Grid>  
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                        <InputComponent label="Nombre Corto" name="NOMBRE_CORTO" onChange={handleInputChange} value={data.NOMBRE_CORTO}/>
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                        <InputComponent label="Cantidad" name="CANTIDAD" onChange={handleInputChange} value={data.CANTIDAD}/>
                    </Grid>
                    <Grid item xs={12} sm={6} md={4} lg={3} xl={3} xxl={3}>
                        <FormControlLabel label="Estado" labelPlacement="start"
                        control={ 
                        <Switch inputProps={{ 'aria-label': 'controlled' }} name="FLG_ESTADO" checked={data.FLG_ESTADO} onChange={handleInputChange}/>
                        }
                        />                    
                    </Grid>                        
                </Grid>
            </DialogContent>
            <DialogActions>
                <Button color="success" variant="contained" startIcon={<Save />} onClick={save} > Agregar </Button>
            </DialogActions>
        </BootstrapDialog>
        </div>
    );
}

export default ModalMesasDetailPage;