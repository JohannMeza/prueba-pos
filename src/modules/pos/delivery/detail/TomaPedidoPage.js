import React, { memo, useEffect, useState } from "react";
import { Box, Grid, Stack, DialogContent, DialogActions, Typography, Button } from "@mui/material";
import IconButton from '@mui/material/IconButton';
import {  BootstrapDialog } from "../../../../framework/components/form/modal/ModalComponent";
import IndexLayout from "../../../../framework/layout/dashboard-layout/IndexLayout";
import TomaPedido from "../../components/TomaPedido";
import CategorySubcategory from "../../components/CategorySubcategory";
import ModificadoresVariantes from "../../components/ModificadoresVariantes";
import FooterComponent from "../admin/FooterComponent";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { useHistory } from "react-router";
import TecladoNumerico from "../../components/TecladoNumerico";

export const TomaPedidoPage = memo(() => {
  const [productos, setProductos] = useState([]);
  const [productSelect, setProductSelect] = useState(null);
  const [ confirmUngroup, setConfirmUngroup] = useState(false);
  const [ openTeclado, setOpenTeclado] = useState(false);
  const [form, setForm] = useState({ cantidad: 0}); 
  const [nameInputNumeric, setNameInputNumeric] = useState('cantidad');
  const { push } = useHistory()

  const handleClose = () => {
    setConfirmUngroup(false);
  }
  
  const toggleDrawer = (newOpen) => () => {
    push("/pos/delivery/delivery-admin")
  };

  const validarProductosDuplicados = () => {
    console.log(productos)
  }

  const headerBar = 
  <Stack spacing={2} justifyContent="center" alignItems="center" direction="row">
      <Box sx={{ width: '58px', height: '40px', borderRadius: '10px', textAlign: "center", alignItems: 'center', pt: 1, backgroundColor: "white", color: '#00011F'}} onClick={toggleDrawer(false)}>  { ICON.BACK } </Box> 
      <Box>  DELIVERY </Box>
  </Stack>;

  useEffect(() => {
    validarProductosDuplicados()
  }, [productos])

  useEffect(() => {
    const productsAddQuantity = productos.map(product => {
      if(product.index === productSelect.index) 
        return { ...product, CANTIDAD: form.cantidad }
      else 
        return { ...product }
    })

    setProductos(productsAddQuantity);
    
  }, [ form.cantidad ]); 

  return (
    <IndexLayout footerBar={<FooterComponent />} headerBar={headerBar}>
      <Grid container spacing={1}>
        <TomaPedido
          productos={productos}
          setProductos={setProductos}
          setProductSelect={setProductSelect}
          setOpenTeclado={setOpenTeclado}
          setConfirmUngroup={setConfirmUngroup}
        />
        {productSelect ? (
          <ModificadoresVariantes
            productos={productos}
            setProductos={setProductos}
            productSelect={productSelect}
            setProductSelect={setProductSelect}
          />
        ) : (
          <CategorySubcategory
            productos={productos}
            setProductos={setProductos}
          />
        )}
      </Grid>
      {confirmUngroup &&
      <ConfirmUngroup 
        handleOpen={confirmUngroup}
        handleClose={handleClose}
      />}
      {openTeclado &&
      <TecladoNumerico 
        openModalTecladoNumerico={openTeclado}
        setOpenModalTecladoNumerico={setOpenTeclado}
        formNumeric={form}
        setFormNumeric={setForm}
        nameInputNumeric={nameInputNumeric}
        setNameInputNumeric={setNameInputNumeric}
      />}
    </IndexLayout>
  );
});

const ConfirmUngroup = ({ handleClose, handleOpen }) => {

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <Box style={{ width: '95%', height: '20px', margin: '10px auto', position: 'relative' }} >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-10px',
              top: '-10px',
              color: "#070942",
            }}
          >
            {ICON.CLOSE}
          </IconButton>
        </Box>
        <DialogContent>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Box style={{ textAlign: 'center', margin: 'auto', marginBottom: '20px', width: '434px' }}>
                <Typography style={{ fontSize: '32px', marginBottom: '20px' }} color="initial">¿Deseas desagrupar?</Typography>
                <Typography style={{ fontSize: '24px' }} color="initial">Se crearán tarjetas independientes de cada uno</Typography>
              </Box>
            </React.Fragment>
          </Grid>
          <DialogActions>
            <Stack
              p={1}
              spacing={2}
              width="100%"
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                className={"button-secondary"}
                variant="contained"
                onClick={() => {
                  handleClose();
                }}
              >
                CANCELAR
              </Button>
              <Button
                className={"button-blue"}
                style= {{ color: '#070942' }}
                variant="contained"
                onClick={() => {
                  alert("confirmado");
                }}
              >
                Confirmar
              </Button>
            </Stack>
          </DialogActions>
        </DialogContent>  
      </BootstrapDialog>
    </>
  )
};