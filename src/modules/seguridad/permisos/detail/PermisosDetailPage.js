import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import {Search, Save, Back} from "@material-ui/icons";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { Button, Paper, Box, Container, Grid, Typography, Divider,Stack, MenuItem, InputLabel, FormControl   } from '@mui/material';
import { UrlUtil } from '../../../../util/UrlUtil';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import CheckboxTree from 'react-checkbox-tree';
import 'react-checkbox-tree/lib/react-checkbox-tree.css';
import { UserUtil } from '../../../../util/UserUtil';

export class PermisosDetailPage extends React.Component {
    state = {
        nodes: [],
        checked: [],
        expanded: [],
    };

    cargarTablaWithParam () {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 81,
            fnOk: (resp) => {
                const listamenu = resp.dataList;
                let menuParents = [];
                let menuResult = [];
                if (listamenu.length > 0) {
                    menuParents = listamenu.filter((menu, index) => menu.TIPO_OPCION === 1);
                    menuParents.forEach(element => {
                        let tempChildren = listamenu.filter((child, idx) => child.ID_OPCION_PADRE === element.value);
                        tempChildren.sort((a, b) => a.ORDEN - b.ORDEN);
                        if (tempChildren.length > 0) {
                            element['children'] = tempChildren;
                        }
                    });
                    const menuResult = menuParents.filter(e => (!e.ID_OPCION_PADRE || e.ID_OPCION_PADRE == 0) && e.fields?.length > 0);
                    menuResult.sort((a, b) => a.ORDEN - b.ORDEN);
                }

                this.setState({nodes: menuParents})
            }
        });
    }

    cargarChecksWithParam () {
        LoadUtil.loadByQueryId({
            url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
            queryId: 83,
            params: { ID_PERFIL: localStorage.getItem('id')},
            fnOk: (resp) => {
                const listamenu = resp.dataList;

                const array = listamenu.map( x => { return x.ID_OPCION })
                
                this.setState({checked: array})
                this.setState({expanded: array})
            }
        });
    }

    componentDidMount(){
        this.cargarTablaWithParam();
        this.cargarChecksWithParam();
    }

    render() {
        const { checked, expanded, nodes } = this.state;
        
        const id = localStorage.getItem('id');

        const save = (array_select) => {
            const props = this.props;
            const select = array_select.map( x =>{
                return { ID_OPCION: x}
            })
            debugger;
            LoadUtil.loadByQueryId({
                url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
                queryId: 84,
                params: { ID_PERFIL: id, OPCIONES: JSON.stringify(select), ID_USER: UserUtil.getUserId()},
                fnOk: (resp) => {
                    let message = resp?.message;
                    MessageUtil('success','En Hora Buena', message);
                    props.history.push('/seguridad/permisos/permisos-admin');
                }
            });
        }

        return (
            <>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <br/> 
                        <Box >
                            <Title>Permisos</Title>
                            <Divider/>
                            <br/>    
                            <CheckboxTree
                                checked={checked}
                                expanded={expanded}
                                iconsClass="fa5"
                                nodes={nodes || []}
                                onCheck={(checked) => {
                                    this.setState({ checked });
                                }}
                                onExpand={(expanded) => {
                                    this.setState({ expanded });
                                }}
                                nativeCheckboxes={true}
                                showExpandAll={true}
                            />
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<ArrowBackIcon />} onClick={() => {
                                const props = this.props;
                                props.history.push('/seguridad/permisos/permisos-admin');
                            }} > Volver </Button>
                            <Button color="success" variant="contained" startIcon={<Save />} onClick={() => save(checked) } > Guardar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
            </>
            
        );
    }
}
