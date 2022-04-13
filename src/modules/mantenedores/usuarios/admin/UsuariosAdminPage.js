import React from 'react';
import { useHistory  } from 'react-router-dom'
import { TextField, Button, Paper, Box, Container, Grid, Typography, Divider, Stack  } from '@mui/material';
import Search from "@material-ui/icons/Search";
import { Add } from '@material-ui/icons';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import TableAdminUsuarios from './TableAdminUsuarios';

export const UsuariosAdminPage = () => {
    const { push } = useHistory()
    
    const data = [
        { id: 1, name: "Mohammad", surname: "Faisal", birthYear: 1995 },
        { id: 2, name: "Nayeem Raihan ", surname: "Shuvo", birthYear: 1994 },
      ];
      
      const headTable = [
        { name: 'Nombres'},
        { name: 'Usuario'},
        { name: 'Opciones'},
      ];
        return (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <Stack spacing={2} direction="row" justifyContent="flex-end" alignItems="baseline">
                            <Button color="success" variant="contained" startIcon={<Add />} onClick={() => push('/mantenedores/usuarios/usuarios')} > Nuevo </Button>
                        </Stack>
                        <br/> 
                        <Box >
                            <Title>Usuarios</Title>
                            <br/>    
                            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 2, sm: 4, md: 6, lg: 8, xl: 12 }}>
                                <Grid item>
                                <TextField id="outlined-basic" label="Usuario" variant="outlined" size="small"/>
                                </Grid>
                                <Grid item> 
                                    <TextField id="outlined-basic" label="Nombre" variant="outlined" size="small"/>
                                </Grid>
                                <Grid item> 
                                    <TextField id="outlined-basic" label="Apellido" variant="outlined" size="small"/>
                                </Grid>
                            </Grid>
                        </Box>
                        <br/> 
                        <Stack spacing={2} direction="row" justifyContent="center" alignItems="center">
                            <Button color="primary" variant="contained" startIcon={<Search />} > Buscar </Button>
                        </Stack>
                    </React.Fragment>
                </Paper>
                <br/>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <React.Fragment>
                        <TableAdminUsuarios columns={headTable}/>
                    </React.Fragment>
                </Paper>
              </Grid>
            </Grid>
                       
            // <br/> */}
                // <MaterialTable title="Listado" columns={columns} data={data} 
                //  actions={[
                //     {
                //       icon: 'edit',
                //       tooltip: 'Editar',
                //       onClick: (event, rowData) => push(`/mantenedores/usuarios/usuarios/${rowData.id}`)
                //     },
                //     rowData => ({
                //       icon: 'delete',
                //       tooltip: 'Delete User',
                //       onClick: (event, rowData) => alert("You want to delete " + rowData.name),
                //       hidden: rowData.surname == "Faisal"
                //     })
                //   ]}
                // options={{
                //     exportButton: true,
                //     sorting: true,
                //     actionsColumnIndex: -1
                // }}
                // localization={{
                //     pagination: {
                //         labelDisplayedRows: '{from}-{to} de {count}'
                //     },
                //     toolbar: {
                //         nRowsSelected: '{0} row(s) selected',
                //         searchPlaceholder: 'Buscar',
                //         searchTooltip: 'Buscar'
                //     },
                //     header: {
                //         actions: 'Acciones',
                //     },
                //     body: {
                //         emptyDataSourceMessage: 'No hay datos a mostrar',
                //         filterRow: {
                //             filterTooltip: 'Filtros'
                //         }
                //     }
                // }}
                // /> 
            // {/* </div> */}
        );
}
