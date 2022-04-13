import React, { useEffect, useState } from 'react';
import { useHistory  } from 'react-router-dom';
import { Button, Paper, Box, Container, Grid, Typography, Divider, Stack, Switch  } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Collapse from "@mui/material/Collapse";
import ModalPisos from './ModalPisosDetailPage';
import ModalAmbiente from './ModalAmbientesDetailPage';
import ModalMesa from './ModalMesasDetailPage';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import { MessageUtil } from '../../../../util/MessageUtil';
import { UserUtil } from '../../../../util/UserUtil';

  const Pisos = (props) => {
  const { row } = props;
  const {ID_PISO} = props;
  const {ID_TIENDA} = props;
  const [open, setOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);

  const inactivarPiso = (ID) => {       
    LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 51,
        params: {ID_USER: UserUtil.getUserId(), ID_PISO: ID},
        fnOk: (resp) => {
            let message = resp?.message;
            props.cargarData();
            MessageUtil('success','En Hora Buena', message);   
        }
    });
  }    

  return (
    <>
    <React.Fragment>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">{row.NOMBRE}</TableCell>
        <TableCell align="right">{row.NOMBRE_CORTO}</TableCell>
        <TableCell align="right">
          <Switch inputProps={{ 'aria-label': 'controlled' }} onClick={() => inactivarPiso(row.ID)} checked={row.ESTADO}/>
        </TableCell>
        <TableCell align="right"></TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Ambientes - {row.NOMBRE}
              </Typography>
              <Table aria-label="collapsible table" size="small">
                <TableHead>
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell>Nombre Ambiente</TableCell>
                    <TableCell align="right">Nombre Corto</TableCell>
                    <TableCell align="right">Estado</TableCell>
                    <TableCell align="right">
                      <Button color="success" variant="contained" startIcon={<AddIcon />} 
                      onClick={() => setOpenModal(!openModal)} > Ambiente 
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(JSON.parse(row.AMBIENTES)).map((AMBIENTES) => (                    
                      <Ambientes key={row.ID} row={AMBIENTES} cargarData={props.cargarData}/>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      <ModalAmbiente handleOpen={openModal} handleClose={()=>{setOpenModal(false)}} Id_Piso={ID_PISO} cargarData={props.cargarData} />
    </React.Fragment>
    </>
  );
}

  const Ambientes = (props) => {  
  const { row } = props;
  const [open, setOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);

  return (
    <>
    <React.Fragment>
      <TableRow key={row.date}>
        <TableCell component="th" scope="row">
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
          {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{row.NOMBRE}</TableCell>
        <TableCell align="right">{row.NOMBRE_CORTO}</TableCell>
        <TableCell align="right">
          <Switch inputProps={{ 'aria-label': 'controlled' }} checked={row.ESTADO}/>
        </TableCell>
        <TableCell align="right"></TableCell>
      </TableRow>

      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Mesas - {row.NOMBRE}
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>                
                    <TableCell>Nombre Mesa</TableCell>
                    <TableCell align="right">Nombre Corto</TableCell>
                    <TableCell align="right">Cantidad</TableCell>
                    <TableCell align="right">Estado</TableCell>
                    <TableCell align="right">
                      <Button color="success" variant="contained" startIcon={<AddIcon />} 
                      onClick={() => setOpenModal(!openModal)}> Mesa 
                      </Button>            
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.MESAS.map((mesa) => (
                    <Mesas key={row.ID} row={mesa} />
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      <ModalMesa handleOpen={openModal} handleClose={()=>{setOpenModal(false)}} Id_Ambiente={row.ID} cargarData={props.cargarData} />              
    </React.Fragment>
    </>
  );
}

  const Mesas = (props) => {  
  const { row } = props;
  // const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow key={row.ID}>
        <TableCell>{row.NOMBRE}</TableCell>
        <TableCell align="right">{row.NOMBRE_CORTO}</TableCell>
        <TableCell align="right">{row.CANTIDAD}</TableCell>
        <TableCell align="right">
          <Switch inputProps={{ 'aria-label': 'controlled' }} checked={row.ESTADO}/>
        </TableCell>
        <TableCell align="right"></TableCell>
      </TableRow>
    </React.Fragment>
  );
}

const Data2 = [
  {
    ID: 1,
    NOMBRE: "PISO 1",
    NOMBRE_CORTO: "P1",
    ESTADO: true,
    AMBIENTES: [
      {
        ID: 1,
        NOMBRE: "SALON",
        NOMBRE_CORTO: "SALON",
        ESTADO: true,
        MESAS: [
          {
            ID: 1,
            NOMBRE: "Mesa 01",
            NOMBRE_CORTO: "M1",
            CANTIDAD: 3,
            ESTADO: true,
          },
          {
            ID: 1,
            NOMBRE: "Mesa 02",
            NOMBRE_CORTO: "M2",
            CANTIDAD: 4,
            ESTADO: true,
          }
        ]
      },
      {
        ID: 2,
        NOMBRE: "TERRAZA",
        NOMBRE_CORTO: "TERRAZA",
        ESTADO: true,
        MESAS: [
          {
            ID: 1,
            NOMBRE: "Mesa 01",
            NOMBRE_CORTO: "M1",
            CANTIDAD: 3,
            ESTADO: true,
          },
          {
            ID: 1,
            NOMBRE: "Mesa 02",
            NOMBRE_CORTO: "M2",
            CANTIDAD: 4,
            ESTADO: true,
          }
        ]
      }
    ]
  }
];

const ListaDistribucionDetailPage = ({title, columns, params}) => {
  const [open, setOpen] = React.useState(false);
  const [ Data, setListTable ] = useState([]); 

  const cargarData = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SEARCH_BASE(),
      queryId: 25,
      params:{ id: params?.ID_TIENDA },
      fnOk: (resp) => {        
          let response = resp.dataList || [];
          setListTable(response)
      }
     });
  }

  useEffect(() => {
    cargarData();
  }, []);


  return (
    <>
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table" size="small">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Nombre Piso</TableCell>
            <TableCell align="right">Nombre Corto</TableCell>
            <TableCell align="right">Estado</TableCell>   
            <TableCell align="right">
              <Button color="success" variant="contained" startIcon={<AddIcon />} 
              onClick={() => setOpen(!open)} > Piso 
              </Button>            
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {Data.map((row) => (
            <Pisos key={row.ID} row={row} ID_PISO={row.ID} ID_TIENDA={params?.ID_TIENDA} cargarData={cargarData}/>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
     <ModalPisos handleOpen={open} handleClose={()=>{setOpen(false)}} Id_Tienda={params?.ID_TIENDA} cargarData={cargarData} />
     </>
  );
}

export default ListaDistribucionDetailPage;