import React, { memo, useState } from "react";

import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";

import TomaPedido from "../../components/TomaPedido";
import SeleccionCombos from "../../components/SeleccionCombos";
import CategorySubcategory from "../../components/CategorySubcategory";
import FechaEntregaPedido from "../../components/FechaEntregaPedido";
import EditarEntregaPedido from "../../components/EditarEntregaPedido";
import Modificadores from "../../components/Modificadores";
import ProgramarPedido from "../../components/ProgramarPedido";
import RealizarPago from "../../components/RealizarPago";
import ProcesoPago from "../../components/ProcesoPago";
import EmisionCredito from "../../components/EmisionCredito";
import ResumenTurno from "../../components/ResumenTurno";

import AperturaDia from "./AperturaDia";
import TomaPedidos from "./TomaPedidos";
import CobroClientes from "./CobroClientes";
import AplicacionDescto from "./AplicacionDescto";
import Documentos from "./Documentos";
import DocumentosComprobantes from "./DocumentosComprobantes";
// import BoletaElectronica from "./BoletaElectronica";
import CierreCaja from "./CierreCaja";
import { Button, Grid, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import Controls from "../../../../framework/components/Controls";
import SepararCuentas from "../../components/SepararCuentas";
import BoletaElectronica from "../../components/BoletaElectronica";
import { ICON } from "../../../../framework/components/form/icons/Icons";


export const AdministradorAdminPage = memo(() => {    
  const [open, setOpen] = useState(false);

  const [openModal, setOpenModal] = useState(null);
  const [openModalPedidos, setOpenModalPedidos] = useState(null);
  const [openModalDesct, setOpenModalDesct] = useState(null);
  const [openModalSeparar, setOpenModalSeparar] = useState(null);
  const [openModalTransf, setOpenModalTransf] = useState(null);
  const [openModalPago, setOpenModalPago] = useState(null);
  const [openModalDocumentos, setOpenModalDocumentos] = useState(null);
  const [openModalNotaCredito, setOpenModalNotaCredito] = useState(null);
  const [openModalComprobantes, setOpenModalComprobantes] = useState(null);
  const [openModalBoletaElec, setOpenModalBoletaElec] = useState(null);
  const [openModalEmisionNotaCredio, setOpenModalEmisionNotaCredito] = useState(null);
  const [openModalCierreCaja, setOpenModalCierreCaja] = useState(null);

  const footerBar = 
  <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row">
      <Box sx={{width: '85%'}}>
          <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1, overflowX: 'auto'}}>
              <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> APLICA DSCT </Typography> </Box> 
              <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> UNIÓN CNTS. </Typography> </Box>
              <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> TRANFERIR P. </Typography> </Box>
              <Box sx={{minWidth: '155px', minHeight: '35px', border: 1, borderColor: 'white', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> SEPARACIÓN </Typography> </Box>
          </Stack>
      </Box>
      <Box sx={{width: '15%'}}>
          <Stack spacing={1} justifyContent="flex-start" alignItems="center" direction="row" sx={{p:1}}>
              <Box sx={{width: '155px', height: '35px', border: 1, backgroundColor: 'white', color: '#00011F', textAlign: 'center', alignItems: 'center'}}> <Typography sx={{marginTop: '5px'}}> NUEVO PEDIDO </Typography> </Box>
          </Stack>
      </Box>
  </Stack>;

  return (
    <IndexLayout footerBar={(!open) && footerBar}>
      {/* <RealizarPago /> */}
      {/* <TomaPedido /> */}
      {/* <ProgramarPedido /> */}
      
      {/* <ProcesoPago /> */}
      {/* <CategorySubcategory /> */}
      {/* <Modificadores /> */}
      {/* <FechaEntregaPedido /> */}
      {/* <EditarEntregaPedido /> */}


      <Controls.ButtonComponent title="Apertura del dia" onClick={() => setOpenModal(true)} />
      <Controls.ButtonComponent title="Toma De Pedidos" onClick={() => setOpenModalPedidos(true)} />
      <Controls.ButtonComponent title="Aplicacion Descuentos" onClick={() => setOpenModalDesct(true)} />
      <Controls.ButtonComponent title="Separar Cuentas" onClick={() => setOpenModalSeparar(true)} />
      <Controls.ButtonComponent title="Transferencias de productos" onClick={() => setOpenModalTransf(true)} />
      <Controls.ButtonComponent title="Realizar Pago" onClick={() => setOpenModalPago(true)} />
      <Controls.ButtonComponent title="Nota de Credito" onClick={() => setOpenModalNotaCredito(true)} />
      <Controls.ButtonComponent title="Comprobantes" onClick={() => setOpenModalComprobantes(true)} />
      <Controls.ButtonComponent title="Boleta Electronica" onClick={() => setOpenModalBoletaElec(true)} />
      <Controls.ButtonComponent title="Emision Nota Credito" onClick={() => setOpenModalEmisionNotaCredito(true)} />
      <Controls.ButtonComponent title="Cierre Caja" onClick={() => setOpenModalCierreCaja(true)} />

      {openModal && <AperturaDiaModal openModal={openModal} setOpenModal={setOpenModal} />}
      {openModalPedidos && <TomaPedidosModal openModal={openModalPedidos} setOpenModal={setOpenModalPedidos} /> }
      {openModalDesct && <AplicacionDesctoModal openModal={openModalDesct} setOpenModal={setOpenModalDesct} /> }
      {openModalSeparar && <SepararCuentasModal openModal={openModalSeparar} setOpenModal={setOpenModalSeparar} /> }
      {openModalTransf && <TransferenciaProductosModal openModal={openModalTransf} setOpenModal={setOpenModalTransf} /> }
      {openModalPago && <CobroClientesModal openModal={openModalPago} setOpenModal={setOpenModalPago} /> }
      {openModalDocumentos && <DocumentosModal openModal={openModalDocumentos} setOpenModal={setOpenModalDocumentos} /> }
      {openModalNotaCredito && <NotaCreditoModal openModal={openModalNotaCredito} setOpenModal={setOpenModalNotaCredito} /> }
      {openModalComprobantes && <ComprobantesModal openModal={openModalComprobantes} setOpenModal={setOpenModalComprobantes} /> }
      {openModalBoletaElec && <BoletaElectronicaModal openModal={openModalBoletaElec} setOpenModal={setOpenModalBoletaElec} /> }
      {openModalEmisionNotaCredio && <EmisionNotaCreditoModal openModal={openModalEmisionNotaCredio} setOpenModal={setOpenModalEmisionNotaCredito} /> }
      {openModalCierreCaja && <CierreCajaModal openModal={openModalCierreCaja} setOpenModal={setOpenModalCierreCaja} /> }
      
      {/* <BoletaElectronica />
      <CategorySubcategory />
      <EditarEntregaPedido />
      <EmisionCredito />
      <FechaEntregaPedido />
      <Modificadores />
      <ProcesoPago />
      <TomaPedidos />
      <ProgramarPedido />
      <RealizarPago />
      <ResumenTurno />
      <SeleccionCombos />
      <SepararCuentas />
      <TomaPedido /> */}

      {/* <AplicacionDescto /> */}
      {/* <CobroClientes /> */}
      {/* <Documentos /> */}
      {/* <DocumentosComprobantes /> */}
      {/* <CierreCaja /> */}
    </IndexLayout>
  );
});

const AperturaDiaModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <AperturaDia />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const TomaPedidosModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <TomaPedidos />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const AplicacionDesctoModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <TomaPedido />
          <CategorySubcategory />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const SepararCuentasModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <TomaPedido />
          <SepararCuentas />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const TransferenciaProductosModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <RealizarPago />
          <SepararCuentas />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const CobroClientesModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <RealizarPago />
          <ProcesoPago />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const DocumentosModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Documentos />
      </Box>
    </Controls.ModalComponent>
  );
};

const NotaCreditoModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <RealizarPago />
          <EmisionCredito />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const ComprobantesModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <DocumentosComprobantes />
      </Box>
    </Controls.ModalComponent>
  );
};

const BoletaElectronicaModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <RealizarPago />
          <BoletaElectronica />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const EmisionNotaCreditoModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <RealizarPago />
          <EmisionCredito />
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

const CierreCajaModal = ({ openModal, setOpenModal }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      maxWidth={"xl"}
    > 
      <Box sx={{ minWidth: "1200px" }}>
        <Grid container spacing={2}>
          <ResumenTurno />
          <Grid item xs={6} sx={{ height: "80vh" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              spacing={1}
              sx={{ padding: "5px 0" }}
            >
              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.PERSON}</span>
                  <span>RESUMEN</span>
                </Stack>
              </Button>

              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.PERSON}</span>
                  <span>DETALLES</span>
                </Stack>
              </Button>

              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.PRINT}</span>
                  <span>DESCARGAR</span>
                </Stack>
              </Button>

              <Button variant="outlined">
                <Stack direction="column" spacing={0}>
                  <span>{ICON.DELETE}</span>
                  <span>OBSERVACION</span>
                </Stack>
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Controls.ModalComponent>
  );
};

export default AdministradorAdminPage;