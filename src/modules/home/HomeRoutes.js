import React from "react"
import { Route, Switch} from 'react-router-dom'
import HomeAdminPage from "./admin/HomeAdminPage"

const HomeRoutes = () => {
    return (
        <Switch>
            <Route exact path='' component={HomeAdminPage} />
        </Switch>
    )
}

export default HomeRoutes;
