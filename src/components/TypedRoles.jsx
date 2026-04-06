import React, { useState, useEffect } from 'react';

const TypedRoles = () => {
  const roles = ["DATA ENTHUSIAST", "JUNIOR DEVELOPER"];
  const [index, setIndex] = useState(0);
  const [key, setKey] = useState(0); // For triggering re-animation on role change

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
      setKey((prevKey) => prevKey + 1); // Increment key to restart the animation
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center md:justify-start mb-8">
      <div className="bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full backdrop-blur-sm">
        <h2 key={key} className="text-sm md:text-base font-bold text-primary animate-slide-up uppercase tracking-[0.2em]">
          {roles[index]}
        </h2>
      </div>
    </div>
  );
};

export default TypedRoles;
