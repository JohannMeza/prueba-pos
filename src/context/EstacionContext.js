import { useState } from "react";
import { createContext } from "react";

const EstacionContext = createContext();

const initialState = null;

const EstacionProvider = ({ children }) => {
  const [estacion, setEstacion] = useState();

  const data = {
    estacion,
    setEstacion,
  };

  return (
    <EstacionContext.Provider value={data}>{children}</EstacionContext.Provider>
  );
};

export { EstacionProvider };
export default EstacionContext;
