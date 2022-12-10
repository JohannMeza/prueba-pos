import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import LoginPage from './login/LoginPage';


export const AuthModuleRoutes = () => {
    return (
        <Switch>
            <Route exact path="/auth/login"  component={ LoginPage } />
            <Redirect to="/auth/login" />
        </Switch>
    )
}
