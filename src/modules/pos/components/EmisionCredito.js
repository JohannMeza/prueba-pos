import React, { useState, useContext, useEffect } from "react";
import {
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
} from "@mui/material";
import Controls from "../../../framework/components/Controls";
import { Box } from "@mui/system";
import { useHistory } from "react-router";
import TecladoEmisionCredito from './TecladoEmisionCredito.js';
import { Context } from '../../../framework/layout/ContainerLayout';
import { LoadUtil } from '../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../EnvConstants';
import { MessageUtil } from "../../../util/MessageUtil";

export default function EmisionCredito({
  searchNotaCredito,
  documento,
  metodoPago,
  estacion
}) {
  const { setLoader } = useContext(Context);
  const [openModal, setOpenModal] = useState(null);
  const [isSearch, setIsSearch] = useState(false);
  const { push } = useHistory();
  const [openModalTeclado, setOpenModalTeclado] = useState(false);
  const [selectedImput, setSelectedImput] = useState('');
  const [data, setData] = useState({
    ID_TIPO_DOCUMENTO: 0,
    NUMERACION: ''
  })
  const [prefijo, setPrefijo] = useState('');
  const [serie, setSerie] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState([]);
  const [notaCredito, setNotaCredito] = useState({SERIE: '', NUMERACION: ''});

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
      queryId: 402,
      params: {
        ID_TIENDA: estacion?.ID_TIENDA
      },
      fnOk: ({dataList}) => {     
        console.log(dataList);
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
      fnOk: ({dataObject}) => {
        console.log(dataObject);
        const {NUMERACION, SERIE} = dataObject.RESULTADO;
        setNotaCredito({...notaCredito, SERIE, NUMERACION});
        MessageUtil('success', 'Nota emitida con exito!', '');

        // localStorage.removeItem('Estacion');
        // MessageUtil('success', 'Caja cerrada con exito!', '');
      }
    });
  };

  const buscarEmitir = () => {
    if(!isSearch) {
      searchNotaCredito(data.NUMERACION, data.ID_TIPO_DOCUMENTO);
      return setIsSearch(true)
    }
    emitirNota();
    setOpenModal(true)
  };

  const handleInputChangesRadio = (row) => {
    setPrefijo(row.PREFIJO);
    setSerie(row?.SERIE);
    setData({...data, ID_TIPO_DOCUMENTO: row.value})
  };

  const salir = () => {
    setOpenModal(false);
    push(`/pos/administrador/documentos`);
  };

  useEffect(() => {
    tipoDlocumento();
  }, [])

  return (
    <Grid item xs={6} sx={{ height: "80vh", padding: '0 30px' }}>
      <h2 className="css-font-blue" style={{ textAlign: "center" }}>
        EMISIÓN DE NOTA DE CRÉDITO
      </h2>

      <Box sx={{ padding: "0 10px" }}>
        <RadioGroup aria-labelledby="demo-form-control-label-placement" name="">
          TIPO DE DOCUMENTO
          <br />
          <br />
          <Stack direction="row" justifyContent="center" spacing={3}>
          {tipoDocumento.length > 0 && tipoDocumento.map(row => (
            <Stack direction="row" spacing={3} alignItems="center" key={row.value}> 
              <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                <FormControlLabel
                  value={row.value}
                  control={<Radio />}
                  label={row.label.toUpperCase()}
                  style={{width: 'max-content'}}
                  labelPlacement="end"
                  onChange={() => handleInputChangesRadio(row)}
                />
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
              <Controls.InputComponent name="NUMERACION" onClick={handleImputChange} value={data.NUMERACION}/>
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
                {metodoPago?.length > 0 && metodoPago?.map(row => (
                  <Box key={row.value}>{row.DESCRIPCION}</Box>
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
                <Box>{documento?.MONTO}</Box>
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
                  title={isSearch ? "EMITIR" : "BUSCAR"}
                  className="button-principal"
                  size="small"
                  onClick={buscarEmitir}
                />
              </Stack>
            </React.Fragment>
          </Grid>
        </Grid>
      </Box>

      {openModal && (
        <ModalEmisionCredito
          openModal={openModal}
          setOpenModal={setOpenModal}
          setIsSearch={setIsSearch}
          notaCredito={notaCredito}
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
        />
      )}
    </Grid>
  );
}

const ModalEmisionCredito = ({ openModal, setOpenModal, setIsSearch, notaCredito, salir }) => {
  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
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
              onClick={() => {
                setIsSearch(false);
                setOpenModal(false);
              }}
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
