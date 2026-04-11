import logo from './logo.svg';
import './App.css';
import SignIn from './pages/signin';
import SignUp  from './pages/signup';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className='App'>
        <Routes>
            <Route path="/signup" element={<SignUp/>} />
             <Route path="/signin" element={<SignIn/>} />
             <Route path="/" element={<></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
