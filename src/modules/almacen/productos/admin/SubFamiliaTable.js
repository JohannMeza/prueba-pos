import React, { useEffect, useState } from 'react';
import { Button, Paper, Box, Grid, Typography, Stack, Switch, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, Collapse, IconButton } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ProductoTable } from './ProductoTable';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import SearchComponent from '../../../../framework/components/form/search/SearchComponent';
import { Save } from "@material-ui/icons";
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';

export const SubFamiliaTable = ({list, cargarData, params}) => {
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
            <TableCell align="center">SUB FAMILIAS</TableCell>
            <TableCell align="center"></TableCell>
            <TableCell align="center">CÓDIGO</TableCell>
            <TableCell align="center">
              <Button className="button-blue" variant="contained" startIcon={<AddIcon />} onClick={OpenCloseModal} size="small"> NUEVO </Button>            
             </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(list?.length > 0) && list.map((row) => (
            <RowSubFamilia key={row.KEY} row={{...row, ID_FAMILIA: params.ID_FAMILIA, ID_TIPO_PRODUCTO: params.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params.TIPO_PRODUCTO}} cargarData={cargarData}/>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    
    {open && <SubFamiliaModal handleOpen={open} handleClose={OpenCloseModal} cargarData={cargarData} params={params} type="new"/>}
    </>
  );
}

const RowSubFamilia = (props) => {
    const { row, cargarData } = props;
    const [open, setOpen] = React.useState(false);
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
        <TableRow sx={{ "& > *": { borderBottom: "unset" } }}  key={row.ID_SUB_FAMILIA}>
          <TableCell align="center">{row.DESCRIPCION}</TableCell>
          <TableCell>
            <IconButton size="small" onClick={OpenCloseAcordeon} >
              {open ? <KeyboardArrowUpIcon style={{color: '#070942'}}/> : <KeyboardArrowDownIcon style={{color: '#070942'}}/>}
            </IconButton>
          </TableCell>
          <TableCell align="center">{row.CODIGO}</TableCell>
          <TableCell align="center">
            <IconButton aria-label="editar" size="small"  onClick={OpenCloseModal}>
              <EditIcon style={{color: '#070942'}}/>
            </IconButton>
          </TableCell>
        </TableRow>
        <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={4}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ marginTop: 1 }}>
              <ProductoTable cargarData={cargarData} params={row}/>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      </React.Fragment>
      {openModal && <SubFamiliaModal handleOpen={openModal} cargarData={cargarData} handleClose={OpenCloseModal} params={row} type="edit"/>}
      </>
    );
  }

const SubFamiliaModal = ({handleOpen, handleClose, cargarData, params, type}) => {
    const [ data, setData ] = useState({ 
        ID_FAMILIA: params?.ID_FAMILIA, CODIGO : '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ESTADO: true,
        ID_TIPO_PRODUCTO: params?.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params?.TIPO_PRODUCTO, IMPUESTOS: '',
        CUENTA_CONTABLE_1: '', CUENTA_CONTABLE_2: '', CUENTA_CONTABLE_VENTAS: '', VARIACION_MAX: '', VARIACION_MIN: ''
    });    
  
    const handleInputChange = ({ target }) => {    
        setData({ ...data, [ target.name ]: ((target.type === 'checkbox' || target.type === 'radio') ? target.checked : target.value) });
    }
    
    const loadSubFamilia = () => {
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
        queryId: 101,
        params:{ ID_SUB_FAMILIA: params?.ID_SUB_FAMILIA || 0 },
        fnOk: (resp) => {
          if(resp?.dataObject){
            setData({...resp.dataObject, ID_TIPO_PRODUCTO: params?.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params?.TIPO_PRODUCTO });
          }
          else{
            setData({...data, ID_TIPO_PRODUCTO: params?.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params?.TIPO_PRODUCTO });
          }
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
          queryId: 36,
          params: {...data, ID_FAMILIA: params?.ID_FAMILIA, ID_SUB_FAMILIA: params?.ID_SUB_FAMILIA || 0},
          fnOk: (resp) => {
              let message = resp?.message;     
              MessageUtil('success', 'En Hora buena!', message)    
              cargarData();
              handleClose()
          }
      });
    }

    useEffect(() => {
      loadSubFamilia();
    }, [])

    const impuestos = [ {value: 1, label: 'Impuesto 1'}, {value: 2, label: 'Impuesto 2'}, {value: 3, label: 'Impuesto 3'} ]

    return (
        <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={type == 'new' ? 'Agregar Sub Familia' : 'Editar Sub Familia'}>
            <Grid container spacing={2} sx={{ paddingLeft: 2, paddingRight: 2 }}>
                <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                    <InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={data.CODIGO || 'autogenerado'} disabled={true}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Descripción Larga" name="DESCRIPCION_LARGA" onChange={handleInputChange} value={data.DESCRIPCION_LARGA}/>
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} value={data.DESCRIPCION_CORTA}/>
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
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Tipo Producto" name="TIPO_PRODUCTO" onChange={handleInputChange} value={data.TIPO_PRODUCTO} disabled={true}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <SearchComponent
                      multiple
                      label="Impuestos"
                      list={impuestos}
                      value={(data.IMPUESTOS == '' || data.IMPUESTOS == null || data.IMPUESTOS == undefined) ? [] : JSON.parse(data.IMPUESTOS)}
                      onChange={(ev, newva) => setData({...data, IMPUESTOS: JSON.stringify(newva)})}
                    />
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Cuenta Contable 1" name="CUENTA_CONTABLE_1" onChange={handleInputChange} value={data.CUENTA_CONTABLE_1}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Cuenta Contable 2" name="CUENTA_CONTABLE_2" onChange={handleInputChange} value={data.CUENTA_CONTABLE_2}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <InputComponent label="Cuenta Contable Ventas" name="CUENTA_CONTABLE_VENTAS" onChange={handleInputChange} value={data.CUENTA_CONTABLE_VENTAS}/>
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    LÍMITES DE VARIACIÓN DE PRECIO:
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <Typography>Máximo puede subir un: </Typography>
                        </Grid>
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <InputComponent label="" name="VARIACION_MAX" onChange={handleInputChange} value={data.VARIACION_MAX || ''} type="number"/>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Typography>%</Typography>
                        </Grid>
                    </Stack>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <Typography>Máximo puede bajar un: </Typography>
                        </Grid>
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <InputComponent label="" name="VARIACION_MIN" onChange={handleInputChange} value={data.VARIACION_MIN || ''} type="number"/>
                        </Grid>
                        <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                            <Typography>%</Typography>
                        </Grid>
                    </Stack>
                </Grid> 
            </Grid>
            <br/>
            <Grid container spacing={2} sx={{ pl: 2 }}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <React.Fragment>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Button className="button-secondary" variant="contained" startIcon={<ArrowBackIcon />} size="small" onClick={handleClose}> Volver </Button>
                                <Button className="button-principal" variant="contained" startIcon={<Save />} size="small" onClick={save}> Guardar </Button>
                            </Stack>
                    </React.Fragment>
                </Grid>
            </Grid>
        </ModalComponent>
    )
}