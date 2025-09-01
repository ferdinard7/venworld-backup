import React from 'react';
import AllRoute from '../router'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PopupModal from '../../components/PopupModal/PopupModal';
import 'bootstrap/dist/css/bootstrap.min.css';



const App = () => {
  return (
    <div className="App" id='scrool'>
      <AllRoute />
      <ToastContainer />
      <PopupModal />
    </div>
  );
}

export default App;