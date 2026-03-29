// Modern button styling with gradient backgrounds and hover effects
import styled, { css } from 'styled-components';

export default styled.div(() => {
  return css`
    margin: 0px 0;

    /* Modern button base styles */
    .psdk-capture-btn,
    .psdk-cancel-btn,
    .psdk-retake-btn,
    .psdk-use-btn,
    .psdk-upload-btn {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
      font-size: 14px;
      font-weight: 600;
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 120px;
      text-decoration: none;
      outline: none;
      position: relative;
      overflow: hidden;
    }

    /* Primary action buttons - vibrant gradient */
    .psdk-capture-btn,
    .psdk-use-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .psdk-capture-btn:hover,
    .psdk-use-btn:hover {
      background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
    }

    .psdk-capture-btn:active,
    .psdk-use-btn:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    }

    /* Secondary action buttons - subtle gradient */
    .psdk-retake-btn,
    .psdk-upload-btn {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }

    .psdk-retake-btn:hover,
    .psdk-upload-btn:hover {
      background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(245, 87, 108, 0.4);
    }

    .psdk-retake-btn:active,
    .psdk-upload-btn:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(245, 87, 108, 0.3);
    }

    /* Cancel button - warning style */
    .psdk-cancel-btn {
      background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
      color: #8b4513;
    }

    .psdk-cancel-btn:hover {
      background: linear-gradient(135deg, #fcb69f 0%, #ffecd2 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(252, 182, 159, 0.4);
    }

    .psdk-cancel-btn:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(252, 182, 159, 0.3);
    }

    /* Focus states for accessibility */
    .psdk-capture-btn:focus,
    .psdk-cancel-btn:focus,
    .psdk-retake-btn:focus,
    .psdk-use-btn:focus,
    .psdk-upload-btn:focus {
      outline: 2px solid #667eea;
      outline-offset: 2px;
    }

    /* Container styling */
    .psdk-capture-image {
      max-width: 100%;
      margin: 0 auto;
    }

    .psdk-capture-header {
      text-align: center;
      margin-bottom: 24px;
    }

    .psdk-capture-header h3 {
      font-size: 24px;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 8px;
    }

    .psdk-capture-header p {
      font-size: 16px;
      color: #718096;
      margin: 0;
    }

    .psdk-capture-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .psdk-capture-start {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .psdk-camera-view {
      position: relative;
      width: 100%;
      max-width: 400px;
    }

    .psdk-camera-preview {
      width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .psdk-camera-controls,
    .psdk-preview-controls {
      display: flex;
      gap: 12px;
      justify-content: center;
      margin-top: 16px;
      flex-wrap: wrap;
    }

    .psdk-image-preview {
      text-align: center;
    }

    .psdk-captured-image {
      max-width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .psdk-error-message {
      text-align: center;
      padding: 20px;
      background: #fef5e7;
      border-radius: 8px;
      color: #c05621;
    }

    .psdk-error-message p {
      margin-bottom: 12px;
    }

    /* Responsive design */
    @media (max-width: 480px) {
      .psdk-capture-btn,
      .psdk-cancel-btn,
      .psdk-retake-btn,
      .psdk-use-btn,
      .psdk-upload-btn {
        font-size: 13px;
        padding: 10px 20px;
        min-width: 100px;
      }

      .psdk-capture-start,
      .psdk-camera-controls,
      .psdk-preview-controls {
        flex-direction: column;
        align-items: center;
      }
    }

    /* Loading state animation */
    @keyframes pulse {
      0% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
      100% {
        opacity: 1;
      }
    }

    .loading {
      animation: pulse 1.5s ease-in-out infinite;
    }
  `;
});
