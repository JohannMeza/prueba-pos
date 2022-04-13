import React, { createContext } from 'react';
import { ContainerRoutes } from '../../routers/ContainerRoutes';
import Controls from '../components/Controls';


export const Context = React.createContext({});

const ContainerLayout = () => {

    const [ context, setContext ] = React.useState({loader: false, permisos: [], params: {}})

    return (
      <>
        <Context.Provider value={[ context, setContext ]}>
          <ContainerRoutes />
          <Controls.SimpleBackdrop open={ context.loader }/>
        </Context.Provider>
      </>
    );
};

export default ContainerLayout;