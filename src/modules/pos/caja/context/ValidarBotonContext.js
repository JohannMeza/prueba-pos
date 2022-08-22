import { createContext, useState } from "react";

const ValidarBotonContext = createContext();

const ValidarBotonProvider = ({ children }) => {
  const [validate, setValidate] = useState(false);

  const handleValidate = (e) => {
    setValidate(true);
  };

  const data = { validate, handleValidate };

  return (
    <ValidarBotonContext.Provider value={data}>
      {children}
    </ValidarBotonContext.Provider>
  );
};

export { ValidarBotonProvider };
export default ValidarBotonContext;
