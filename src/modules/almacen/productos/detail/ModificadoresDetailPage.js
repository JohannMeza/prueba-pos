import React, { useState } from "react";
import { Stack, Grid, Switch, FormControlLabel, Radio, RadioGroup  } from "@mui/material";
import { useFormValidation } from "../../../../hooks/useFormValidation";
import { MessageUtil } from "../../../../util/MessageUtil";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import Controls from "../../../../framework/components/Controls";
import { EnvConstants } from "../../../../EnvConstants";

const initialValues = {
  CODIGO: 0,
  ESTADO: true,
  NOMBRE_MODIFI: "",
  DESCRIPCION_MODIFI: "",
  OBSERVACION: "",
  MOVIMIENTOS_ALMACEN: true,
  INCRE_DISM: "2",
  INCRE_PRECIO_PRODUCT: true,
  VARIANTES_OBLIGATORIAS: true,
  NUMERO_VARIANTES: 1,
  IMPRESION_DOC: true,
};

export default function ModificadoresDetailPage({ isType, openModal, setOpenModal, isUpdate, searchModificadores, form, pagination }) {
  const validate = (fieldValues = data) => {
    let temp = { ...errors };
    if ("NOMBRE_MODIFI" in fieldValues) {
      temp.NOMBRE_MODIFI =
        fieldValues.NOMBRE_MODIFI === ""
          ? "Nombre del modificador es Requerido!"
          : "";
    }
    if ("DESCRIPCION_MODIFI" in fieldValues) {
      temp.DESCRIPCION_MODIFI =
        fieldValues.DESCRIPCION_MODIFI === ""
          ? "Descripción corta es Requerido!"
          : "";
    }
    if ('NUMERO_VARIANTES' in fieldValues) {
      temp.NUMERO_VARIANTES = 
        fieldValues.NUMERO_VARIANTES === "0" || fieldValues.NUMERO_VARIANTES === "" 
           ? 'El número de variantes no puede ser cero' 
           : ""
    }
    setErrors({ ...temp });

    if (fieldValues === data) {
      return Object.values(temp).every((x) => x === "");
    }
  };

  const { data, setData, errors, setErrors, handleInputFormChange, resetForm } =
    useFormValidation(isUpdate || initialValues, true, validate);

  const handleInputChange = (e) => {
    const {name, value, checked} = e.target;

    handleInputFormChange(e);

    if (name === 'INCRE_DISM') {
      setData({
        ...data,
        'INCRE_DISM': value,
        'INCRE_PRECIO_PRODUCT': (value === '1') ? false : true,
        'VARIANTES_OBLIGATORIAS': (value === '1') ? false : true,
        'IMPRESION_DOC': (value === '1') ? false : true,
      })
    }

    if (name === 'MOVIMIENTOS_ALMACEN') {
      setData({
        ...data,
        'MOVIMIENTOS_ALMACEN': checked,
        'INCRE_DISM': "2",
      })
    }
  };

  const save = () => {
    if (validate()) {
      LoadUtil.loadByQueryId({
        url: EnvConstants.GET_FW_FORM_URL_SAVE_BASE(),
        queryId: 246,
        params: { ...data },
        fnOk: (resp) => {
          searchModificadores(form, pagination.page, pagination.rowsPerPage);

          const message = resp?.message;
          MessageUtil("success", "En Hora buena!", message);
          setOpenModal(false)
        },
      });
    }
  };

  return (
    <Controls.ModalComponent
      handleOpen={openModal}
      handleClose={() => setOpenModal(false)}
      title={
        isType === "new" ? "NUEVO MODIFICADOR" : "ACTUALIZAR MODIFICADOR"
      }
      maxWidth="xs"
    >
      <Grid container spacing={2} sx={{ pl: 2, pr: 2 }}>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
              <Controls.InputComponent
                label="Código"
                name="CODIGO"
                onChange={handleInputChange}
                value={data.CODIGO || 'autogenerado'}
                disabled={true}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  Estado:
                </Grid>
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <Switch
                    name="ESTADO"
                    checked={data.ESTADO ? data.ESTADO : false}
                    onChange={handleInputChange}
                  />
                </Grid>
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  {data.ESTADO ? " Activ." : "Desac."}
                </Grid>
              </Stack>
            </Grid>
          </Stack>
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Controls.InputComponent
            label="Nombre Del Modificador"
            name="NOMBRE_MODIFI"
            error={errors.NOMBRE_MODIFI}
            onChange={handleInputChange}
            value={data.NOMBRE_MODIFI}
          />
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Controls.InputComponent
            label="Descripción Del Modificador"
            name="DESCRIPCION_MODIFI"
            onChange={handleInputChange}
            value={data.DESCRIPCION_MODIFI}
            error={errors.DESCRIPCION_MODIFI}
          />
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Controls.InputComponent
            label="Ingresa Observación"
            name="OBSERVACION"
            onChange={handleInputChange}
            value={data.OBSERVACION}
          />
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <small>Puede realizar movimientos de almacén</small>
            </Grid>
            
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <Switch
                    name="MOVIMIENTOS_ALMACEN"
                    checked={data.MOVIMIENTOS_ALMACEN ? data.MOVIMIENTOS_ALMACEN : false}
                    onChange={handleInputChange}
                  />
                </Grid>
                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  {data.MOVIMIENTOS_ALMACEN ? " Activ." : "Desac."}
                </Grid>
              </Stack>
            </Grid>
          </Stack>
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <RadioGroup
            row
            aria-labelledby="demo-form-control-label-placement"
            value={data.INCRE_DISM}
            onChange={handleInputChange}
            name="INCRE_DISM"
          >
            <Stack
              direction="column"
              spacing={3}
              alignItems="left"
            >
              <Stack direction="row" spacing={3} alignItems="center">
                <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                  <FormControlLabel
                    value="2"
                    control={<Radio disabled={!data.MOVIMIENTOS_ALMACEN ? true : false} />}
                    label="Incrementa"
                    labelPlacement="start"
                  />
                </Grid>
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <b>+</b>
                </Grid>
              </Stack>

              <Stack direction="row" spacing={3} alignItems="center">
                <Grid item xs={9} sm={9} md={9} lg={9} xl={9} xxl={9}>
                  <FormControlLabel
                    value="1"
                    control={<Radio disabled={!data.MOVIMIENTOS_ALMACEN ? true : false} />}
                    label="Disminuye"
                    labelPlacement="start"
                  />
                </Grid>
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <b>-</b>
                </Grid>
              </Stack>
            </Stack>
          </RadioGroup>
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <small>Puede incrementar precio del producto</small>
            </Grid>
            
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <Switch
                    name="INCRE_PRECIO_PRODUCT"
                    checked={data.INCRE_PRECIO_PRODUCT && data.INCRE_DISM === "2" ? data.INCRE_PRECIO_PRODUCT : false}
                    onChange={handleInputChange}
                    disabled={data.INCRE_DISM === "1" ? true: false }
                  />
                </Grid>
                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  {data.INCRE_PRECIO_PRODUCT && data.INCRE_DISM === "2" ? " Activ." : "Desac."}
                </Grid>
              </Stack>
            </Grid>
          </Stack>
        </Grid>
        
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <small>Variantes Obligatorias</small>
            </Grid>
            
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <Switch
                    name="VARIANTES_OBLIGATORIAS"
                    checked={data.VARIANTES_OBLIGATORIAS && data.INCRE_DISM === "2" ? data.VARIANTES_OBLIGATORIAS : false}
                    onChange={handleInputChange}
                    disabled={data.INCRE_DISM === "1" ? true : false }
                  />
                </Grid>
                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  {data.VARIANTES_OBLIGATORIAS && data.INCRE_DISM === "2" ? " Activ." : "Desac."}
                </Grid>
              </Stack>
            </Grid>
          </Stack>
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <small>Número de Variantes que puede Aceptar</small>
            </Grid>
            
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Controls.InputComponent
                label=""
                name="NUMERO_VARIANTES"
                onChange={handleInputChange}
                value={data.NUMERO_VARIANTES}
                error={errors.NUMERO_VARIANTES}
                disabled={data.INCRE_DISM === "1" ? true: false }
              />
            </Grid>
          </Stack>
        </Grid>

        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="left"
          >
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <small>Impresión en Documentos</small>
            </Grid>
            
            <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3} xxl={3}>
                  <Switch
                    name="IMPRESION_DOC"
                    checked={data.IMPRESION_DOC && data.INCRE_DISM === "2" ? data.IMPRESION_DOC : false}
                    onChange={handleInputChange}
                    disabled={data.INCRE_DISM === "1" ? true: false }
                  />
                </Grid>
                <Grid item xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                  {data.IMPRESION_DOC && data.INCRE_DISM === "2" ? " Activ." : "Desac."}
                </Grid>
              </Stack>
            </Grid>
          </Stack>
        </Grid>
      </Grid>
      <br />
      <Grid container spacing={2} sx={{ pl: 2 }}>
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
          <React.Fragment>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Controls.ButtonComponent
                title="Volver"
                icon={ICON.BACK}
                className="button-secondary"
                onClick={() => setOpenModal(false)}
                size="small"
              />
              <Controls.ButtonComponent
                title={isType === "new" ? "Guardar" : "Actualizar"}
                icon={ICON.SAVE}
                className="button-principal"
                onClick={save}
                size="small"
              />
            </Stack>
          </React.Fragment>
        </Grid>
      </Grid>
    </Controls.ModalComponent>
  );
}
