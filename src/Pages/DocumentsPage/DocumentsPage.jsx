import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import NavBar from "../../Components/NavBar";

const DocumentsPage = () => {
  const [licenseFile, setLicenseFile] = useState(null);
  const [idFile, setIdFile] = useState(null);

  const navigate = useNavigate();
  const isVerified = licenseFile && idFile;

  return (
  <div className="flex min-h-screen bg-gray-100 ml-17 mt-6">

      <NavBar/>

      {/* ✅ MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col ml-64">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-gray-800">
            Document Verification
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Upload your documents to proceed with booking
          </p>
        </div>

        {/* 🔥 DOCUMENT SECTION */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">

          <div className="grid md:grid-cols-2 gap-8">

            {/* LICENSE */}
            <div className="space-y-4">

              <div className="flex justify-between items-center">
                <h3 className="text-gray-800 font-medium">
                  Driving License
                </h3>

                <span className={`text-xs px-3 py-1 rounded-full ${
                  licenseFile
                    ? "bg-gray-200 text-gray-700"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {licenseFile ? "Pending" : "Not Uploaded"}
                </span>
              </div>

              <div className="border border-gray-200 rounded-xl p-6 bg-gray-50 text-center">
                {licenseFile ? (
                  <div className="text-gray-700">
                    <p className="font-medium">{licenseFile.name}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {(licenseFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">
                    No file uploaded
                  </p>
                )}
              </div>

              <label>
                <input
                  type="file"
                  onChange={(e) => setLicenseFile(e.target.files[0])}
                  className="hidden"
                />
                <div className="border border-gray-300 rounded-lg text-center py-2 text-sm cursor-pointer hover:bg-gray-100 transition">
                  {licenseFile ? "Replace File" : "Upload License"}
                </div>
              </label>

            </div>

            {/* ID PROOF */}
            <div className="space-y-4">

              <div className="flex justify-between items-center">
                <h3 className="text-gray-800 font-medium">
                  ID Proof
                </h3>

                <span className={`text-xs px-3 py-1 rounded-full ${
                  idFile
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {idFile ? "Verified" : "Not Uploaded"}
                </span>
              </div>

              <div className="border border-gray-200 rounded-xl p-6 bg-gray-50 text-center">
                {idFile ? (
                  <div className="text-gray-700">
                    <p className="font-medium">{idFile.name}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {(idFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">
                    No file uploaded
                  </p>
                )}
              </div>

              <label>
                <input
                  type="file"
                  onChange={(e) => setIdFile(e.target.files[0])}
                  className="hidden"
                />
                <div className="border border-gray-300 rounded-lg text-center py-2 text-sm cursor-pointer hover:bg-gray-100 transition">
                  {idFile ? "Replace File" : "Upload ID Proof"}
                </div>
              </label>

            </div>

          </div>

          {/* STATUS */}
          <div className="mt-8 text-sm text-gray-500">
            Verification usually takes a few hours. You’ll be notified once completed.
          </div>

        </div>

        {/* 🔥 HISTORY */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 mt-8">
          <h3 className="font-medium text-gray-800 mb-4">Upload History</h3>

          <table className="w-full text-sm">
            <thead className="text-gray-400 border-b">
              <tr>
                <th className="text-left py-2">Document</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="text-center">
              <tr className="border-b">
                <td className="text-left py-3">Driving License</td>
                <td>10 Apr 2024</td>
                <td className="text-gray-600">Pending</td>
              </tr>

              <tr>
                <td className="text-left py-3">ID Proof</td>
                <td>01 Apr 2024</td>
                <td className="text-black font-medium">Verified</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 🔥 BUTTON */}
        <div className="mt-10">
          <button
            disabled={!isVerified}
            onClick={() => navigate("/payments")}
            className={`w-full py-3 rounded-xl font-medium transition ${
              isVerified
                ? "bg-black text-white hover:bg-gray-900"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Proceed to Payment
          </button>
        </div>

      </div>
    </div>
  );
};

export default DocumentsPage;