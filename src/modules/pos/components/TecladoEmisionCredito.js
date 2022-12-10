import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Stack,
  Button,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Controls from '../../../framework/components/Controls';
import { ICON } from "../../../framework/components/form/icons/Icons";
import "./TecladoEmisionCredito.css";
import { BootstrapDialog } from "../../../framework/components/form/modal/ModalComponent";
import { MessageUtil } from "../../../util/MessageUtil";

const numbers = [
  { id: "NUMBER", value: "1" },
  { id: "NUMBER", value: "2" },
  { id: "NUMBER", value: "3" },
  { id: "NUMBER", value: "4" },
  { id: "NUMBER", value: "5" },
  { id: "NUMBER", value: "6" },
  { id: "NUMBER", value: "7" },
  { id: "NUMBER", value: "8" },
  { id: "NUMBER", value: "9" },
  { id: "NUMBER", value: "0" },
]

export default function TecladoEmisionCredito ({ 
  openModal, 
  setOpenModal,
  form,
  setForm,
  prefijo,
  selectedImput,
  setSelectedImput,
  serie,
  setErrors,
  errors,
}) {
  const [enteredNumber, setEnteredNumber] = useState();
  const [data, setData] = useState(form);

  const actionTeclas = (number, action) => {
    let valor = '';
    let valorInicial = '000000000' 
    Object.entries(data).forEach(([key, value]) => {
      if (key === selectedImput) valor = value;
    });
    if(action === 'ADD') setData({...data, [selectedImput]: (`${valorInicial}${valor + number}`).slice(-9)});

    if(action === 'DELETE') {
      setData({...data, [selectedImput]: valor.slice(0, valor.length - 1)});
    }
  }

  const closeModal = () => {
    setOpenModal(false)
  };
  
  const confirmar = () => {
    setForm({...data});
    data.NUMERACION && setErrors({})
    closeModal();
  };

  return (
    <>
    <BootstrapDialog
      onClose={closeModal}
      aria-labelledby="customized-dialog-title"
      open={openModal}
      fullWidth={true}
      maxWidth={"lg"}
    >
      <Box
        style={{
          width: "95%",
          height: "20px",
          margin: "10px auto",
          position: "relative",
        }}
      >
        <IconButton
          aria-label="close"
          onClick={closeModal}
          sx={{
            position: "absolute",
            right: "-10px",
            top: "-10px",
            color: "#070942",
          }}
        >
          {ICON.CLOSE}
        </IconButton>
      </Box>
      <DialogContent>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <React.Fragment>
            <Box
              style={{
                textAlign: "left",
                marginBottom: "20px",
                width: "434px",
              }}
            >
              <Typography style={{ fontSize: "24px" }} color="initial">
                COMPLETA LOS DATOS
              </Typography>
            </Box>
            <Box 
              style={{ width: '100%', display: 'flex'}}
            >
              {/* CONTAINER IMPUTS SERIE Y NUMERACIÓN */}
              <Box style={{ width: '50%' }}>
                <Stack direction="row" justifyContent="center" spacing={3}>
                  {/* PREFIJO */}
                  <Box
                    className="button-light-blue"
                    sx={{
                      minWidth: "40px",
                      height: "40px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {prefijo}
                  </Box>
                  {/* IMPUT SERIE */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Controls.InputComponent name='SERIE' disabled={true} value={serie}/>
                    <Typography style={{ fontWeight: selectedImput === 'SERIE' ? 'bold' : 300 }} >SERIE</Typography>
                  </Box>
                  {/* IMPUT NUMERACIÓN */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Controls.InputComponent name='NUMERACION' onClick={({target}) => setSelectedImput(target.name)} disabled={true} value={data.NUMERACION} />
                    <Typography style={{ fontWeight: selectedImput === 'NUMERACION' ? 'bold' : 300 }} >NUMERACIÓN</Typography>
                  </Box>
                </Stack>
              </Box>
              {/* CONTAINER TECLADO */}
              <Box style={{ width: '50%' }}>
                {/* CONTAINER TECLADO */}
                <Box style={{ width: '220px', margin: 'auto', display: 'flex', flexDirection: 'row', flexWrap:'wrap' }}>
                  {numbers && 
                    numbers.map(el => 
                    <div key={`number_${el.value}`} onClick={() => actionTeclas(el.value, 'ADD')} className="teclado_numero" >
                      {el.value}
                    </div>)}
                    <div className="tecla_delete" onClick={() => actionTeclas(null, 'DELETE')}><span>{ICON.BACKSPACE}</span></div>
                </Box>
              </Box>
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
              className="button-principal"
              variant="contained"
              onClick={closeModal}
            >
              CANCELAR
            </Button>
            <Button
              className="button-principal"
              variant="contained"
              onClick={confirmar}
            >
              CONFIRMAR
            </Button>
          </Stack>
        </DialogActions>
      </DialogContent>
    </BootstrapDialog>
  </>
  )
}
