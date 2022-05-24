import React, { useEffect, useState, useContext, memo } from 'react';
import './Salon.css';
import { useHistory  } from 'react-router-dom';
import { Context } from '../../../../framework/layout/ContainerLayout';
import { Table, TableBody, TableCell, TableContainer, TableHead, Stack, TableRow, TablePagination, Paper, Box, Grid} from '@mui/material';
import Title from '../../../../framework/layout/dashboard-layout/Title';
import { useForm } from '../../../../hooks/useForm';
import { LoadUtil } from '../../../../framework/util/LoadUtil';
import { EnvConstants } from '../../../../EnvConstants';
import {DateUtil} from '../../../../util/DateUtil';
import Controls from '../../../../framework/components/Controls';
import { ICON } from '../../../../framework/components/form/icons/Icons';
import IndexLayout from '../../../../framework/layout/dashboard-layout/IndexLayout';

export const SalonAdminPage = memo(() => {

    const [ visible, setVisible ] = useState(true);

    const clickVisible = () => {
        setVisible(!visible);
        console.log(visible)
    }

    return (
        <IndexLayout>
            <div className='box-layout'>
                <div className='cuerpo_div_abajo' style={visible ? {display: 'block'} : {display: 'none'}}>
                    <div className='cuerpo_abrir'>
                    <div className='text-center'>
                        <p>ABRIR MESAS YY</p>
                    </div>
                    </div>
                    <div className='div_flecha_abajo' onClick={clickVisible}> v </div>
                    <div>
                        MESAS
                        <form>
                            <input className='input-search' readOnly/>
                            <div className='icon-search'>B</div>
                        </form>
                        
                    </div>
                </div>
                <div className='cuerpo_div_arriba' style={!visible ? {display: 'block'} : {display: 'none'}}>
                    <div>AMBIENTES</div>
                    <div className='div_flecha_arriba' onClick={clickVisible}>
                    <div className='text-center'> 
                        <p>/\</p>
                    </div>
                    </div>
                    <div className='div_cerrar_mesas' >CERRAR MESAS YY </div>
                </div>
            </div>
        </IndexLayout>
    );
});
