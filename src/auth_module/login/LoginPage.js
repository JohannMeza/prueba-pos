import React, { useEffect, useContext, useState } from 'react';
import CssBaseline from '@material-ui/core/CssBaseline';
import Typography from '@material-ui/core/Typography';
import Container from '@material-ui/core/Container';
import Controls from './../../framework/components/Controls';
import ImageListItem from '@material-ui/core/ImageListItem';
import FondoImage from '../../assets/img/background.png';
import LogoPSA from '../../assets/img/logo_psa_sin_fondo.png'
import LogoEmilia from '../../assets/img/logo_emilia.png'
import IconHuella from '../../assets/icon/huella.svg'
import EstacionContext from '../../context/EstacionContext';
import useAdminContext from '../../hooks/useAdminContext';
import styled from 'styled-components';
import { SecurityUtil } from '../../util/SecurityUtil';
import { makeStyles } from '@material-ui/core/styles';
import { MessageUtil } from '../../util/MessageUtil';
import { LoadUtil } from '../../framework/util/LoadUtilCaja';
import { EnvConstants } from '../../EnvConstants';
import { Box, Stack } from '@mui/material';
import { useForm }  from './../../hooks/useForm';
import { ICON } from '../../framework/components/form/icons/Icons';

const dataInitial = { username: '', password: '' };

const useStyles = makeStyles((theme) => ({
  paper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: '15px'
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: '#00A0DF',
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(1),
    height: '80%',
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    backgroundColor: '#00A0DF',
    color: '#EBECFF',
    '&:hover':{
      backgroundColor: 'white',
      color: '#00A0DF',
    }
  },
  fondo:{
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(12px)',
    height: '80%',
    paddingTop: '24px',
    paddingBottom: '24px',
    borderRadius: '15px',
    margin: 0,
  },
  img_logo: {
    objectFit: 'contain',    
    height: '100px',
    width: '150px'
  },
  img_logo_emilia: {
    objectFit: 'contain',    
    width: '250px',
    display: 'block',
    margin: '0 auto',
    height: '80px !important',
  },
  icon_huella: {
    objectFit: 'contain',    
    width: '150px',
    display: 'block',
    margin: '0 auto',
    height: '120px !important',
  },
}));

