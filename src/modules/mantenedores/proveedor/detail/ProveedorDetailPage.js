import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Table, TableBody, TableCell, TableContainer, TableHead, Grid, Stack, TableRow, Paper, Box, Typography, Switch} from '@mui/material';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { ButtonComponent, ButtonIconComponent } from '../../../../framework/components/form/button/ButtonComponent';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import SelectComponent from '../../../../framework/components/form/select/SelectComponent';
import InputComponent from '../../../../framework/components/form/input/InputComponent';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';
import AuditoriaComponent from '../../../../framework/components/form/footer/AuditoriaComponent';
import { UrlUtil } from '../../../../util/UrlUtil';
import { ModalComponent } from '../../../../framework/components/form/modal/ModalComponent';
import { useForm } from '../../../../hooks/useForm';

export const ProveedorDetailPage = () => {
    const { push } = useHistory();  
    const [ data, handleInputChange, reset, setData ] = useForm({ FLG_ESTADO: true, ID_PROVEEDOR: 0, CODIGO: '', ID_TRIBUTARIO: '', RAZON_SOCIAL: '', RAZON_COMERCIAL: '' , CODIGO_SAP: '', DIAS_CREDITO: '', DIRECCION: '',CIUDAD: '',PAIS: '', ID_DOCUMENTO_COMPRA: 0,FLG_DETRACCION: false, MONTO_DETRACCION: 0, CONTACTOS: [] });
    const { FLG_ESTADO, ID_PROVEEDOR, CODIGO, ID_TRIBUTARIO, RAZON_SOCIAL, RAZON_COMERCIAL, CODIGO_SAP, DIAS_CREDITO, DIRECCION, CIUDAD, PAIS, ID_DOCUMENTO_COMPRA, FLG_DETRACCION, MONTO_DETRACCION, CONTACTOS} = data;    
    const [ openModal, setOpenModal ] = useState(false);
    const [ documentosCompra, setDocumentosCompra ] = useState([]);

    const handleModalContacto = () => setOpenModal(!openModal);

    const id = UrlUtil.getLastPath(window.location.pathname);

    const backUrl = () => push('/mantenedores/proveedor/proveedor-admin'); 

    const save = () => {       
        if(data.RAZON_SOCIAL == ''){
            return MessageUtil("warning","Alerta", "Razón Social es Requerido!");
        }
        if(data.ID_TRIBUTARIO == ''){
            return MessageUtil("warning","Alerta", "ID Tributario es Requerido!");
        }
        if(data.DIRECCION == ''){
            return MessageUtil("warning","Alerta", "Dirección es Requerido!");
        }
        if(data.CIUDAD == ''){
            return MessageUtil("warning","Alerta", "Ciudad es Requerido!");
        }
        if(data.PAIS == ''){
            return MessageUtil("warning","Alerta", "País es Requerido!");
        }
        if(data.ID_DOCUMENTO_COMPRA == 0){
            return MessageUtil("warning","Alerta", "Debe Seleccionar Documento de Compra!");
        }

        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
            queryId: 58,
            params: {...data, ID_PROVEEDOR: (id === 'new') ? 0 : id, CONTACTOS: JSON.stringify(CONTACTOS)},
            fnOk: (resp) => {
                let message = resp?.message;
                if(resp?.error){
                    backUrl();
                    return MessageUtil("error","Ocurrió un Error", message);
                } 
                else {
                    backUrl();
                    return MessageUtil("success","En Hora buena!", message);
                }
            }
        });
    }

    const loadDocumentoCompra = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 153,
            fnOk: (resp) => {
                setDocumentosCompra(resp.dataList);
            }
        });
    }
    
    const deleteRow = (row) => {
        let contacts = CONTACTOS;
        if(row.ID_PROVEEDOR_CONTACTO == 0){
            contacts.map((x,idx) => {
                if ( x.ID === row.ID  && x.ID_PROVEEDOR_CONTACTO === row.ID_PROVEEDOR_CONTACTO) {
                    contacts.splice(idx, 1); 
                }
                x.ID = idx + 1;
            })      
            setData(data, "CONTACTOS", contacts); 
            return MessageUtil('success','En Hora Buena!', 'Eliminado Correctamente!');
        }
        else{
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 154,
                params: { ID_PROVEEDOR_CONTACTO: row.ID_PROVEEDOR_CONTACTO},
                fnOk: (resp) => {
                    let message = resp?.message;
                    if(resp?.error){
                        return MessageUtil("error","Ocurrió un Error", message);
                    } 
                    else {
                        return MessageUtil("success","En Hora buena!", message);
                    }
                }
            });
        }
        searchProveedor();
    }

    const searchProveedor = () => {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
            queryId: 69,
            params:{ ID_PROVEEDOR: (id === 'new') ? 0 : id },
            fnOk: (resp) => {
                let response = {...resp.dataObject};            
                if(resp?.dataObject){
                    setData({...resp?.dataObject, CONTACTOS: JSON.parse(resp?.dataObject?.CONTACTOS)})
                }
                else{
                    setData({...data})
                }
            }
        });
    }

    const ModalAddContacto = ({ handleOpen, handleClose }) => {
        const [ contacto, handleFormContactoChange, reset ] = useForm({ ID_PROVEEDOR_CONTACTO: 0, NOMBRE_CONTACTO: '', TELEFONO: '',  EMAIL: '', CARGO: '',  FLG_RECEPTOR: true, ID: parseInt(CONTACTOS.length + 1) } );   
        const { ID_PROVEEDOR_CONTACTO, NOMBRE_CONTACTO, TELEFONO, EMAIL, CARGO, FLG_RECEPTOR, ID } = contacto;
    
        const AddContacto = () => {
            if(NOMBRE_CONTACTO == ''){
                return MessageUtil('warning', 'Alerta!', 'Contacto es requerido!');
            }
            if(TELEFONO == ''){
                return MessageUtil('warning', 'Alerta!', 'Teléfono es requerido!');
            }
            if(EMAIL == ''){
                return MessageUtil('warning', 'Alerta!', 'Correo es requerido!');
            }
            if(CARGO == ''){
                return MessageUtil('warning', 'Alerta!', 'Cargo es requerido!');
            }

            setData(data, "CONTACTOS", [...CONTACTOS, contacto]);
            handleClose();
        }
    
        return (
            <ModalComponent handleOpen={handleOpen} handleClose={handleClose} title="Añadir Contacto" maxWidth="xs">
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <InputComponent label="Nombre Contacto" name="NOMBRE_CONTACTO" onChange={handleFormContactoChange} value={NOMBRE_CONTACTO || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}>
                        <InputComponent label="Teléfono" name="TELEFONO" onChange={handleFormContactoChange} value={TELEFONO || ''} type="number"/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}>
                        <InputComponent label="Cargo" name="CARGO" onChange={handleFormContactoChange} value={CARGO || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <InputComponent label="Correo Electrónico" name="EMAIL" onChange={handleFormContactoChange} value={EMAIL || ''}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Grid item xs={12} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                <Typography>¿Recibe Documento? </Typography>
                            </Grid>
                            <Grid item xs={6} sm={3} md={3} lg={3} xl={3} xxl={3}>
                                <Switch name="FLG_RECEPTOR" checked={FLG_RECEPTOR ? FLG_RECEPTOR : false} onChange={handleFormContactoChange} size="small"/>
                            </Grid>
                            <Grid item xs={6} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                <Typography>{ (FLG_RECEPTOR) ? ' Activado' : 'Desactivado'}</Typography>
                            </Grid>
                        </Stack>                 
                    </Grid>
                </Grid>
                <br/>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <React.Fragment>
                            <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                <ButtonComponent title="Volver" className="button-secondary" icon={ICON.BACK} onClick={handleClose} />
                                <ButtonComponent title="Guardar" className="button-blue" icon={ICON.SAVE} onClick={AddContacto} />
                            </Stack>
                        </React.Fragment>
                    </Grid>
                </Grid>
            </ModalComponent>
        )
    }

    useEffect(() => {   
        loadDocumentoCompra();  
        searchProveedor(); 
    }, []);


    return (
        <>
            <Grid container spacing={2} >
                {/**Datos Generales del Proceso */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ paddingTop: 2, paddingBottom: 2, paddingLeft: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <Title>Datos del Proveedor</Title>
                                <div className='div-header-new'>
                                    <div className='div-correlativo'> {(id === 'new') ? 'Nro. Código autogenerado' : CODIGO}  </div>
                                    <div className='div-new-update'> { (id === 'new') ? 'NUEVO' : 'EDICIÓN' } </div>
                                </div>  
                                <br/>    
                                <Grid container spacing={2} sx={{ paddingRight: 2 }}>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                <Typography>Estado: </Typography>
                                            </Grid>
                                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                <Switch name="FLG_ESTADO" checked={FLG_ESTADO ? FLG_ESTADO : false} onChange={handleInputChange}/>
                                            </Grid>
                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                <Typography>{ (FLG_ESTADO) ? 'Activado' : 'Inactivo'}</Typography>
                                            </Grid>
                                        </Stack>                              
                                    </Grid>  
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="ID Tributario" name="ID_TRIBUTARIO" onChange={handleInputChange} value={ ID_TRIBUTARIO }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Razón Social" name="RAZON_SOCIAL" onChange={handleInputChange} value={ RAZON_SOCIAL }/>
                                    </Grid> 
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Razón Comercial" name="RAZON_COMERCIAL" min="0" onChange={handleInputChange} value={ RAZON_COMERCIAL }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Código SAP" name="CODIGO_SAP" onChange={handleInputChange} value={ CODIGO_SAP }/>
                                    </Grid> 
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                <Typography>Días de Credito: </Typography>
                                            </Grid>
                                            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                <InputComponent type="number" name="DIAS_CREDITO" onChange={handleInputChange} value={ DIAS_CREDITO }/>
                                            </Grid>
                                        </Stack>
                                    </Grid> 
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Dirección" name="DIRECCION" onChange={handleInputChange} value={ DIRECCION }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Ciudad" name="CIUDAD" onChange={handleInputChange} value={ CIUDAD }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Pais" name="PAIS" onChange={handleInputChange} value={ PAIS }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <SelectComponent list={documentosCompra} label="Documento Generado de Compra" name="ID_DOCUMENTO_COMPRA" onChange={handleInputChange} value={ ID_DOCUMENTO_COMPRA }/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                                                <Typography>Detracción: </Typography>
                                            </Grid>
                                            <Grid item xs={2} sm={2} md={2} lg={2} xl={2} xxl={2}>
                                                <Switch name="FLG_DETRACCION" checked={FLG_DETRACCION ? FLG_DETRACCION : false} onChange={handleInputChange}/>
                                            </Grid>
                                            <Grid item xs={4} sm={4} md={4} lg={4} xl={4} xxl={4}>
                                                <Typography>{ (FLG_DETRACCION) ? 'Activado' : 'Inactivo'}</Typography>
                                            </Grid>
                                        </Stack>                                                            
                                    </Grid>
                                    <Grid item xs={12} sm={6} md={6} lg={4} xl={4} xxl={4}>
                                        <InputComponent label="Monto Destracción" name="MONTO_DETRACCION" type="number" disabled={!FLG_DETRACCION} onChange={handleInputChange} value={ (FLG_DETRACCION) ? MONTO_DETRACCION: 0.00 }/>
                                    </Grid> 
                                </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
                {/**Ingreso de Artículos */} 
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box>
                                <Title>Contacto</Title>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <TableContainer component={Paper}>
                                            <Table size="small">
                                                <TableHead className={"header-table"}>
                                                    <TableRow>
                                                        <TableCell align="center">NOMBRE CONTACTO</TableCell>
                                                        <TableCell align="center">TELÉFONO</TableCell>
                                                        <TableCell align="center">CORREO ELECTRÓNICO</TableCell>
                                                        <TableCell align="center">RECEPTOR DE DOCUMENTO</TableCell>
                                                        <TableCell align="center">CARGO</TableCell>
                                                        <TableCell align="center"><ButtonComponent title="AÑADIR" className="button-principal" icon={ICON.ADD} onClick={handleModalContacto} /></TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {(CONTACTOS?.length > 0) ? CONTACTOS?.map((row,i) => (
                                                        <TableRow key={`${UserUtil.getKey()}_${row.ID_PROVEEDOR_CONTACTO}_${i}`}>
                                                            <TableCell align="center">{row.NOMBRE_CONTACTO}</TableCell>
                                                            <TableCell align="center">{row.TELEFONO}</TableCell>
                                                            <TableCell align="center">{row.EMAIL}</TableCell>
                                                            <TableCell align="center">{(row.FLG_RECEPTOR) ? 'Activado' : 'Desactivado'}</TableCell>
                                                            <TableCell align="center">{row.CARGO}</TableCell>
                                                            <TableCell align="center"> 
                                                                <Stack direction="row" spacing={1} alignItems="center">
                                                                    <ButtonIconComponent title="Eliminar" color="error" icon={ICON.DELETE} onClick={() => deleteRow(row)}/>
                                                                </Stack>
                                                            </TableCell>
                                                        </TableRow>
                                                    )) : <></>}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Grid>
                                </Grid>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
            <br/>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }} >
                        <React.Fragment>
                            <Box >
                                <AuditoriaComponent value={data}/>
                                <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                                    <ButtonComponent title="VOLVER" className="button-secondary" icon={ICON.BACK} onClick={backUrl} />
                                    <ButtonComponent title="GUARDAR" className="button-blue" icon={ICON.SAVE} onClick={save} />
                                </Stack>
                            </Box>
                        </React.Fragment>
                    </Paper>
                </Grid>
            </Grid>
            { (openModal) ? <ModalAddContacto handleOpen={openModal} handleClose={handleModalContacto}/> : null }
        </>
    )
}

