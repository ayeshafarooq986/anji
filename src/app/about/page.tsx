import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About GlobalSite</h1>
      <p className="mb-6">
        GlobalSite is a community-driven platform that connects people across the world. 
        Our mission is to promote unity, cultural exchange, and mutual growth.
      </p>

      {/* About Image */}
      <img
        src="/imag.jpeg"
        alt="About GlobalSite"
        className="mx-auto rounded-lg shadow-md w-64 h-44 object-cover"
      />
    </div>
  );
};

export default AboutPage;
