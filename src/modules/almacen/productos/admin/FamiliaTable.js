import React, { useEffect, useState, useRef } from 'react';
import { Button, Paper, Box, Grid, Typography, Stack, Switch, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, TablePagination, IconButton, Collapse } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { SubFamiliaTable } from './SubFamiliaTable';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { Save } from "@material-ui/icons";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';

export const FamiliaTable = ({list, cargarData}) => {
  const [open, setOpen] = useState(false);

  const OpenCloseModal = () => {
    setOpen(!open);
  }

  return (
    <>
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table" size="small">
        <TableHead className={"header-table"}>
          <TableRow className={"header-table"}>
            <TableCell align="left"> FAMILIAS </TableCell>
            <TableCell align="center"> </TableCell>
            <TableCell align="center"> CÓDIGO </TableCell>
            <TableCell align="center"> TIPO DE PRODUCTO </TableCell>
            <TableCell align="center">
              <Button className="button-blue" variant="contained" startIcon={<AddIcon />} onClick={OpenCloseModal} size="small"> NUEVO </Button>            
             </TableCell>
          </TableRow>
        </TableHead>
        <TableBody key="body_fam">
          {(list?.length > 0) && list.map((row) => (
            <RowFamilia row={row} cargarData={cargarData} key={row.KEY}/>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    
    {open && <FamiliaModal handleOpen={open} cargarData={cargarData} handleClose={OpenCloseModal} type="new" onBackDrop={() => setOpen(true)}/>}
    </>
  );
}

const RowFamilia = (props) => {
    const { row, cargarData } = props;
    const [ open, setOpen ] = React.useState(false);
    const [ openModal, setOpenModal ] = React.useState(false);
  
    const OpenCloseModal = () => {
      setOpenModal(!openModal);
    }
    const OpenCloseAcordeon = () => {
      setOpen(!open);
    }

    return (
      <>
      <React.Fragment>
        <TableRow sx={{ "& > *": { borderBottom: "unset" } }} key={row.ID_FAMILIA}>
          <TableCell align="left">{row.DESCRIPCION}</TableCell>
          <TableCell >
            <IconButton size="small" onClick={OpenCloseAcordeon} >
              {open ? <KeyboardArrowUpIcon style={{color: '#070942'}}/> : <KeyboardArrowDownIcon style={{color: '#070942'}}/>}
            </IconButton>
          </TableCell>
          <TableCell align="center">{row.CODIGO}</TableCell>
          <TableCell align="center">{row.TIPO_PRODUCTO || ''}</TableCell>
          <TableCell align="center">
            <IconButton aria-label="editar" size="small" onClick={OpenCloseModal}>
              <EditIcon style={{color: '#070942'}} />
            </IconButton>
          </TableCell>
        </TableRow>
        <TableRow >
          <TableCell style={{ paddingBottom: 0, paddingTop: 0, paddingLeft: 0, paddingRight: 0 }} colSpan={5}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ marginTop: 1 }}>
                <SubFamiliaTable list={JSON.parse(row.SUB_FAMILIAS)} cargarData={cargarData} params={{...row, ID_FAMILIA: row.ID_FAMILIA}}/>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
        </React.Fragment>
      {openModal && <FamiliaModal handleOpen={openModal} cargarData={cargarData} handleClose={OpenCloseModal} params={row} type="edit" onBackDrop={() => setOpenModal(true)} />}
      </>
      
    );
  }


const FamiliaModal = ({handleOpen, handleClose, cargarData, params, type, onBackDrop}) => {
  
  const [ data, setData ] = useState({ CODIGO: '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ID_TIPO_PRODUCTO: '', ESTADO: true, });    
  const [ tipoProducto, setTipoProducto ] = useState([]);

  const handleInputChange = ({ target }) => {    
      setData({ ...data, [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value) });
  }

  const loadFamilia = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 31,
      params:{ ID_FAMILIA: params?.ID_FAMILIA || 0 },
      fnOk: (resp) => {
          if(resp?.dataObject){
            setData({...resp.dataObject });
          }
          else{
            setData({...data });
          }
      }
    });
  }

  const cargarTipoProducto = () => {
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
        queryId: 105,
        fnOk: (resp) => {
          setTipoProducto(resp.dataList);
        }
    });
  }


  const save = () => {
      if(data.DESCRIPCION_LARGA == ''){
        return MessageUtil('warning', 'Alerta!', 'Descripción Larga es requerido!');
      }
      if(data.DESCRIPCION_CORTA == ''){
        return MessageUtil('warning', 'Alerta!', 'Descripción Corta es requerido!');
      }
      if(data.ID_TIPO_PRODUCTO == ''){
        return MessageUtil('warning', 'Alerta!', 'El Tipo de Producto es requerido!')
        
      }
      LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 32,
          params: {...data, ID_FAMILIA: params?.ID_FAMILIA || 0},
          fnOk: (resp) => {
              let message = resp?.message;         
              MessageUtil('success', 'En Hora buena!', message)
              cargarData();
              handleClose()
          }
      });
  }

  useEffect(() => {
    cargarTipoProducto();
    loadFamilia();
  }, [])

  return (
    <>
      <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={type == 'new' ? 'Agregar Familia' : 'Editar Familia'} onBackDrop>
          <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
              <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                  <InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={data.CODIGO || 'autogenerado'} disabled={true}/>
              </Grid> 
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <InputComponent label="Descripción Larga" name="DESCRIPCION_LARGA" onChange={handleInputChange} value={data.DESCRIPCION_LARGA || ''}/>
              </Grid>  
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} value={data.DESCRIPCION_CORTA || ''}/>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SelectComponent label="Tipo de Producto" name="ID_TIPO_PRODUCTO" list={tipoProducto} onChange={handleInputChange} value={data.ID_TIPO_PRODUCTO || ''}/>
              </Grid>  
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Stack direction="row" spacing={1} alignItems="center">
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          <Typography>Estado: </Typography>
                      </Grid>
                      <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                          <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                      </Grid>
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          <Typography>{ (data.ESTADO) ? ' Activado' : '    Desactivado'}</Typography>
                      </Grid>
                  </Stack>                 
              </Grid>
          </Grid>
          <br/>
          <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <React.Fragment>
                          <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                              <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon/>} onClick={handleClose} size="small" > Volver </Button>
                              <Button className="button-principal" variant="contained" startIcon={<Save/>} onClick={save} size="small"> Guardar </Button>
                          </Stack>
                  </React.Fragment>
              </Grid>
          </Grid>
      </ModalComponent>
    </>
      
  )
}