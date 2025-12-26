import React, { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import axios from 'axios';

interface Patient {
  pid: string;
  name: string;
  age: number;
  result: string;
}

const PatientsListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch data when component mounts
  useEffect(() => {
    const fetchPatients = async () => {
      setLoading(true);
      setError(null);

      try {
        // Replace with your backend API URL
        const response = await axios.get("http://localhost:3000/patient/details");
        if(!response){
          throw new Error("Can not fetch the details of the patient");
        }else{
          setPatients(response.data);
        }
      } catch (err) {
        setError("An error occurred while fetching patient data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []); // Empty dependency array means this runs once when the component mounts

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.pid.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center w-full h-screen p-8 bg-gray-50">
      {/* Title */}
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Patients List</h2>

      {/* Search Bar */}
      <div className="flex items-center w-2/3 mb-6 border rounded-lg px-4 py-2 bg-white shadow-sm">
        <Search className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow outline-none"
        />
        <Filter className="text-gray-500 ml-2 cursor-pointer" />
      </div>

      {/* Loading, Error or Data Table */}
      {loading && (
        <div className="text-center text-gray-500">Loading patient data...</div>
      )}

      {error && (
        <div className="text-center text-red-500">{error}</div>
      )}

      {!loading && !error && (
        <div className="w-2/3 bg-white shadow-md rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left px-4 py-2 border-r font-semibold">PID</th>
                <th className="text-left px-4 py-2 border-r font-semibold">Name</th>
                <th className="text-left px-4 py-2 border-r font-semibold">Age</th>
                <th className="text-left px-4 py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((p) => (
                  <tr key={p.pid} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2 border-r">{p.pid}</td>
                    <td className="px-4 py-2 border-r">{p.name}</td>
                    <td className="px-4 py-2 border-r">{p.age}</td>
                    <td className="px-4 py-2">{p.result}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">
                    No patients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PatientsListPage;
