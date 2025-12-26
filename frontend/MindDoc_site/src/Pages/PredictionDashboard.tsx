import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const EEGUploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handlePredict = async () => {
    if (!file) {
      alert("Please upload an EEG CSV file!");
      return;
    }

    // --- Example: FormData for backend upload ---
    const formData = new FormData();
    formData.append("csv_file", file);

    try {
      // Replace with your backend API endpoint
      const response = await fetch("http://localhost:8000/predictSeizureSurgery/", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if(data.result == 1){
        if(data.Surgery == 1){
          setPrediction("Seizure Detected and Require Surgery")
        }
        else{
          setPrediction("Seizure Detected but does not require surgery")
        }
      }else{
        setPrediction("No Seizure Detected")
      }
      
    } catch (error) {
      console.error(error);
      setPrediction("Error while predicting");
    }
  };

  useEffect(() =>{
    localStorage.setItem('result' , JSON.stringify(prediction))
  },[prediction])

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/5 bg-gray-100 border-r p-4">
        <h2 className="italic mb-4">Hi, Mitnick!</h2>
        <ul className="space-y-2">
          <li className="cursor-pointer hover:text-blue-500"><Link to = '/addpatient'>Add Patient</Link></li>
          <li className="cursor-pointer hover:text-blue-500"><Link to = '/patientlist'>View Patients List</Link></li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <h2 className="text-xl font-semibold mb-4">Upload the EEG</h2>

        {/* File Upload */}
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="mb-4 border p-2 rounded"
        />

        {/* Predict Button */}
        <button
          onClick={handlePredict}
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Predict
        </button>

        {/* Prediction Result */}
        <div className="mt-6 text-center">
          <h3 className="text-gray-700 mb-2">Prediction Result</h3>
          {prediction && (
            <div className="bg-green-100 border border-green-400 rounded p-6 w-64 text-xl font-bold">
              {prediction}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EEGUploadPage;
