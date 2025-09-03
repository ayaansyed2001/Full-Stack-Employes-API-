import { Routes, Route } from 'react-router-dom';
import './App.css';
import Welcome from './Welcome';
import Header from './Header'; // Import Header
import Login from './Login'; // Import Login component if needed
import Register from './Register'; // Import Register component if needed
import Dashboard from  './Dashboard'; // Import Dashboard component if needed
import UpdateEmployee from './UpdateEmployee';
function App() {
  return (
    <>
      {/* <Header /> Add Header at the top */}
      <Routes>  {/* idhar se koi bhi route add kar sakte ho ya apun koi
      bhi page pe jaa sakte ho */}
        <Route path='/' element={<Welcome />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
       
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/show/:id' element={<UpdateEmployee />} />
      </Routes>
    </>
  );
}

export default App;
