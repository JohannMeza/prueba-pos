import React, { useEffect, useState, memo } from 'react';
import { Paper, Grid, Typography, Stack, Switch, Table, TableBody, TableCell, TableContainer,TableHead, TableRow, Collapse } from "@mui/material";
import { ProductoTable } from './ProductoTable';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { useFormValidation } from '../../../../hooks/useFormValidation';

export const SubCategoriaTable = memo(({list, cargarData, params}) => {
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
            <TableCell align="center">SUB CATEGORÍA</TableCell>
            <TableCell align="center"></TableCell>
            <TableCell align="center"></TableCell>
            <TableCell align="center">CÓDIGO</TableCell>
            <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={OpenCloseModal}/> </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(list?.length > 0) && list.map((row) => (
            <RowSubCategoria key={row.KEY} row={{...row, ID_CATEGORIA: params.ID_CATEGORIA, ID_TIPO_PRODUCTO: params.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params.TIPO_PRODUCTO}} cargarData={cargarData}/>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    
    {open && <SubCategoriaModal handleOpen={open} handleClose={OpenCloseModal} cargarData={cargarData} params={params} type="new"/>}
    </>
  );
})

const RowSubCategoria = memo((props) => {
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
        <TableRow sx={{ "& > *": { borderBottom: "unset" } }}  key={row.ID_SUB_CATEGORIA}>
          <TableCell align="center">{row.DESCRIPCION}</TableCell>
          <TableCell align="center">{(open) ? `( ${row.CANTIDAD_PRODUCTOS} Elementos)` : ''}</TableCell>
          <TableCell align="center">
            <Controls.ButtonIconComponent icon={ open ? ICON.KEY_UP : ICON.KEY_DOWN} onClick={OpenCloseAcordeon}/>
          </TableCell>
          <TableCell align="center">{row.CODIGO}</TableCell>
          <TableCell align="center">
            <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={OpenCloseModal}/>
          </TableCell>
        </TableRow>
        <TableRow>
        <TableCell sx={{ p: 0 }} colSpan={5}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <React.Fragment>
                <ProductoTable cargarData={cargarData} params={row}/>
              </React.Fragment>
            </Paper>
          </Collapse>
        </TableCell>
        </TableRow>
      </React.Fragment>
      {openModal && <SubCategoriaModal handleOpen={openModal} cargarData={cargarData} handleClose={OpenCloseModal} params={row} type="edit"/>}
      </>
    );
})

const SubCategoriaModal = ({handleOpen, handleClose, cargarData, params, type}) => {
  
  const initialValues = { 
    ID_CATEGORIA: params?.ID_CATEGORIA, CODIGO : '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ESTADO: true,
    ID_TIPO_PRODUCTO: params?.ID_TIPO_PRODUCTO, TIPO_PRODUCTO: params?.TIPO_PRODUCTO, IMPUESTOS: '',
    CUENTA_CONTABLE_1: '', CUENTA_CONTABLE_2: '', CUENTA_CONTABLE_VENTAS: '', VARIACION_MAX: 0, VARIACION_MIN: 0, PORCIONAMIENTO_COCINA: true 
  }
  
  const validate = (fieldValues = data) => {
    let temp = { ...errors }
    if ('DESCRIPCION_LARGA' in fieldValues){
        temp.DESCRIPCION_LARGA = (fieldValues.DESCRIPCION_LARGA == '') ? 'Descripción Larga es Requerido!' : '';
    }
    if ('DESCRIPCION_CORTA' in fieldValues){
        temp.DESCRIPCION_CORTA = (fieldValues.DESCRIPCION_CORTA == '') ? 'Descripción Corta es Requerido!' : '';
    }
    setErrors({ ...temp })

    if (fieldValues == data){
        return Object.values(temp).every(x => x == "")
    }
  }

  const { data, setData, errors, setErrors, handleInputFormChange, resetForm} = useFormValidation(initialValues, true, validate);
  
  const handleInputChange = (e) => {    
    handleInputFormChange(e);
  }

  const searchSubCategoria = () => {
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
        queryId: 101,
        params:{ ID_SUB_CATEGORIA: params?.ID_SUB_CATEGORIA || 0},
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
      if(validate()){
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
          queryId: 36,
          params: {...data, ID_CATEGORIA: params?.ID_CATEGORIA, ID_SUB_CATEGORIA: params?.ID_SUB_CATEGORIA || 0},
          fnOk: (resp) => {
              let message = resp?.message;     
              MessageUtil('success', 'En Hora buena!', message)    
              cargarData();
              handleClose()
          }
        });
      }
    }

    useEffect(() => {
      searchSubCategoria();
    }, [])

    const impuestos = [ {value: 1, label: 'IGV'}, {value: 2, label: 'Impuesto 2'}, {value: 3, label: 'Impuesto 3'} ]

    return (
        <Controls.ModalComponent handleOpen={handleOpen} handleClose={handleClose} title={type == 'new' ? 'Agregar Sub Categoría' : 'Editar Sub Categoría'} maxWidth="xs">
            <Grid container spacing={2} sx={{ pl: 2, pr: 2 }}>
                <Grid item xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                    <Controls.InputComponent label="Código" name="CODIGO" onChange={handleInputChange} value={data.CODIGO || 'autogenerado'} disabled={true}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Descripción Larga" name="DESCRIPCION_LARGA" onChange={handleInputChange} error={errors.DESCRIPCION_LARGA} value={data.DESCRIPCION_LARGA}/>
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Descripción Corta" name="DESCRIPCION_CORTA" onChange={handleInputChange} error={errors.DESCRIPCION_CORTA} value={data.DESCRIPCION_CORTA}/>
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
                    <Controls.InputComponent label="Tipo Producto" name="TIPO_PRODUCTO" onChange={handleInputChange} value={data.TIPO_PRODUCTO} disabled={true}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.SearchComponent
                      multiple
                      label="Impuestos"
                      list={impuestos}
                      name="IMPUESTOS"
                      value={(data.IMPUESTOS == '' || data.IMPUESTOS == null || data.IMPUESTOS == undefined) ? [] : JSON.parse(data.IMPUESTOS)}
                      onChange={(ev, newva) => setData({...data, IMPUESTOS: JSON.stringify(newva)})}
                    />
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Cuenta Contable 1" name="CUENTA_CONTABLE_1" onChange={handleInputChange} value={data.CUENTA_CONTABLE_1}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Cuenta Contable 2" name="CUENTA_CONTABLE_2" onChange={handleInputChange} value={data.CUENTA_CONTABLE_2}/>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Controls.InputComponent label="Cuenta Contable Ventas" name="CUENTA_CONTABLE_VENTAS" onChange={handleInputChange} value={data.CUENTA_CONTABLE_VENTAS}/>
                </Grid>  
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    Límites de Variación de Precio:
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                            Máximo puede subir un:
                        </Grid>
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <Controls.InputComponent label="" name="VARIACION_MAX" onChange={handleInputChange} value={data.VARIACION_MAX || ''} type="decimal"/>
                        </Grid>
                        <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1}>
                            %
                        </Grid>
                    </Stack>
                </Grid> 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                            Máximo puede bajar un:
                        </Grid>
                        <Grid item xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                            <Controls.InputComponent label="" name="VARIACION_MIN" onChange={handleInputChange} value={data.VARIACION_MIN || ''} type="decimal"/>
                        </Grid>
                        <Grid item xs={1} sm={1} md={1} lg={1} xl={1} xxl={1}>
                            %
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
    )
}