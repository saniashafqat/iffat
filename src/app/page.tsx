// pages/index.js

import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Welcome to PAIB</h1>
      <img 
        src="/paib.jpg" 
        alt="PAIB" 
        className="w-full max-w-md rounded shadow-lg mb-8"
      />
      <div className="bg-white p-6 rounded shadow-md max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">About PAIB</h2>
        <p className="text-gray-700 leading-relaxed">
          The Pakistan Artificial Intelligence Board (PAIB) is a national initiative focused on 
          promoting the research, development, and application of Artificial Intelligence in 
          various sectors across Pakistan. Our mission is to empower future generations through 
          AI education, ethical frameworks, and innovation-driven policies.
        </p>
      </div>
    </div>
  )
}

export default Home
