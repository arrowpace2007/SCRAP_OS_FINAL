"use client";

import { FC } from "react";

interface CoreUnitProps {
  isAwake: boolean;
  currentCoins: number;
  capacity: number;
}

export const CoreUnit: FC<CoreUnitProps> = ({ isAwake, currentCoins, capacity }) => {
  const fillPercentage = Math.min(100, (currentCoins / capacity) * 100);

  return (
    <div className="core-unit-container">
      {/* Main Chassis */}
      <div className={`core-chassis ${isAwake ? "active" : "dormant"}`}>
        {/* Sensor Array (Face) - High Contrast */}
        <div className="sensor-array">
          {/* Left Eye - Optic Lens */}
          <div className="optic-unit left">
            <div className={`lens-shutter ${!isAwake ? 'closed' : ''}`}></div>
            <div className="lens-core"></div>
          </div>

          {/* Bridge */}
          <div className="bridge-connector"></div>

          {/* Right Eye - Optic Lens (Symmetric) */}
          <div className="optic-unit right">
            <div className={`lens-shutter ${!isAwake ? 'closed' : ''}`}></div>
            <div className="lens-core"></div>
          </div>
        </div>

        {/* Mouth Slot - Dynamic Emotion */}
        <div className={`mouth-slot ${isAwake ? 'happy' : 'sad'}`}>
          <div className="mouth-line"></div>
        </div>

        {/* Status Light */}
        <div className="status-indicator">
          <div className={`status-led ${isAwake ? "led-green" : "led-red"}`}></div>
          <span className="status-text">{isAwake ? "ONLINE" : "OFFLINE"}</span>
        </div>

        {/* Deco Corners */}
        <div className="corner c-tl"></div>
        <div className="corner c-tr"></div>
        <div className="corner c-bl"></div>
        <div className="corner c-br"></div>
      </div>

      {/* Extraction Volume */}
      <div className="volume-indicator">
        <div className="volume-header">
          <span className="v-label">EXT. CAPACITY</span>
          <span className="v-val">{Math.floor(fillPercentage)}%</span>
        </div>
        <div className="volume-track">
          {/* Industrial segment markers */}
          <div className="track-marker" style={{ left: '25%' }}></div>
          <div className="track-marker" style={{ left: '50%' }}></div>
          <div className="track-marker" style={{ left: '75%' }}></div>

          <div
            className="volume-fill"
            style={{ width: `${fillPercentage}%` }}
          ></div>
        </div>
      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          max-width: 280px; /* Mobile safe width */
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .core-chassis {
          position: relative;
          aspect-ratio: 1;
          background: #F5F0E6; /* Off-white */
          border: 4px solid #1D1D1D;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 8px 8px 0px #1D1D1D;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          padding-top: 10px; /* Slight offset for face balance */
        }

        .core-chassis.dormant {
          background: #C4BDB0; /* Darker grey-beige */
          filter: grayscale(100%) brightness(0.9);
          box-shadow: 4px 4px 0px #555;
          transform: translateY(2px);
        }

        .sensor-array {
          display: flex;
          align-items: center;
          gap: 16px; /* Optimized spacing */
          margin-bottom: 20px;
          z-index: 2;
        }

        .optic-unit {
          width: 65px;
          height: 65px;
          background: #F5F0E6;
          border: 3px solid #1D1D1D;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: inset 3px 3px 6px rgba(0,0,0,0.05); /* Subtle depth */
        }
        
        .lens-core {
           width: 28px;
           height: 28px;
           background: #1D1D1D;
           border-radius: 50%;
           animation: scan 4s infinite ease-in-out;
           transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); /* Bouncy transition */
           position: relative;
        }
        
        /* Glint on the eye */
        .lens-core::after {
            content: '';
            position: absolute;
            top: 6px;
            right: 6px;
            width: 6px;
            height: 6px;
            background: white;
            border-radius: 50%;
            opacity: 0.8;
        }

        .core-chassis.dormant .lens-core {
            transform: scale(0.6);
            animation: none;
            background: #555;
        }
        
        .lens-shutter {
           position: absolute;
           top: 0; left: 0; right: 0; height: 0%;
           background: #1D1D1D;
           animation: blink 6s infinite;
           z-index: 2;
           transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .lens-shutter.closed {
            height: 75%; /* Sleepy/Sad eyes */
            animation: none;
        }

        .bridge-connector {
           width: 14px;
           height: 4px;
           background: #1D1D1D;
           border-radius: 2px;
           opacity: 0.8;
        }

        /* Mouth Styles */
        .mouth-slot {
           width: 60px;
           height: 24px;
           display: flex;
           justify-content: center;
           align-items: center;
           transition: all 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55); /* Expressive bounce */
        }

        .mouth-line {
            width: 32px;
            height: 4px;
            background: #1D1D1D;
            border-radius: 4px;
            transition: all 0.4s ease;
        }

        /* Happy State */
        .mouth-slot.happy .mouth-line {
            width: 36px;
            height: 18px;
            background: transparent;
            border-bottom: 5px solid #1D1D1D;
            border-radius: 50%;
            margin-top: -8px;
        }

        /* Sad State */
        .mouth-slot.sad .mouth-line {
            width: 36px;
            height: 18px;
            background: transparent;
            border-top: 5px solid #1D1D1D;
            border-radius: 50%;
            margin-top: 10px;
            opacity: 0.8;
        }

        .status-indicator {
           position: absolute;
           top: 10px;
           left: 10px;
           display: flex;
           align-items: center;
           gap: 6px;
           background: #1D1D1D;
           padding: 4px 8px;
           border-radius: 4px;
           z-index: 10;
        }

        .status-text {
           font-family: var(--font-mono);
           font-size: 9px;
           color: #fff;
           letter-spacing: 1px;
           font-weight: 700;
        }

        .status-led {
           width: 6px;
           height: 6px;
           border-radius: 50%;
        }

        .led-green { background: #00FF00; box-shadow: 0 0 6px #00FF00; }
        .led-red { background: #FF3333; opacity: 0.5; }

        .corner {
           position: absolute;
           width: 10px;
           height: 10px;
           border: 2px solid #E63946;
           opacity: 0.8;
        }
        
        .c-tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .c-tr { top: 6px; right: 6px; border-left: none; border-bottom: none; }
        .c-bl { bottom: 6px; left: 6px; border-right: none; border-top: none; }
        .c-br { bottom: 6px; right: 6px; border-left: none; border-top: none; }

        .volume-indicator {
           border: 2px solid #1D1D1D;
           padding: 6px;
           background: #fff;
           box-shadow: 3px 3px 0px rgba(0,0,0,0.1);
        }

        .volume-header {
           display: flex;
           justify-content: space-between;
           margin-bottom: 6px;
           font-family: var(--font-tech);
           font-size: 10px;
           color: #666;
           letter-spacing: 1px;
           font-weight: 700;
        }

        .v-val { font-weight: 700; color: #1D1D1D; }

        .volume-track {
           height: 16px;
           background: #eee;
           border: 2px solid #1D1D1D;
           position: relative;
        }

        .volume-fill {
           height: 100%;
           background: #E63946;
           transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
           /* Striped pattern */
           background-image: linear-gradient(
             45deg,
             rgba(255, 255, 255, 0.2) 25%,
             transparent 25%,
             transparent 50%,
             rgba(255, 255, 255, 0.2) 50%,
             rgba(255, 255, 255, 0.2) 75%,
             transparent 75%,
             transparent
           );
           background-size: 12px 12px;
        }

        .track-marker {
           position: absolute;
           top: 0; bottom: 0; width: 1px;
           background: rgba(29, 29, 29, 0.2);
           z-index: 2;
        }

        @keyframes blink {
           0%, 48%, 52%, 100% { height: 0%; }
           50% { height: 25%; }
        }

        @keyframes scan {
           0%, 100% { transform: scale(1); }
          50% { transform: scale(0.9); }
        }
      `}</style>
    </div>
  );
};
