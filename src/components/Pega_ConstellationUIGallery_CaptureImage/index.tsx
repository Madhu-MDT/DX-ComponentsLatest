import React, { useState, useEffect, useRef } from 'react';
import { withConfiguration } from '@pega/cosmos-react-core';
import type { PConnFieldProps } from './PConnProps';

import StyledPegaConstellationUiGalleryCaptureImageWrapper from './styles';

// interface for props
interface PegaConstellationUiGalleryCaptureImageProps extends PConnFieldProps {
  // Camera capture props
  description?: string;
  header?: string;
  captureButtonText?: string;
  retakeButtonText?: string;
  uploadButtonText?: string;
}

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaConstellationUiGalleryCaptureImage(props: PegaConstellationUiGalleryCaptureImageProps) {
  const {
    header,
    description,
    captureButtonText = 'Capture',
    retakeButtonText = 'Retake',
    uploadButtonText = 'Upload',
    getPConnect,
  } = props;
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      // Cleanup stream on unmount
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      setStream(mediaStream);
      setIsCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Unable to access camera. Please check permissions or try uploading an image instead.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setIsCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  };

  const retakeImage = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
        setIsCameraActive(false);
        stopCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleUseImage = () => {
    if (capturedImage && getPConnect) {
      const pConnect = getPConnect();
      if (pConnect && pConnect.getActionsApi && pConnect.getActionsApi().updateFieldValue) {
        pConnect.getActionsApi().updateFieldValue('pyImage', capturedImage);
      }
    }
  };

  return (
    <StyledPegaConstellationUiGalleryCaptureImageWrapper>
      <div className='psdk-capture-image'>
        <div className='psdk-capture-header'>
          <h3>{header || 'Capture Image'}</h3>
          {description && <p>{description}</p>}
        </div>

        <div className='psdk-capture-container'>
          {!capturedImage && !isCameraActive && (
            <div className='psdk-capture-start'>
              <button type='button' className='psdk-capture-btn' onClick={startCamera}>
                {captureButtonText}
              </button>
              <button type='button' className='psdk-upload-btn' onClick={triggerFileUpload}>
                {uploadButtonText}
              </button>
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </div>
          )}

          {isCameraActive && !capturedImage && (
            <div className='psdk-camera-view'>
              <video ref={videoRef} autoPlay playsInline className='psdk-camera-preview'>
                <track kind='captions' />
              </video>
              <canvas ref={canvasRef} style={{ display: 'none' }} />
              <div className='psdk-camera-controls'>
                <button type='button' className='psdk-capture-btn' onClick={captureImage}>
                  Capture 📸
                </button>
                <button type='button' className='psdk-cancel-btn' onClick={stopCamera}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {capturedImage && (
            <div className='psdk-image-preview'>
              <img src={capturedImage} alt='Captured' className='psdk-captured-image' />
              <div className='psdk-preview-controls'>
                <button type='button' className='psdk-retake-btn' onClick={retakeImage}>
                  {retakeButtonText}
                </button>
                <button type='button' className='psdk-use-btn' onClick={handleUseImage}>
                  Use Image
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className='psdk-error-message'>
              <p>{error}</p>
              <button type='button' className='psdk-upload-btn' onClick={triggerFileUpload}>
                Upload Image Instead
              </button>
            </div>
          )}
        </div>
      </div>
    </StyledPegaConstellationUiGalleryCaptureImageWrapper>
  );
}

export default withConfiguration(PegaConstellationUiGalleryCaptureImage);
