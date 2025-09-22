import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to GlobalSite</h1>
      <p className="mb-6">Connecting communities worldwide for a better tomorrow.</p>

      {/* Home Image */}
      <img
        src="/img.png"
        alt="Global Community"
        className="mx-auto rounded-lg shadow-md w-72 h-48 object-cover"
      />
    </div>
  );
};

export default HomePage;