const LoginPage = (props) => {
  const classes = useStyles();
  const {setEstacion} = useContext(EstacionContext);
  const [ loader, setLoader ] = React.useState(false);
  const [ loginForm, handleInputChange ] = useForm( {username: '', password: ''} );
  const { openOptionsAdmin } = useAdminContext();
  const [ showPassword, setShowPassword ] = useState(false);
  const [data, setData] = React.useState(null);

  const urlParams = new URLSearchParams(window.location.search);
  const urlActual = new URL(window.location.href);
  const rutaActualSinParams = urlActual.origin + urlActual.pathname;

  const handleLogin = async (e) => {
    setLoader(true);
    e.preventDefault(); 
    localStorage.clear();
    window.localStorage.setItem('IP', data?.IP_ESTACION);

    if(!data?.ID_ESTACION) {
      MessageUtil('warning','No se encontro una estación', '');
      window.location.reload()
    }
    
    if (loginForm['username'] !== '' && loginForm['password'] !== '') {
			try {
        window.localStorage.setItem('Estacion', JSON.stringify(data));
        LoadUtil.loadByQueryId({
          url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
          queryId: 434,
          params: { USERNAME: loginForm['username'], PASSWORD: loginForm['password'], IP_TIENDA_ESTACION: data?.ID_TIENDA },
          fnOk: (resp) => {
            setLoader(false);

            if (resp.error) {
              openOptionsAdmin({}); 
              MessageUtil('warning', 'Lo sentimos', resp.error)
              return;
            }

            SecurityUtil.login(loginForm['username'],  loginForm['password']).then( x => setLoader(false))
          },
        });
        

			} 
      catch (error) {
        setLoader(false);
        return MessageUtil('error','Usuario o Password inválido', error);
			}
		} 
    else {
      setLoader(false);
      return MessageUtil('warning','Ingrese Usuario y Contraseña','');
		}
}

  const obtenerIp = async () => {
    if (urlParams.get('IP')) localStorage.setItem("IP", urlParams.get('IP'));
    searchEstacion(localStorage.getItem("IP"));
  };

  const searchEstacion = (IP) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 388,
      params: {IP},
      fnOk: (resp) => {     
        let estacionPorIP = resp?.dataList[0];   
        setData({ FLG_ESTADO_TURNO: true, ...estacionPorIP });
      }
    });
  };

  const validarTurnoAbierto = () => {
    const estacion = window.localStorage.getItem('Estacion') ? JSON.parse(window.localStorage.getItem('Estacion')) : {FLG_ESTADO_TURNO: false}
    if (estacion?.FLG_ESTADO_TURNO || estacion?.ID_TURNO) setData({ ...estacion, FLG_ESTADO_TURNO: true });
    else obtenerIp();
  };

  const ipPublica = async () => {
    const res = await fetch('https://api.ipify.org/?format=json');
    let ipPublica = await res.json();
    console.log('IP_PUBLICA');
    console.log(ipPublica.ip);
  }

  useEffect(() => {
    if (urlParams.get('IP')) window.location.assign(rutaActualSinParams);
    validarTurnoAbierto()
  }, []);

  return (
    <ImageBackground>
      <Container component="main" maxWidth="xs" className={classes.fondo}>
        <CssBaseline />
        <div className={classes.paper}>
          <ImageListItem component="div">
            <img className={classes.img_logo} src={LogoPSA} loading="lazy" alt="Logo PSA" />
          </ImageListItem>
          <form className={classes.form} autoComplete="off">
            <Stack direction={'column'} spacing={3}>
              <InputComponent
                required
                placeholder="Nombre de usuario"
                name="username"
                type="text"
                onChange={handleInputChange}
                value={loginForm.username}
                />

              <span style={{ position: 'relative' }}>
                <InputComponent
                  required
                  placeholder="Contraseña"
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  onChange={handleInputChange}
                  value={loginForm.password}
                />
                <ButtonPassword>
                  {
                    showPassword
                    ? <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE_OFF} onClick={() => {setShowPassword(!showPassword)}} />
                    : <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE} onClick={() => {setShowPassword(!showPassword)}}/>
                  }
                </ButtonPassword>
              </span>
            </Stack>

            <Box sx={{ cursor: 'pointer', userSelect: "none" }}>
              <img className={classes.icon_huella} src={IconHuella} loading="lazy" height="80px" width="auto" alt="Logo PSA" />
              <Typography style={{ textAlign: 'center' }} variant='body1' component='div'>Ingresar con huella digital</Typography>
            </Box>

            {/* <TextField
              variant="outlined"
              margin="normal"
              fullWidth
              id="username"
              label="Usuario"
              name="username"
              autoComplete="off"
              autoFocus
              size="small"
              onChange={ handleInputChange }
            />         
            <TextField
              variant="outlined"
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              id="password"
              size="small"
              onKeyPress={handlePress}
              onChange={ handleInputChange }
              InputProps={{              
                endAdornment: <InputAdornment position="end">{(showPassword ? <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE_OFF} onClick={() => {setShowPassword(!showPassword)}}/>
                :
                <Controls.ButtonIconComponent className={'color-gray'} title="" icon={ICON.EYE} onClick={() => {setShowPassword(!showPassword)}}/>)}</InputAdornment>,              
              }}
            /> */}
            {/* <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            /> */}

            <Controls.ButtonComponent
              title='Iniciar Sesión'
              className='button-principal'
              onClick={handleLogin}
            />
              
            <img className={classes.img_logo_emilia} src={LogoEmilia} loading="lazy" height="80px" width="auto" alt="Logo PSA" />
          </form>
        </div>
        <Controls.SimpleBackdrop open={loader}/>
      </Container>
    </ImageBackground>
  );
};

const ImageBackground = styled.div`
  background: no-repeat 100%/100% url(${FondoImage});
  background-attachment: fixed;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  position: absolute;
  top: 0;
`;

const InputComponent = styled.input`
  display: block;
  width: 100%;
  height: 35px;
  padding: 0 10px;
  font-family: roboto;
  background: transparent;
  border: 0.5px solid #333333;
  border-radius: 8px;
  outline: none;
  
  `;
  // &:focus, &:hover, & { -webkit-box-shadow: 0 0 0px 1000px transparent inset },

const ButtonPassword = styled.span`
  position: absolute;
  display: flex;
  alignItems: center;
  margin: auto 0;
  bottom: 0;
  right: 10px;
  top: 0;
`;


export default LoginPage;
