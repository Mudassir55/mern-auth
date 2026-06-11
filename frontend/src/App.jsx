import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';

const App = () => {
  return (
    <>
      <Header />
      <ToastContainer position='top-right' theme='colored' />
      <main className='app-main'>
        <Outlet />
      </main>
    </>
  );
};

export default App;
