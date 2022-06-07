import React from "react";
import { Button, Grid, Stack } from "@mui/material";
import ResumenTurno from "../../components/ResumenTurno";
import { ICON } from "../../../../framework/components/form/icons/Icons";

export default function AplicacionDescto() {
  return (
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
  );
}
