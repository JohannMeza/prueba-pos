import * as React from 'react';
import { Box, Container } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import HeaderLayout from './HeaderLayout';
import MenuLayout from './MenuLayout';
import FooterLayout from './FooterLayout';

const IndexLayout = ({children}) => {

    const [ open, setOpen ] = React.useState(false);
    const drawerWidth = 260;

    return (
      <>
   
        <HeaderLayout open={open} setOpen={setOpen}/>
        <MenuLayout open={open} setOpen={setOpen}/>
        <Box
          component="main"
          sx={{
            backgroundColor: '#f5f5f5',
            flexGrow: 1,
            height: '100vh',
            overflow: 'auto',
            width: `calc(100% - ${drawerWidth}px)`,
            pt: 9
          }}
        >              
          <Container maxWidth="xxl">
            {children}
          </Container>
        </Box>
        <FooterLayout open={open} setOpen={setOpen}/>
        
          {/* <ContainerLayout/> */}
        </>
       
    );

};

export default IndexLayout;