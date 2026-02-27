import React, { useRef, useEffect } from "react";
import { FaceMesh } from "@mediapipe/face_mesh";
import { Camera } from "@mediapipe/camera_utils";
import "./TryOn.css";

const glassesImg = new Image();
glassesImg.src = "/glasses/square1bg.png"; // ✅ correct Vite path

function TryOn() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const faceMesh = new FaceMesh({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    faceMesh.onResults((results) => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

      if (!results.multiFaceLandmarks) return;

      const landmarks = results.multiFaceLandmarks[0];

      // 👁 Eye points
      const leftEye = landmarks[33];
      const rightEye = landmarks[263];

      const eyeX = (leftEye.x + rightEye.x) / 2 * canvas.width;
      const eyeY = (leftEye.y + rightEye.y) / 2 * canvas.height;

      const eyeDistance =
        Math.abs(leftEye.x - rightEye.x) * canvas.width;

      const glassesWidth = eyeDistance * 2.2;
      const glassesHeight = glassesWidth * 0.45;

      ctx.drawImage(
        glassesImg,
        eyeX - glassesWidth / 2,
        eyeY - glassesHeight / 2,
        glassesWidth,
        glassesHeight
      );
    });

    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        await faceMesh.send({ image: videoRef.current });
      },
      width: 640,
      height: 480,
    });

    camera.start();
  }, []);

  return (
    <div className="tryon-container">
      <h1>👓 FitFrame Virtual Try-On</h1>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{ display: "none" }}
      />

      <canvas
        ref={canvasRef}
        width={640}
        height={480}
        className="output-canvas"
      />
    </div>
  );
}

export default TryOn;
