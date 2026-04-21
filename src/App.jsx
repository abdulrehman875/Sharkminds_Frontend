import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import JoinUs from './pages/JoinUs'
import WebDevelopment from './pages/WebDevelopment'
import AppDevelopment from './pages/AppDevelopment'
import AI from './pages/AI'
import DevOps from './pages/DevOps'
import CustomSoftware from './pages/CustomSoftware'
import UiUx from './pages/UiUx'
import Data from './pages/Data'
import CyberSecurity from './pages/CyberSecurity'
import Cloud from './pages/Cloud'
import Ecommerce from './pages/Ecommerce'
import Design from './pages/Design'
import ServiceForm from './pages/ServiceForm'
import Travel from './pages/Travel'
import Telecom from './pages/Telecom'
import Healthcare from './pages/Healthcare'
import Tech from './pages/Tech'
import Startup from './pages/Startup'
import Education from './pages/Education'
import Cpg from './pages/Cpg'
import Ecom from './pages/Ecom'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/JoinUs" element={<JoinUs />} />
         <Route path="/Web" element={<WebDevelopment />} />
         <Route path="/App" element={<AppDevelopment />} />
         <Route path="/Ai" element={<AI />} />
         <Route path="/DevOps" element={<DevOps />} />
         <Route path="/CustomSoftware" element={<CustomSoftware />} />
         <Route path="/UiUx" element={<UiUx />} />
         <Route path="/Data" element={<Data />} />
         <Route path="/Security" element={<CyberSecurity />} />
         <Route path="/Cloud" element={<Cloud />} />
         <Route path="/Ecommerce" element={<Ecommerce />} />
         <Route path="/Design" element={<Design />} />
         <Route path="/form" element={<ServiceForm />} />
         <Route path="/travel" element={<Travel />} />
         <Route path="/telecom" element={<Telecom />} />
         <Route path="/healthcare" element={<Healthcare />} />
         <Route path="/technology" element={<Tech />} />
         <Route path="/startups" element={<Startup />} />
         <Route path="/education" element={<Education />} />
         <Route path="/retail" element={<Cpg />} />
         <Route path="/ecom" element={<Ecom />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App