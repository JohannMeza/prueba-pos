import React, { useEffect, useState, useContext, memo } from 'react';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, Paper, Box, Grid, Switch } from '@mui/material';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { useForm } from '../../../../hooks/useForm';
import { EnvConstants } from '../../../../EnvConstants';
import { List_Filtros } from '../../../../constants/combosConstants';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import { MessageUtil } from '../../../../util/MessageUtil';

export const CategoriasAdminPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const { setLoader } = useContext(Context);
    const [ form, handleInputChange, reset ] = useForm({ ID_CATEGORIA: 0 ,FLG_ESTADO: 1, SUB_CATEGORIA: '' });
    const { ID_CATEGORIA, FLG_ESTADO, SUB_CATEGORIA } = form;
    const [ categorias, setCategorias ] = useState([]);
    const [ list, setList ] = useState([]);
    const [ listSubCategorias, setListSubCategorias ] = useState([]);
    const [ idCategoriaTable, setIdCategoriaTable ] = useState(0);


    const cargarCategorias = (ID_TIPO_PRODUCTO = 0) => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 33,
            params: {ID_TIPO_PRODUCTO},
            fnOk: (resp) => {
                console.log(resp)
                setCategorias(resp.dataList);
            }
        });
    }


    const searchCategorias = () => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 215,
            params: {...form},
            fnOk: (resp) => {
                setList(resp.dataList);
                setLoader(false);
            }
        });
    }

    const searchSubCategorias = (ID_CATEGORIA) => {
        setLoader(true);
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 216,
            params: {ID_CATEGORIA},
            fnOk: (resp) => {
                setListSubCategorias(resp.dataList);
                setLoader(false);
            }
        });
    }

    const onClickRowCategoria = (id) => {
        setIdCategoriaTable(id)
        searchSubCategorias(id);
    }

    const filterData = (value) => {
        if(value === ''){
            return listSubCategorias
        }
        else{
            if(listSubCategorias.length > 0){
                let arrayOfMatchedObjects = listSubCategorias.filter(object => {
                    return JSON.stringify(object).toString().toLowerCase().includes(value.toLowerCase());
                });
                return arrayOfMatchedObjects;
            }
            else{
                return listSubCategorias;
            }
        }
    }


    useEffect(() => {
        cargarCategorias();
        searchCategorias();
    }, [])

    return (
        <>
            <Grid container spacing={3} >            
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>                                      
                            <Box>
                                <Controls.Title>Filtros de Búsqueda</Controls.Title>                                                 
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                        <Controls.SearchComponent label="Categoría" list={categorias} name="ID_CATEGORIA" onChange={handleInputChange} value={ID_CATEGORIA}/>
                                    </Grid> 
                                    <Grid item xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                                        <Controls.SelectComponent label="Estado" list={List_Filtros.Estados} name="FLG_ESTADO" onChange={handleInputChange} value={FLG_ESTADO}/>
                                    </Grid>
                                </Grid>
                            </Box>
                            <br/>  
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Borrar Selección" className={"button-secondary"} icon={ICON.CANCEL} onClick={reset} />
                                <Controls.ButtonComponent title="Filtrar" className={"button-principal"} icon={ICON.FILTER} onClick={searchCategorias} />
                            </Stack>
                        </React.Fragment>
                    </Paper>
                    <br/>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                        <React.Fragment>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                    <TableCategorias 
                                        data = {list} 
                                        loadSearch = {searchCategorias}
                                        onClickRowCategoria = {row => onClickRowCategoria(row)}
                                        id_categoria={idCategoriaTable}
                                    />
                                </Grid>  
                                <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                    {
                                        (idCategoriaTable != 0) &&
                                        <>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6} sx={{textAlign: 'right'}}>
                                                    Búsqueda:
                                                </Grid>
                                                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                    <Controls.InputComponent label="Ingrese Sub Categoria" name="SUB_CATEGORIA" icon={ICON.SEARCH} onChange={handleInputChange} value={SUB_CATEGORIA}/>
                                                </Grid>
                                            </Stack>
                                            <br/>
                                            <TableSubCategorias data={filterData(SUB_CATEGORIA)} loadSearch={() => searchSubCategorias(idCategoriaTable)} id_categoria={idCategoriaTable}/> 
                                        </>       
                                    }
                                </Grid>  
                            </Grid>
                            <br/>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <Controls.ButtonComponent title="Volver" icon={ICON.BACK} onClick={() =>{}}/>
                            </Stack>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
})

const TableCategorias = ({ data, loadSearch, onClickRowCategoria, id_categoria }) => {

    const [ openModal, setOpenModal ] = useState(false);
    const [ type, setType ] = useState('');
    const [ params, setParams ] = useState({});

    const OpenCloseModal = () => {
      setOpenModal(!openModal);
    }

    const newCategoria = () => {
        setType('new');
        setParams({});
        setOpenModal(true);
    }

    const updateCategoria = (row) => {
        setType('edit');
        setParams(row);
        setOpenModal(true);
    }

    const onClickRow = ({ID_CATEGORIA}) => {
        if(onClickRowCategoria){
            onClickRowCategoria(ID_CATEGORIA);
        }
    }

    return (
      <Box sx={{ width: '100%' }}>   
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead className={"header-table"}>
                <TableRow>
                    <TableCell align="center" key="categoria">CATEGORÍA</TableCell>
                    <TableCell align="center" key="estado">ESTADO</TableCell>
                    <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={newCategoria}/> </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
              {(data?.length > 0) ? data.map((row,i) => (
                <TableRow key={row.ID_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onClick={() => onClickRow(row)} selected={(row.ID_CATEGORIA == id_categoria) ? true : false}>           
                  <TableCell align="center">{row.CATEGORIA}</TableCell>                  
                  <TableCell align="center">{row.ESTADO}</TableCell>            
                  <TableCell align="center">                    
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateCategoria(row)}/>
                        <Controls.ButtonIconComponent title="Detalle" icon={ICON.RIGHT} onClick={() => onClickRow(row)}/>
                    </Stack>
                  </TableCell>
                </TableRow>
              )) : <></>}
              </TableBody>
            </Table>
          </TableContainer>
          {openModal && <CategoriaModal handleOpen={openModal} loadSearch={loadSearch} handleClose={OpenCloseModal} params={params} type={type}/>}
      </Box>
    );
}

