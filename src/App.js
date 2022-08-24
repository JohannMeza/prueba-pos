import './App.css';
import React from 'react'
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { AppRouter } from './routers/AppRouter';
import AdminContextProvider from "./framework/context/AdminContext"


const App = () => {
  
  
  return (
    <AdminContextProvider>
      <Provider store={ store }>
        <BrowserRouter>
          <AppRouter/>
        </BrowserRouter>
      </Provider>
    </AdminContextProvider>
  )
}

export default App;



