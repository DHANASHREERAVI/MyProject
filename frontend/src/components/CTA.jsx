import React from "react";

export default function CTA() {
  return (
    <section className="mt-12 bg-indigo-600">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white">Start Verifying Certificates Today</h3>
            <p className="text-indigo-100 mt-2 max-w-xl">Join thousands of employers, institutions, and individuals who trust our verification platform.</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <input type="text" placeholder="Enter certificate ID or email" className="flex-grow md:flex-none w-full md:w-80 rounded-md px-4 py-2 border border-transparent focus:outline-none" />
            <button className="px-5 py-2 bg-white rounded-md font-medium text-indigo-600">Verify Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}
