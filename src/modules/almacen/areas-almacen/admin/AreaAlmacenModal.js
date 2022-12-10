import React, { useState } from "react";
import {
  Button,
  Grid,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Switch,
  Box,

} from "@mui/material";
import { Save } from "@material-ui/icons";
import {
  BootstrapDialog,
  BootstrapDialogTitle,
} from "../../../../framework/components/form/modal/ModalComponent";
import InputComponent from "../../../../framework/components/form/input/InputComponent";

const AreaAlmacenModal = ({ handleOpen, handleClose, save , dataModal}) => {
  const [data, setData] = useState(dataModal);

  const handleInputChange = ({ target }) => {
    setData({
      ...data,
      [target.name]:
        target.type === "checkbox" || target.type === "radio"
          ? target.checked
          : target.value,
    });
  };

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={handleOpen}
        fullWidth={true}
        maxWidth={"sm"}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          {data?.ID_AREA_ALMACEN !== 0 ? 'EDITAR ÁREA': 'NUEVA ÁREA '}
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={4} xxl={4} display='flex' justifyContent='space-between' alignItems='center'>
              <FormControlLabel
                label="ESTADO"
                labelPlacement="start"
                control={
                  <Switch
                    inputProps={{ "aria-label": "controlled" }}
                    name="ESTADO"
                    checked={data?.ESTADO}
                    onChange={handleInputChange}
                  />
                }
              />
              <span>{ data?.ESTADO ? 'Activado': 'Desactivado' }</span>
            </Grid>
          
            <Grid item xs={12} sm={12} md={6} lg={6} xl={4} xxl={4}>
              <InputComponent
                label="N° Código"
                name="CORRELATIVO"
                onChange={handleInputChange}
                value={data?.CORRELATIVO}
                disabled={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={9} xl={4} xxl={4}>
              <InputComponent
                label="Nombre Largo del Área"
                name="NOMBRE"
                onChange={handleInputChange}
                value={data?.NOMBRE}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={8} xl={4} xxl={4}>
              <InputComponent
                label="Descripción resumida del área"
                name="DESCRIPCION"
                onChange={handleInputChange}
                value={data?.DESCRIPCION}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={10} xl={4} xxl={4}>
              <InputComponent
                label="Ingresa Observación"
                name="OBSERVACION"
                onChange={handleInputChange}
                value={data?.OBSERVACION}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={4} xxl={4} display='flex' justifyContent='space-between' alignItems='center'>
              <FormControlLabel
                label="AJUSTE DIARIO"
                labelPlacement="start"
                control={
                  <Switch
                    inputProps={{ "aria-label": "controlled" }}
                    name="AJUSTE_DIARIO"
                    checked={data?.AJUSTE_DIARIO}
                    onChange={handleInputChange}
                  />
                }
              />
              <span>{ data?.AJUSTE_DIARIO ? 'Activado': 'Desactivado' }</span>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box width="100%" display="flex" justifyContent="center">
            <Button
              className={"button-principal"}
              variant="contained"
              startIcon={<Save />}
              onClick={()=>save(data)}
            >
              {" "}
              {data?.ID_AREA_ALMACEN !== 0 ? 'Editar': 'Agregar'}
            </Button>
          </Box>
        </DialogActions>
      </BootstrapDialog>
    </>
  );
};

export default AreaAlmacenModal;
