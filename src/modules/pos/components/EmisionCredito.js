import React, { useState, useContext, useEffect } from "react";
import {
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { Box } from "@mui/system";
import { useHistory, useParams } from "react-router";
import TecladoEmisionCredito from './TecladoEmisionCredito.js';
import { Context } from '../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import { MessageUtil } from "../../../util/MessageUtil";
import { useFormValidation } from "../../../hooks/useFormValidation";

const dataInitial = {
  ID_TIPO_DOCUMENTO: 0, 
  NUMERACION: ''
}

export default function EmisionCredito({
  searchNotaCredito,
  documento,
  setDocumento,
  setViewPedido,
  metodoPago,
  setMetodoPago,
  estacion,
  setViewEmisionCredito,
  setViewBoleta,
}) {
  const validate = (fieldValues = data) => {
    let temp = { ...errors };

    if ('ID_TIPO_DOCUMENTO' in fieldValues){
      if (fieldValues.ID_TIPO_DOCUMENTO === 0) {
        MessageUtil("warning", "Advertencia", "Tienes que escoger un tipo de documento")
        temp.ID_TIPO_DOCUMENTO = 'Este campo es requerido'
      } else {
        temp.ID_TIPO_DOCUMENTO = ''
      }
    }

    if ('NUMERACION' in fieldValues){
      temp.NUMERACION = (fieldValues.NUMERACION === '') ? 'Este campo es requerido' : '';
    }
   
    setErrors({ ...temp })

    if (fieldValues === data){
      return Object.values(temp).every(x => x === "")
    }
  }
  const { setLoader } = useContext(Context);
  const [openModal, setOpenModal] = useState(null);
  const [isSearch, setIsSearch] = useState(false);
  const { push } = useHistory();
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [selectedImput, setSelectedImput] = useState('');
  const {data, setData, errors, setErrors, handleInputFormChange} = useFormValidation(dataInitial, true, validate)
  const [prefijo, setPrefijo] = useState('');
  const [serie, setSerie] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState([]);
  const [notaCredito, setNotaCredito] = useState({SERIE: '', NUMERACION: ''});
  const { id } = useParams();

  const handleImputChange = ({target}) => {
    setSelectedImput(target.name)
    setOpenModalTeclado(true);
  };

  // const searchNotaCredito = (NUMERACION, ID_TIPO_DOCUMENTO) => {
  //   setLoader(true);
  //   LoadUtil.loadByQueryId({
  //     url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
  //     queryId: 401,
  //     params: {
  //       NUMERACION,
  //       ID_TIPO_DOCUMENTO
  //     },
  //     fnOk: ({dataObject}) => {     
  //       console.log(dataObject);
  //       setDocumento(dataObject.DATA)
  //       setMetodoPago(dataObject.METODO_PAGO)
  //       setLoader(false);
  //     }
  //   });
  // };

  const tipoDlocumento = () => {
    const estacion = JSON.parse(window.localStorage.getItem('Estacion'))

    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 414,
      params: {
        ID_TIENDA: estacion?.ID_TIENDA
      },
      fnOk: ({dataList}) => {     
        setTipoDocumento(dataList)
        setLoader(false);
      }
    });
  };

  const emitirNota = () => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
      queryId: 403,
      params: {
        ID_TURNO: estacion.ID_TURNO,
        ID_DOCUMENTO: documento.ID_DOCUMENTO,
        ID_PEDIDO: documento.ID_PEDIDO,
        MONTO: documento.MONTO,
        ID_TIENDA: estacion.ID_TIENDA,
        ID_TIPO_DOCUMENTO: data.ID_TIPO_DOCUMENTO,
        ID_ESTACION: estacion.ID_ESTACION,
        NUMERACION: data.NUMERACION,
        FECHA_DE_PAGO: documento.FECHA_CREACION,
        TIPO_EMISION: documento.TIPO_EMISION,
      },
      fnOk: (resp) => {
        let { dataObject } = resp;
        if (resp.error) {
          let { type, title, message } = JSON.parse(resp.error);
          return MessageUtil(type, title, message);
        }

        const {NUMERACION, SERIE} = dataObject.RESULTADO;
        setNotaCredito({...notaCredito, SERIE, NUMERACION});
        setOpenModal(true)
        MessageUtil('success', resp.message, '');
        // localStorage.removeItem('Estacion');
        // MessageUtil('success', 'Caja cerrada con exito!', '');
      }
    });
  };

  const buscarEmitir = () => {
    if (validate()) {
      if (Object.entries(documento || {}).length === 0) {
        // setIsSearch(true)
        return searchNotaCredito(data.NUMERACION, data.ID_TIPO_DOCUMENTO);
      } else {
        emitirNota();
      }      
    }
  };

  const handleInputChangesRadio = (row) => {
    setPrefijo(row.PREFIJO);
    setSerie(row?.SERIE);
    setData((data) => { return { ...data, ID_TIPO_DOCUMENTO: row.value } })
  };

  const salir = () => {
    setOpenModal(false);
    push(`/pos/administrador/documentos`);
  };

  useEffect(() => tipoDlocumento(), [])
  useEffect(() => {
    setSerie(documento.SERIE || '')
    setPrefijo(documento.PREFIJO || '');
    setData({ 
      ...data, 
      NUMERACION: documento.NRO_DOCUMENTO || '', 
      ID_TIPO_DOCUMENTO: documento.ID_TIPO_DOCUMENTO || 0,
      SERIE: documento.SERIE || '' 
    })
  }, [documento])

  return (
    <Grid item xs={6} sx={{ height: "80vh", padding: '0 30px' }}>
      <h2 className="css-font-blue" style={{ textAlign: "center" }}>
        EMISIÓN DE NOTA DE CRÉDITO
      </h2>

      <Box sx={{ padding: "0 10px" }}>
        <RadioGroup aria-labelledby="demo-form-control-label-placement" value={data.ID_TIPO_DOCUMENTO} name="ID_TIPO_DOCUMENTO" error={errors.ID_TIPO_DOCUMENTO}>
          TIPO DE DOCUMENTO
          <br />
          <br />
          <Stack direction="row" justifyContent="center" spacing={3}>
          {tipoDocumento.length > 0 && tipoDocumento.map((row, index) => (
            <Stack direction="row" key={index} spacing={3} alignItems="center"> 
              <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                {id ? (
                  <FormControlLabel
                    value={row.value}
                    checked={row.value === documento.ID_TIPO_DOCUMENTO}
                    control={<Radio />}
                    label={row.label.toUpperCase()}
                    style={{width: 'max-content'}}
                    labelPlacement="end"
                    onChange={() => handleInputChangesRadio(row)}
                  />
                ) : (
                  <FormControlLabel
                  value={row.value}
                  checked={row.value === data.ID_TIPO_DOCUMENTO}
                      control={<Radio />}
                      label={row.label.toUpperCase()}
                      style={{width: 'max-content'}}
                      labelPlacement="end"
                      onChange={() => handleInputChangesRadio(row)}
                      />
                  )
                }
              </Grid>
            </Stack>
          ))}
          </Stack>
        </RadioGroup>

        <br />

        <Box>
          COMPLETA DATOS DE DOCUMENTO
          <br />
          <br />
          <Stack direction="row" justifyContent="center" spacing={3}>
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
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Controls.InputComponent name="SERIE" value={serie} disabled={true}/>
              SERIE
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >                  
              <Controls.InputComponent name="NUMERACION" onClick={handleImputChange} value={data.NUMERACION} error={errors.NUMERACION} />
              NUMERACIÓN
            </Box>
          </Stack>
        </Box>

        <br />
        <Box style={{overflowY: metodoPago?.length > 1 ? 'scroll' : 'hidden', height: '170px'}} >
          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6}>
                MÉTODO DE PAGO
              </Grid>

              <Grid
                item
                xs={6}
                className="button-light-blue"
                sx={{
                  minWidth: '320px',
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                  minHeight: '40px'
                }}
              >
                {metodoPago?.length > 0 && metodoPago?.map((row, index) => (
                  <Box key={index}>{row.DESCRIPCION}</Box>
                ))}
              </Grid>
            </Stack>
          </Box>

          <br />

          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6}>
                FECHA / HORA
              </Grid>

              <Grid
                item
                xs={6}
                className="button-light-blue"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                  minHeight: '40px'
                }}
              >
                <Box>{documento?.FECHA}</Box>
              </Grid>
            </Stack>
          </Box>

          <br />

          <Box>
            <Stack direction="row" spacing={3} alignItems="center">
              <Grid item xs={6}>
                MONTO
              </Grid>

              <Grid
                item
                xs={6}
                className="button-light-blue"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "8px",
                  minHeight: '40px'
                }}
              >
                <Box>S/ {documento?.MONTO}</Box>
              </Grid>
            </Stack>
          </Box>
        </Box>

        <br />

        <Grid container spacing={2} sx={{ pl: 2 }}>
          <Grid item xs={12} sm={12} lg={12} xl={12} xxl={12}>
            <React.Fragment>
              <Stack
                spacing={3}
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Controls.ButtonComponent
                  title="CANCELAR"
                  className="button-secondary"
                  size="small"
                  onClick={() => push("/pos/administrador/documentos")}
                />

                <Controls.ButtonComponent
                  title={Object.entries(documento || {}).length === 0 ? "BUSCAR" : "EMITIR"}
                  className="button-principal"
                  size="small"
                  onClick={buscarEmitir}
                />
              </Stack>
            </React.Fragment>
            {
              Object.entries(documento).length !== 0 && 
              <Typography 
                variant="body3" 
                component="div" 
                className="css-font-blue" 
                sx={{ marginTop: "30px", textDecoration: "underline", textAlign: "center", cursor: "pointer" }}
                onClick={() => {
                  if (Object.entries(documento).length === 0) return MessageUtil("warning", "Advertencia", "El documento no fue encontrado.")
                  
                  setViewEmisionCredito(false); 
                  setViewBoleta(true)
                }}
                >
                <b>Ver Comprobante</b>
              </Typography>
            }
          </Grid>
        </Grid>
      </Box>

      {openModal && (
        <ModalEmisionCredito
          openModal={openModal}
          data={data}
          setData={setData}
          setViewPedido={setViewPedido}
          setDocumento={setDocumento}
          setOpenModal={setOpenModal}
          setIsSearch={setIsSearch}
          notaCredito={notaCredito}
          setMetodoPago={setMetodoPago}
          salir={salir}
        />
      )}
      {openModalTeclado && (
        <TecladoEmisionCredito 
          openModal={openModalTeclado}
          setOpenModal={setOpenModalTeclado}
          form={data}
          setForm={setData}
          prefijo={prefijo}
          selectedImput={selectedImput}
          setSelectedImput={setSelectedImput}
          serie={serie}
          setErrors={setErrors}
          errors={errors}
        />
      )}
    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, data, setData, setDocumento, setViewPedido, setOpenModal, setIsSearch, notaCredito, salir, setMetodoPago }) => {

  const closeModal = () => {
    setData({ ...data, NUMERACION: '' })
    setViewPedido(false)
    setDocumento({})
    setIsSearch(false);
    setOpenModal(false);
    setMetodoPago({})
  }
  
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={salir}
      maxWidth="xs"
    >
      <Grid container spacing={2} direction="row" justifyContent="center">
        <h3 style={{ textAlign: "center" }} className="css-font-blue">
          NOTA DE CRÉDITO {`N° ${notaCredito?.SERIE}-${notaCredito?.NUMERACION} `}creada con éxito.
        </h3>

        <Grid item xs={12}>
          <Stack
            spacing={2}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Controls.ButtonComponent
              title="EMITIR NUEVA"
              className={"button-secondary"}
              onClick={closeModal}
            />
            <Controls.ButtonComponent
              title="SALIR"
              className={"button-principal"}
              onClick={salir}
            />
          </Stack>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
};
