import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import logoPSA from '../../../assets/img/logo_psa_sin_fondo.png';
import logoEmilia from '../../../assets/img/logo_emilia.png';
export default function HomeAdminPage() {
  return (
    <Stack sx={{height: "100vh", maxHeight: "550px"}} justifyContent="center" alignItems="center" direction="column" gap={4}>
      <Typography component="h4" variant="h3" className='color-texto-2' sx={{ fontWeight: 600, fontSize: "40px", textAlign: "center" }}>Te damos la Bienvenida</Typography>
      <img src={logoPSA} alt="Logotipo San Antonio" style={{ width: "100%", maxWidth: "500px" }} />
      <img src={logoEmilia} alt="Logotipo Emilia" style={{ width: "100%", maxWidth: "300px" }} />
    </Stack>
  )
}