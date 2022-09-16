import React, { createContext, useCallback, useEffect, useMemo, useState, memo } from 'react';

export const AdminContext = createContext();

const stateFunctions = {
  // ADMINISTRADOR
  UNIR_CUENTA: false,
  TRANSFERIR_PRODUCTOS: false,
  SEPERACION_CUENTA: false,

  // SALON
  ABRIR_MESAS: false, 
}

const AdminContextProvider = ({children}) => {
  const [isAdmin, setIsAdmin] = useState(JSON.parse(sessionStorage.getItem("AUTH_ADMIN")));
  const [optionsAdmin, setOptionsAdmin] = useState(stateFunctions)
  const [dataLocalContext, setDataLocalContext] = useState(null)
  // const [optionsAdmin, setOptionsAdmin] = useState(JSON.parse(sessionStorage.getItem("AUTH_ADMIN_PAGE")) || stateFunctions)
  const openOptionsAdmin = (state) => {
    sessionStorage.setItem("AUTH_ADMIN", true)
    setIsAdmin(true)
    
    if (isAdmin) {
      setOptionsAdmin({
        ...stateFunctions,
        ...state
      })

      sessionStorage.setItem("AUTH_ADMIN_PAGE", JSON.stringify({...stateFunctions, ...state}))
    }
  }
  
  const closeOptionsAdmin = () => {
    if (isAdmin) {
      setOptionsAdmin(stateFunctions)
      sessionStorage.setItem("AUTH_ADMIN_PAGE", JSON.stringify(stateFunctions))
    }
  }

  const value = {
    openOptionsAdmin,
    closeOptionsAdmin,
    optionsAdmin,
    isAdmin,
    dataLocalContext,
    setDataLocalContext
  }

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  )
}

export default memo(AdminContextProvider)