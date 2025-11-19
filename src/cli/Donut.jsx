import React, { useState, useEffect } from 'react';
import { Text } from 'ink';

const Donut = () => {
  const [frame, setFrame] = useState('');

  useEffect(() => {
    let A = 0;
    let B = 0;

    const renderFrame = () => {
      const b = [];
      const z = [];
      const width = 80; // Standard terminal width
      const height = 22; // Standard terminal height
      
      // Initialize buffers
      for(let k = 0; k < width * height; k++) {
        b[k] = " ";
        z[k] = 0;
      }

      const screenWidth = width;
      const screenHeight = height;

      // Torus generation
      for (let j = 0; j < 6.28; j += 0.07) {
        for (let i = 0; i < 6.28; i += 0.02) {
          const c = Math.sin(i);
          const d = Math.cos(j);
          const e = Math.sin(A);
          const f = Math.sin(j);
          const g = Math.cos(A);
          const h = d + 2;
          const D = 1 / (c * h * e + f * g + 5);
          const l = Math.cos(i);
          const m = Math.cos(B);
          const n = Math.sin(B);
          const t = c * h * g - f * e;
          
          // 3D to 2D projection
          const x = Math.floor(screenWidth / 2 + 30 * D * (l * h * m - t * n));
          const y = Math.floor(screenHeight / 2 + 15 * D * (l * h * n + t * m));
          const o = x + screenWidth * y;
          
          // Luminance index
          const N = Math.floor(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));

          if (screenHeight > y && y > 0 && x > 0 && screenWidth > x && D > z[o]) {
            z[o] = D;
            b[o] = ".,-~:;=!*#$@"[N > 0 ? N : 0];
          }
        }
      }

      // Join the array into lines
      let output = "";
      for (let k = 0; k < width * height; k++) {
           output += (k % width === width - 1) ? b[k] + "\n" : b[k];
      }
      
      setFrame(output);
      
      A += 0.04;
      B += 0.02;
    };

    const intervalId = setInterval(renderFrame, 50);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <Text>{frame}</Text>
  );
};

export default Donut;
