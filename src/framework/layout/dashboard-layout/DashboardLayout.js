import * as React from 'react';
import { useHistory } from 'react-router-dom'
import { Box } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import ContainerLayout from '../ContainerLayout';
import IndexLayout from './IndexLayout';
import { DashboardAdminPage } from '../../../modules/dashboard/default/admin/DashboardAdminPage';
import HomeAdminPage from '../../../modules/home/admin/HomeAdminPage';


export const DashboardLayout = () => {
  const  history  = useHistory();

  return (
   
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        {history.location.pathname == "/" ? <IndexLayout><HomeAdminPage/></IndexLayout> :  <ContainerLayout/> }
        {/* <IndexLayout>
          
        </IndexLayout> */}
        {/* <ContainerLayout/> */}

      </Box>
     
  );
}
