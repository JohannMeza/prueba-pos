import React, { useEffect, useState, useContext, memo } from 'react';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid,
    ButtonGroup, Typography, Button } from '@mui/material';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import { List_Filtros } from "../../../../constants/combosConstants";
import { MessageUtil } from '../../../../util/MessageUtil';
import TomaPedido  from '../../components/TomaPedido';
import Modificadores from "../../components/Modificadores";
import CategorySubcategory from "../../components/CategorySubcategory";
// import TomaPedido from "../../components/TomaPedido";

export const NuevoPedidoPage = memo(() => {
    //Con el context accederemos a los permisos o roles, tambien al loader general para cargas
    const [ form, handleInputChange, reset,setData ] = useForm({ID_TIENDA:0, DESDE: DateUtil.getFirstDate, HASTA: DateUtil.getDateFormat(0), ID_TIENDA_AREA_ALMACEN: 0, ID_ESTADO: 1});
    const [ list, setList ] = useState([]);
    const [ pagination, setPagination ] = useState( { rowsPerPage: 10, page: 0, total: 0 } );
    const [ ambiente, setAmbiente ] = useState(1);
    const [productos, setProductos] = useState([])
    const { push } = useHistory();


    const [ openGrupo, setOpenGrupo ] = useState(false);
    const [ openSubGrupo, setOpenSubGrupo ] = useState(false);

    const headerBar = 
    <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
        <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F', cursor: 'pointer'}} onClick={() => push(`/pos/salon/salon-admin`)}>  { ICON.BACK } </Box> 
        <Box>  TOMA DE PEDIDO </Box>
    </Stack>;

    const footerBar = 
    <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
        <Box sx={{width: '85%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}} > 
                    <Typography sx={{marginTop: '5px'}}> APLICA DSCT </Typography> 
                </Box> 
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}
                > 
                    <Typography sx={{marginTop: '5px'}}> SEPARA CTA </Typography> 
                </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}> 
                    <Typography sx={{marginTop: '5px'}}> OPTION 1 </Typography> 
                </Box>
                <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}
                onClick={() => MessageUtil('warning','Advertencia', 'Trabajando...')}> 
                    <Typography sx={{marginTop: '5px'}}> OPTION 2 </Typography> 
                </Box>
            </Stack>
        </Box>
        <Box sx={{width: '15%'}}>
            <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1}}>
                <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center', cursor: 'pointer'}}> <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> </Box>
            </Stack>
        </Box>
    </Stack>;

    const onClickGrupo = () => {
        setOpenGrupo(true);
    }

    
    const onClickSubGrupo = () => {
        setOpenSubGrupo(true);
    }


    return (
        <IndexLayout footerBar={footerBar} headerBar={headerBar}>
            <Grid container spacing={1}>
  
                {/* <TomaPedido /> */}
                {/* <TomaPedido
                productos={productos}
                setProductos={setProductos}
<<<<<<< HEAD
                />
   */}
=======
                /> */}
  
>>>>>>> origin/master
                
                <CategorySubcategory
                productos={productos}
                setProductos={setProductos}
                />
            </Grid>            
         </IndexLayout>
    );
});
