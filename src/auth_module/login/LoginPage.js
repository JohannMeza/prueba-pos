import React, { useEffect, useContext } from 'react';
import { SecurityUtil } from '../../util/SecurityUtil';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import TextField from '@material-ui/core/TextField';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import Container from '@material-ui/core/Container';
import { MessageUtil } from '../../util/MessageUtil';
import  {useForm}  from './../../hooks/useForm';
import Controls from './../../framework/components/Controls';
import ImageListItem from '@material-ui/core/ImageListItem';
import { LoadUtil } from '../../framework/util/LoadUtilCaja';
import { EnvConstants } from '../../EnvConstants';
import EstacionContext from '../../context/EstacionContext';

const useStyles = makeStyles((theme) => ({
  paper: {
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: '#070942',
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    backgroundColor: '#070942',
    color: '#EBECFF',
    '&:hover':{
      backgroundColor: 'white',
      color: '#070942',
    }
  },
  fondo:{
    backgroundColor: '#ebecffcc',
  },
  img_logo: {
    objectFit: 'cover',    
    height: '80px !important',
    width: '100%'
  }
}));

const LoginPage = (props) => {
  const classes = useStyles();
  const {setEstacion} = useContext(EstacionContext);
  const [ loader, setLoader ] = React.useState(false);
  const [ loginForm, handleInputChange ] = useForm( {username: '', password: ''} );

  const [data, setData] = React.useState(null);
  
  const handleLogin = async (e) => {
    setLoader(true);
    e.preventDefault(); 
    localStorage.clear();
    if (loginForm['username'] !== '' && loginForm['password'] !== '') {
			try {
        
      // if(data?.FLG_ESTADO_TURNO) window.localStorage.setItem('Estacion', JSON.stringify(data));
      // else obtenerIp();
        
        window.localStorage.setItem('Estacion', JSON.stringify(data));
        
        SecurityUtil.login(loginForm['username'],  loginForm['password']).then( x => {
          setLoader(false);
        })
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
    const res = await fetch('http://182.160.24.190:4000/');
    let ipFetch = await res.json();
    let ipLocal = '';
    Object.entries(ipFetch).forEach(([key, value]) => {
      ipLocal += value;
    });
    console.log(ipLocal);
    await searchEstacion(ipLocal);
  };

  // const obtenerIp2 = async () => {
  //   const res = await fetch('http://182.160.24.190:4000/');
  //   // const res = await fetch(`http://${ipPublica}:4000/`);
  //   let ipFetch = await res.json();
  //   console.log('Obtener ip');
  //   let ipLocal = '';
  //   // // let ipLocal = ipFetch["Wi-Fi"][0];
  //   Object.entries(ipFetch).forEach(([key, value]) => {
  //     ipLocal += value;
  //   });
  //   // console.log('IP_LOCAL');
  //   console.log(ipLocal);
  //   // await searchEstacion(ipLocal);
  // };

  const searchEstacion = (IP) => {
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 388,
      params: {IP},
      fnOk: (resp) => {     
        console.log(resp);      
        let estacionPorIP = resp?.dataList[0];   
        setData(estacionPorIP);
        // window.localStorage.setItem('Estacion', JSON.stringify(estacionPorIP));
      }
    });
  };

  const validarTurnoAbierto = () => {
    const estacion = window.localStorage.getItem('Estacion') ? JSON.parse(window.localStorage.getItem('Estacion')) : {FLG_ESTADO_TURNO: false}
    const {FLG_ESTADO_TURNO} = estacion;

    if (FLG_ESTADO_TURNO) setData(estacion);
    else obtenerIp();
  };

  const ipPublica = async () => {
    const res = await fetch('https://api.ipify.org/?format=json');
    let ipPublica = await res.json();
    console.log('IP_PUBLICA');
    console.log(ipPublica.ip);
  }

  useEffect(() => {
    validarTurnoAbierto();
    // ipPublica();
    // obtenerIp2();
  }, []);

  return (
    <Container component="main" maxWidth="xs" className={classes.fondo}>
      <CssBaseline />
      <div className={classes.paper}>
        {/* <Avatar className={classes.avatar}>
          <LockOutlinedIcon />
        </Avatar> */}
        <ImageListItem component="div">
          <img
              className={classes.img_logo}
              src={`${"http://test.emilia.pe:8080/icon-logo.png"}?h=80&fit=crop&auto=format`}
              loading="lazy"
              height="80px !important"
              width="auto"
            />
        </ImageListItem>
        <Typography component="h6" variant="h6">
          Te damos la bienvenida a Emilia.pe
        </Typography>
        <form className={classes.form} autoComplete="off">
          <TextField
            variant="outlined"
            margin="normal"
            required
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
            type="password"
            id="password"
            size="small"
            onChange={ handleInputChange }
          />
          {/* <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Remember me"
          /> */}
          <Button
            type="button"
            fullWidth
            variant="contained"
            className={classes.submit}
            onClick={handleLogin}
          >
            Iniciar Sesión
          </Button>
        </form>
      </div>
      <Controls.SimpleBackdrop open={loader}/>
    </Container>
  );
};

export default LoginPage;
