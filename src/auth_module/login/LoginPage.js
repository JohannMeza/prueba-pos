import React from 'react';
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
    backgroundColor: '#EBECFF'
  }
}));

const LoginPage = (props) => {
  const classes = useStyles();

  const [ loader, setLoader ] = React.useState(false);
  const [ loginForm, handleInputChange ] = useForm( {username: '', password: ''} );
  
  const handleLogin = async (e) => {
    setLoader(true);
    e.preventDefault(); 
    localStorage.clear();
    if (loginForm['username'] !== '' && loginForm['password'] !== '') {
			try {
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

  return (
    <Container component="main" maxWidth="xs" className={classes.fondo}>
      <CssBaseline />
      <div className={classes.paper}>
        <Avatar className={classes.avatar}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Iniciar Sesión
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
