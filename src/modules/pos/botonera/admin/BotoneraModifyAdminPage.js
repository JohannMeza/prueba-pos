import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid, Typography } from '@mui/material';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';
import SelectedProductsModify from '../Components/SelectedProductsModify';

const BotoneraModifyAdminPage = () => {
  return (
    <>
      <IndexLayout>
        <Grid container spacing={3} >
          <Grid item xs={12}>
            <SelectedProductsModify/>
          </Grid>
        </Grid>
      </IndexLayout>
    </>
  )
}

export default BotoneraModifyAdminPage