import React, { createContext, useState } from 'react';
import { ContainerRoutes } from '../../routers/ContainerRoutes';
import Controls from '../components/Controls';

export const Context = React.createContext({});

const ContainerLayout = () => {

    const [ loader, setLoader ] = useState(false);

    
    return (
      <>
        <Context.Provider value={{ loader, setLoader }}>
          <ContainerRoutes />
          <Controls.SimpleBackdrop open={ loader }/>
        </Context.Provider>
      </>
    );
};

export default ContainerLayout;