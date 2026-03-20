import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddService from './pages/AddService'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alta" element={<AddService />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;