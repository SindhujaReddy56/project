
import React, { useRef, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaceMesh } from "@mediapipe/face_mesh";
import { Camera } from "@mediapipe/camera_utils";
import axios from "axios";
import "./TryOn.css";

function TryOn() {

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const selectedGlass = location.state;

  const [added, setAdded] = useState(false);

  // ADD TO CART
  const addToCart = async () => {
    try {

      const userId = localStorage.getItem("userId");

      const response = await axios.post(
        "http://localhost:5000/api/cart/add",
        {
          userId: userId,
          name: selectedGlass.name,
          image: selectedGlass.image
        }
      );

      console.log(response.data);

      setAdded(true);

    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  useEffect(() => {

    const glassesImg = new Image();
    glassesImg.src = selectedGlass?.image || "/glasses/glass1.png";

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

      const leftEye = landmarks[33];
      const rightEye = landmarks[263];

      const eyeX = ((leftEye.x + rightEye.x) / 2) * canvas.width;
      const eyeY = ((leftEye.y + rightEye.y) / 2) * canvas.height;

      const eyeDistance =
        Math.abs(leftEye.x - rightEye.x) * canvas.width;

        const scale = selectedGlass.scale || 2.2;
        const heightRatio = selectedGlass.heightRatio || 0.45;
        const yOffset = selectedGlass.yOffset || 0;
        
        const glassesWidth = eyeDistance * scale;
        const glassesHeight = glassesWidth * heightRatio;
        ctx.drawImage(
          glassesImg,
          eyeX - glassesWidth / 2,
          eyeY - glassesHeight / 2 + yOffset,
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

    // ⏱ 1 minute timer
    const timer = setTimeout(() => {

      camera.stop();            // stop camera
      navigate("/glasses");     // go back to glasses page

    }, 30000); // 60000 ms = 1 minute

    // cleanup when leaving page
    return () => {
      clearTimeout(timer);
      camera.stop();
    };

  }, [selectedGlass, navigate]);

  return (
    <div className="tryon-container">
  
      <h1>👓 FitFrame Virtual Try-On</h1>
  
      <div className="tryon-layout">
  
        {/* Camera Section */}
        <div className="camera-section">
  
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ display: "none" }}
          />
  
          <canvas
            ref={canvasRef}
            width="640"
            height="480"
            className="output-canvas"
          />
  
        </div>
  
        {/* Product Info */}
        <div className="product-card">
  
          <img
            src={selectedGlass?.image}
            alt={selectedGlass?.name}
            className="product-image"
          />
  
          <h2>{selectedGlass?.name}</h2>
  
          <p className="price">₹{selectedGlass?.price}</p>
  
          <button className="cart-btn" onClick={addToCart}>
            🛒 Add to Cart
          </button>
  
          {added && (
            <p className="success-message">
              ✅ Glasses added to cart!
            </p>
          )}
  
        </div>
  
      </div>
  
    </div>
  );
}

export default TryOn;
