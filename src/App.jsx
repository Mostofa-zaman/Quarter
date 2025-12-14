
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RootLayout from './components/layout/RootLayout';
import About from './pages/About';
import Home from './pages/Home'
import Propertis from './pages/Properties';
import Agent from './pages/Agent';
import Blog from './pages/Blog';

import Contact from './pages/Contact';
import PropertyList from './pages/PropertyList';
import PropertyDetails from './pages/PropertyDetails';
import FaqPages from './pages/FaqPages';
import Error from './pages/Error';
import Servise from './pages/Servise';


const queryClient = new QueryClient();
function App() {

  return (
   <div>
     <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="properties" element={<Propertis/>} />
            <Route path="propertylist" element={<PropertyList/>} />
            <Route path="propertydetails" element={<PropertyDetails/>} />
            <Route path="blog" element={<Blog/>} />
            <Route path="servise" element={<Servise/>} />
            <Route path="agent" element={<Agent/>} />
            <Route path="pages" element={<FaqPages/>} />
            <Route path="error" element={<Error/>} />
            <Route path="contact" element={<Contact/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
   
   </div>
  )
}

export default App
