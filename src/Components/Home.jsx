import React from "react";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200">
      <div className="text-center bg-white shadow-xl rounded-2xl p-10 max-w-md border border-gray-200">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4">
          Welcome to CRM Portal
        </h1>
        <p className="text-gray-600 mb-6">
          Manage customers, cases, and team members efficiently.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/login"
            className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </a>
          <a
            href="/register"
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition"
          >
            Register
          </a>
        </div>
      </div>
    </div>
  );
}

export default Home;
