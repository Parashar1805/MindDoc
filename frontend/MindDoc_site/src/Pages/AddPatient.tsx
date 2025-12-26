import React, { useState, useEffect } from "react";
import axios from "axios";

const AddPatientPage: React.FC = () => {
  const [pid,setPid] = useState("")
  const [name, setName] = useState("");
  
  const [age, setAge] = useState<string | "">("");
  const [result, setResult] = useState<string>("");

  //  Fetch the result from localStorage when the component mounts
  useEffect(() => {
    const storedResult = localStorage.getItem("result");
    if (storedResult) {
      setResult(storedResult);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!pid ||!name || !age || !result) {
      alert("Please fill all the fields!");
      return;
    }

    const newPatient = { pid , name, age, result };
    console.log("New Patient:", newPatient);

    try {
      //  Send data to backend
      const res = await axios.post("http://localhost:3000/patient/addPatient", newPatient);
      console.log("Response:", res.data);
      alert("Patient added successfully!");
    } catch (error) {
      console.error("Error adding patient:", error);
      alert("Failed to add patient. Check the console for details.");
    }

    // Clear form fields
    setPid("");
    setName("");
    setAge("");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Add Patient</h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col space-y-4 w-80 bg-white p-6 rounded-lg shadow-md"
      >
        <input
          type="pid"
          placeholder="PID"
          value={pid}
          onChange={(e) => setPid(e.target.value)}
          className="border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        
        <input
          type="string"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(String(e.target.value))}
          className="border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Display fetched result */}
        <div className="border rounded px-3 py-2 bg-gray-100 text-gray-700">
          <span className="font-medium">Result:</span> {result || "No result found"}
        </div>

        <button
          type="submit"
          className="bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddPatientPage;
