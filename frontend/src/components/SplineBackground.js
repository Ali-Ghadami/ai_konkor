import React from "react";

const SplineBackground = () => {
  return (
    <div className="fixed inset-0 z-0 w-full h-full">
      <script
        type="module"
        src="https://unpkg.com/@splinetool/viewer@1.10.38/build/spline-viewer.js"
      ></script>
      <spline-viewer
        loading-anim-type="spinner-small-dark"
        url="https://prod.spline.design/7Crv7xepWnJvZa0E/scene.splinecode"
        className="w-full h-full"
      ></spline-viewer>
    </div>
  );
};

export default SplineBackground;
