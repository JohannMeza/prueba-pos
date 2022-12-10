import React, { useEffect, useState, memo } from 'react';
import { Paper, Grid, Stack, Switch, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, Collapse } from "@mui/material";
import { SubCategoriaTable } from './SubCategoriaTable';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { useFormValidation } from '../../../../hooks/useFormValidation';

export const CategoriaTable = memo(({list, cargarData}) => {
  const [open, setOpen] = useState(false);

  const OpenCloseModal = () => {
    setOpen(!open);
  }

  return (
    <>
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow className={"header-table"}>
            <TableCell align="left"> CATEGORÍAS </TableCell>
            <TableCell align="center"> </TableCell>
            <TableCell align="center"> </TableCell>
            <TableCell align="center">CÓDIGO </TableCell>
            <TableCell align="center">TIPO DE PRODUCTO </TableCell>
            <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={OpenCloseModal}/> </TableCell>
          </TableRow>
        </TableHead>
        <TableBody key="body_fam">
          {(list?.length > 0) && list.map((row) => (
            <RowCategoria row={row} cargarData={cargarData} key={row.KEY}/>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    
    {open && <CategoriaModal handleOpen={open} cargarData={cargarData} handleClose={OpenCloseModal} type="new" onBackDrop={() => setOpen(true)}/>}
    </>
  );
})

const RowCategoria = memo((props) => {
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
        <TableRow sx={{ "& > *": { borderBottom: "unset" } }} key={row.ID_CATEGORIA}>
          <TableCell align="left">{row.DESCRIPCION}</TableCell>
          <TableCell align="center">{(open) ? `( ${row.CANTIDAD_SUB_CATEGORIAS} Elementos)` : ''}</TableCell>
          <TableCell align="center">
            <Controls.ButtonIconComponent icon={ open ? ICON.KEY_UP : ICON.KEY_DOWN} onClick={OpenCloseAcordeon}/>
          </TableCell>
          <TableCell align="center">{row.CODIGO}</TableCell>
          <TableCell align="center">{row.TIPO_PRODUCTO || ''}</TableCell>
          <TableCell align="center">
            <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={OpenCloseModal}/>
          </TableCell>
        </TableRow>
        <TableRow >
          <TableCell sx={{ p: 0 }} colSpan={6}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                  <React.Fragment>
                    <SubCategoriaTable list={JSON.parse(row.SUB_CATEGORIAS)} cargarData={cargarData} params={{...row, ID_CATEGORIA: row.ID_CATEGORIA}}/>
                  </React.Fragment>
              </Paper>
            </Collapse>
          </TableCell>
        </TableRow>
        </React.Fragment>
      {openModal && <CategoriaModal handleOpen={openModal} cargarData={cargarData} handleClose={OpenCloseModal} params={row} type="edit" onBackDrop={() => setOpenModal(true)} />}
      </>
      
    );
})

const CategoriaModal = ({handleOpen, handleClose, cargarData, params, type}) => {
  
  const initialValues = { CODIGO: '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ID_TIPO_PRODUCTO: 0, ESTADO: true, PORCIONAMIENTO_COCINA: true }

  const validate = (fieldValues = data) => {
    let temp = { ...errors }
    if ('DESCRIPCION_LARGA' in fieldValues){
        temp.DESCRIPCION_LARGA = (fieldValues.DESCRIPCION_LARGA == '') ? 'Descripción Larga es Requerido!' : '';
    }
    if ('DESCRIPCION_CORTA' in fieldValues){
        temp.DESCRIPCION_CORTA = (fieldValues.DESCRIPCION_CORTA == '') ? 'Descripción Corta es Requerido!' : '';
    }
    if ('ID_TIPO_PRODUCTO' in fieldValues){
        temp.ID_TIPO_PRODUCTO = (fieldValues.ID_TIPO_PRODUCTO == 0) ? 'Tipo de Producto es Requerido!' : '';
    }
    setErrors({ ...temp })

    if (fieldValues == data){
        return Object.values(temp).every(x => x == "")
    }
  }

  const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
      
  const [ tipoProducto, setTipoProducto ] = useState([]);

  const handleInputChange = (e) => {    
    handleInputFormChange(e)
  }

  const searchCategoria = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 31,
      params:{ ID_CATEGORIA: params?.ID_CATEGORIA || 0 },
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
    if(validate()){
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 32,
        params: {...data, ID_CATEGORIA: params?.ID_CATEGORIA || 0},
        fnOk: (resp) => {
            const message = resp?.message;         
            MessageUtil('success', 'En Hora buena!', message)
            cargarData();
            handleClose()
        }
      });
    }
  }

  useEffect(() => {
    cargarTipoProducto();
    searchCategoria();
  }, [])

  return (
    <>
      <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={type == 'new' ? 'Agregar Categoría' : 'Editar Categoría'} maxWidth='xs'>
          <Grid container spacing={2} sx={{ pl: 2, pr: 2 }}>
              <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                  <Controls.InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={data.CODIGO || 'autogenerado'} disabled/>
              </Grid> 
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Controls.InputComponent label="Descripción Larga" name="DESCRIPCION_LARGA" onChange={handleInputChange} error={errors.DESCRIPCION_LARGA} value={data.DESCRIPCION_LARGA || ''} />
              </Grid>  
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Controls.InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} error={errors.DESCRIPCION_CORTA} value={data.DESCRIPCION_CORTA || ''} />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Controls.SelectComponent label="Tipo de Producto" name="ID_TIPO_PRODUCTO" list={tipoProducto} onChange={handleInputChange} error={errors.ID_TIPO_PRODUCTO} value={data.ID_TIPO_PRODUCTO || 0} />
              </Grid>  
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Stack direction="row" spacing={1} alignItems="center">
                      <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                          Estado:
                      </Grid>
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          <Switch name="ESTADO" checked={data.ESTADO ? data.ESTADO : false} onChange={handleInputChange}/>
                      </Grid>
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          { (data.ESTADO) ? ' Activado' : 'Desactivado'}
                      </Grid>
                  </Stack>                 
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Stack direction="row" spacing={1} alignItems="center">
                      <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                          Visible en P. Cocina:
                      </Grid>
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          <Switch name="PORCIONAMIENTO_COCINA" checked={data.PORCIONAMIENTO_COCINA ? data.PORCIONAMIENTO_COCINA : false} onChange={handleInputChange}/>
                      </Grid>
                      <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                          { (data.PORCIONAMIENTO_COCINA) ? ' Activado' : 'Desactivado'}
                      </Grid>
                  </Stack>                 
              </Grid>
          </Grid>
          <br/>
          <Grid container spacing={2} sx={{ pl: 2 }}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <React.Fragment>
                          <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                              <Controls.ButtonComponent title="Volver" icon={ICON.BACK} className="button-secondary" onClick={handleClose} size="small"/>
                              <Controls.ButtonComponent title="Guardar" icon={ICON.SAVE} className="button-principal" onClick={save} size="small"/>
                          </Stack>
                  </React.Fragment>
              </Grid>
          </Grid>
      </Controls.ModalComponent>
    </>
      
  )
}