import * as React from 'react';
import { Toolbar, Box, Divider, Typography, IconButton, Container, MenuItem, Menu, Link, Stack, Grid,CardMedia,ImageListItem } from '@mui/material';
import { styled } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';


const drawerWidth = 260;

const FooterBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: 'var(--var-principal-lila)',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    backgroundColor: 'var(--var-principal-lila)',
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));


const FooterLayout = ({open, setOpen, footerBar}) => {

    return (
        <FooterBar position="fixed" sx={{ top: 'auto', bottom: 0 }} open={open}>
            {footerBar}
        </FooterBar>        
    );

};

export default FooterLayout;