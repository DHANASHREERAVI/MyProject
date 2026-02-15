import { useState } from "react";

export default function VerifyForm() {
  const [certId, setCertId] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();
    alert(certId ? `Verifying Certificate ID: ${certId}` : "Enter a certificate ID");
  };

  return (
    <form onSubmit={handleVerify} className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Verify Certificate</h3>
      <input
        type="text"
        value={certId}
        onChange={(e) => setCertId(e.target.value)}
        placeholder="Enter Certificate ID"
        className="w-full px-4 py-2 border rounded-lg mb-4 outline-none"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Verify
      </button>
    </form>
  );
}
