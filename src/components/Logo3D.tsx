import React from 'react';

const Logo3D = () => {
  return (
    <div className="logo-container-3d">
      {/* Main 3D M Letter */}
      <div className="letter-m-3d">
        {/* Left vertical bar */}
        <div className="m-segment m-left-bar"></div>
        {/* Right vertical bar */}
        <div className="m-segment m-right-bar"></div>
        {/* Left diagonal */}
        <div className="m-segment m-left-diagonal"></div>
        {/* Right diagonal */}
        <div className="m-segment m-right-diagonal"></div>
        {/* Center connection */}
        <div className="m-segment m-center"></div>
      </div>
      
      {/* Floating digital cubes */}
      <div className="floating-cube cube-1"></div>
      <div className="floating-cube cube-2"></div>
      <div className="floating-cube cube-3"></div>
      <div className="floating-cube cube-4"></div>
      <div className="floating-cube cube-5"></div>
      <div className="floating-cube cube-6"></div>

      {/* Circuit lines */}
      <div className="circuit-grid">
        <div className="circuit-line line-1"></div>
        <div className="circuit-line line-2"></div>
        <div className="circuit-line line-3"></div>
      </div>
    </div>
  );
};

export default Logo3D;