import { useEffect } from 'react'
import Login from '../src/Pages/Login.jsx'
import { Routes, Route } from 'react-router-dom'
import { setUserData } from './Redux/userSlice.js';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import Home from './Pages/Home.jsx';



function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fatch = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/v1/user/me', {
          withCredentials: true,
        })

        const data = response.data;
        dispatch(setUserData(data));
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    fatch()
  }, [])
  return (
    <div >
      <Routes>
        <Route path="/" element={setUserData ? <Home /> : <Login />} />
      </Routes>
    </div>
  )
}

export default App