const CategoriaModal = ({handleOpen, handleClose, loadSearch, params, type}) => {
  
    const initialValues = {ID_CATEGORIA: 0, CODIGO: '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ID_TIPO_PRODUCTO: 0, ESTADO: true, PORCIONAMIENTO_COCINA: true }
  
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
          params: {...data},
          fnOk: (resp) => {
              const message = resp?.message;         
              MessageUtil('success', 'En Hora buena!', message)
              loadSearch();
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

const TableSubCategorias = ({ data, loadSearch, id_categoria }) => {
    const [ openModal, setOpenModal ] = useState(false);
    const [ type, setType ] = useState('');
    const [ params, setParams ] = useState({});

    const OpenCloseModal = () => {
      setOpenModal(!openModal);
    }
    const newSubCategoria = () => {
        setType('new');
        setParams({ID_CATEGORIA: id_categoria});
        setOpenModal(true);
    }

    const updateSubCategoria = (row) => {
        setType('edit');
        setParams(row);
        setOpenModal(true);
    }

    return (
      <Box sx={{ width: '100%' }}>   
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead className={"header-table"}>
                <TableRow>
                    <TableCell align="center" key="sub_categoria_cell">SUB CATEGORÍA</TableCell>
                    <TableCell align="center" key="sub_categoria_estado_cell">ESTADO</TableCell>
                    <TableCell align="center"> <Controls.ButtonComponent title="Nuevo" className="button-blue" icon={ICON.ADD} onClick={newSubCategoria}/> </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
              {(data?.length > 0) ? data.map((row,i) => (
                <TableRow key={row.ID_SUB_CATEGORIA} sx={{ '&:last-child td, &:last-child th': { border: 0 } }} hover onDoubleClick={() => updateSubCategoria(row)}>           
                  <TableCell align="center">{row.SUB_CATEGORIA}</TableCell>                  
                  <TableCell align="center">{row.ESTADO}</TableCell>            
                  <TableCell align="center">                    
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Controls.ButtonIconComponent title="Editar" icon={ICON.EDIT} onClick={() => updateSubCategoria(row)}/>
                    </Stack>
                  </TableCell>
                </TableRow>
              )) : <></>}
              </TableBody>
            </Table>
          </TableContainer>
          
          {openModal && <SubCategoriaModal handleOpen={openModal} loadSearch={loadSearch} handleClose={OpenCloseModal} params={params} type={type}/>}
      </Box>
    );
}

const SubCategoriaModal = ({handleOpen, handleClose, loadSearch, params, type}) => {
  
    const initialValues = { 
      ID_CATEGORIA: params?.ID_CATEGORIA, CODIGO : '', DESCRIPCION_LARGA: '', DESCRIPCION_CORTA: '', ESTADO: true,
      ID_TIPO_PRODUCTO: 0, IMPUESTOS: '', CUENTA_CONTABLE_1: '', CUENTA_CONTABLE_2: '', CUENTA_CONTABLE_VENTAS: '', VARIACION_MAX: 0, VARIACION_MIN: 0, PORCIONAMIENTO_COCINA: true 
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
    
    const [ tipoProducto, setTipoProducto ] = useState([]);

    const handleInputChange = (e) => {    
      handleInputFormChange(e);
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

    const searchSubCategoria = () => {
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
          queryId: 101,
          params:{ ID_SUB_CATEGORIA: params?.ID_SUB_CATEGORIA || 0, ID_CATEGORIA: data.ID_CATEGORIA},
          fnOk: (resp) => {
            if(resp?.dataObject){
                if( type == 'new' ){
                    setData({...data, ID_TIPO_PRODUCTO: resp.dataObject.ID_TIPO_PRODUCTO});
                }
                else{
                    setData({...resp.dataObject});
                }
            }
            else{
              setData({...data});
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
                loadSearch();
                handleClose()
            }
          });
        }
      }
  
      useEffect(() => {
        cargarTipoProducto();
        searchSubCategoria();
      }, [])
  
      const impuestos = [ {value: 1, label: 'IGV'}, {value: 2, label: 'ISC'} ]
  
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
                  <Controls.SelectComponent label="Tipo de Producto" name="ID_TIPO_PRODUCTO" list={tipoProducto} onChange={handleInputChange} value={data.ID_TIPO_PRODUCTO || 0} />
                  </Grid> 
                  <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                      <Controls.SearchComponent multiple label="Impuestos" list={impuestos} name="IMPUESTOS" value={data.IMPUESTOS || []} onChange={handleInputChange} />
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