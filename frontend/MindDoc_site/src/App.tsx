import React from "react";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/loginPage";
import { Route, Routes } from "react-router-dom";
import SignupPage from "./Pages/SignUp";
import AboutusPage from "./Pages/Aboutus";
import ContactUsPage from "./Pages/Contactus";
import FAQPage from "./Pages/FAQspage";
import EEGUploadPage from "./Pages/PredictionDashboard";
import PatientsListPage from "./Pages/PatientList";
import AddPatientPage from "./Pages/AddPatient";

const MindDocPage: React.FC = () => {
  return (
    
    <>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path = "/about" element = {<AboutusPage />} />
      <Route path="/contact" element = {<ContactUsPage />} />
      <Route path="/faq" element = {<FAQPage />} />
      <Route path="/predictionDashboard" element = {<EEGUploadPage />} />
      <Route path="/patientlist" element = { <PatientsListPage />} />
      <Route path="/addpatient" element = {<AddPatientPage />} />
      <Route path="/researchPaper" Component={()=>{
        window.location.href="https://drive.google.com/file/d/1Qdy45mTxl6BBO0siACMlVoYI9zlVPPP9/view?usp=sharing"
        return null
      }} />
    </Routes>
    </>
  );
};

export default MindDocPage;
