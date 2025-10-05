import React from "react";
import Weather from "./Weather";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-blue-50 to-white flex flex-col items-center p-6">
      {/* App Header */}
      <header className="w-full max-w-2xl text-center bg-green-500 text-white py-6 rounded-2xl shadow-lg mb-8">
        <h1 className="text-4xl font-bold">Welcome to My WEATHERApp</h1>
        <p className="mt-2 text-gray-100 text-lg">
          Get live weather updates for any city
        </p>
      </header>

      {/* Weather Component */}
      <Weather />
    </div>
  );
}

export default App;
