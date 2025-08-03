import React from 'react';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center p-6">
      <h1 className="text-5xl font-bold text-green-400 mb-4">Welcome to GArcade</h1>
      <p className="text-lg text-gray-200 mb-6">A Premium Gateway to Google Cloud Skills Arcade</p>
      <a href="https://goo.gle/cloudarcade" target="_blank" rel="noopener noreferrer">
        <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition duration-300">
          Start Your Journey
        </button>
      </a>
    </div>
  );
};

export default App;
