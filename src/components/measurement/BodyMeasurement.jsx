// src/components/measurement/BodyMeasurement.jsx
import React, { useRef, useState, useEffect } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as bodyPix from '@tensorflow-models/body-pix';
import './BodyMeasurement.css';

const BodyMeasurement = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [model, setModel] = useState(null);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [measurements, setMeasurements] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadModel();
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const loadModel = async () => {
    try {
      await tf.ready();
      const loadedModel = await bodyPix.load();
      setModel(loadedModel);
    } catch (err) {
      setError('Failed to load AI model: ' + err.message);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      videoRef.current.srcObject = stream;
    } catch (err) {
      setError('Camera access denied: ' + err.message);
    }
  };

  const takeMeasurement = async () => {
    if (!model || !videoRef.current) return;

    setIsMeasuring(true);
    setError('');

    try {
      const segmentation = await model.segmentPerson(videoRef.current);
      const measurements = calculateMeasurements(segmentation);
      setMeasurements(measurements);
      
      // Draw segmentation on canvas
      const ctx = canvasRef.current.getContext('2d');
      bodyPix.drawMask(
        canvasRef.current,
        videoRef.current,
        segmentation,
        0.7,
        0,
        false
      );
    } catch (err) {
      setError('Measurement failed: ' + err.message);
    } finally {
      setIsMeasuring(false);
    }
  };

  const calculateMeasurements = (segmentation) => {
    // This is a simplified calculation - real implementation would be more complex
    // and would require proper pose detection and scaling
    const { width, height } = segmentation;
    
    // Mock measurements based on segmentation data
    // In a real app, you'd use pose detection and proper algorithms
    const shoulderWidth = Math.round((width * 0.25) / 10) * 10; // cm
    const chest = Math.round((width * 0.35) / 10) * 10; // cm
    const waist = Math.round((width * 0.28) / 10) * 10; // cm
    const hips = Math.round((width * 0.32) / 10) * 10; // cm
    const heightCm = Math.round((height * 0.4) / 10) * 10; // cm

    return {
      shoulderWidth,
      chest,
      waist,
      hips,
      height: heightCm,
      sleeveLength: Math.round(heightCm * 0.4),
      inseam: Math.round(heightCm * 0.45)
    };
  };

  return (
    <div className="measurement-container">
      <h2>Body Measurement</h2>
      
      <div className="camera-section">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="camera-feed"
        />
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          className="measurement-canvas"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="controls">
        <button onClick={startCamera} className="btn primary">
          Start Camera
        </button>
        <button 
          onClick={takeMeasurement} 
          disabled={!model || isMeasuring}
          className="btn secondary"
        >
          {isMeasuring ? 'Measuring...' : 'Take Measurements'}
        </button>
      </div>

      {measurements && (
        <div className="measurements-result">
          <h3>Your Measurements</h3>
          <div className="measurements-grid">
            <div className="measurement-item">
              <span>Height:</span>
              <strong>{measurements.height} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Chest:</span>
              <strong>{measurements.chest} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Waist:</span>
              <strong>{measurements.waist} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Hips:</span>
              <strong>{measurements.hips} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Shoulder Width:</span>
              <strong>{measurements.shoulderWidth} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Sleeve Length:</span>
              <strong>{measurements.sleeveLength} cm</strong>
            </div>
            <div className="measurement-item">
              <span>Inseam:</span>
              <strong>{measurements.inseam} cm</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BodyMeasurement;