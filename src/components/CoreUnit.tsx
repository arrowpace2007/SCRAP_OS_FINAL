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
        {/* Eyebrows (Expression) */}
        <div className={`eyebrow left ${!isAwake ? 'sad' : 'happy'}`}></div>
        <div className={`eyebrow right ${!isAwake ? 'sad' : 'happy'}`}></div>

        {/* Stress Lines (Only when Sad) */}
        <div className={`stress-mark ${!isAwake ? 'visible' : ''}`}>
          <span></span><span></span><span></span>
        </div>

        {/* Sensor Array (Face) - High Contrast */}
        <div className="sensor-array">
          {/* Cheeks (Blush) */}
          <div className={`cheek left ${isAwake ? 'active' : ''}`}></div>
          <div className={`cheek right ${isAwake ? 'active' : ''}`}></div>

          {/* Left Eye - Optic Lens */}
          <div className="optic-unit left">
            <div className={`lens-shutter ${!isAwake ? 'closed' : ''}`}></div>
            <div className="lens-core">
              <div className="lens-glint"></div>
            </div>
          </div>

          {/* Right Eye - Optic Lens (Symmetric) */}
          <div className="optic-unit right">
            <div className={`lens-shutter ${!isAwake ? 'closed' : ''}`}></div>
            <div className="lens-core">
              <div className="lens-glint"></div>
            </div>
          </div>
        </div>

        {/* Vertical Nose */}
        <div className="nose-unit"></div>

        {/* Mouth Slot - Dynamic Emotion */}
        <div className="mouth-container">
          <svg width="40" height="20" viewBox="0 0 40 20" className={`mouth-svg ${isAwake ? 'happy' : 'sad'}`}>
            {/* Happy Path: Cute Smile */}
            <path d="M 10 8 Q 20 18 30 8" fill="none" stroke="#2D2D2D" strokeWidth="4" strokeLinecap="round" className="smile-path" />
            {/* Sad Path: Small Frown */}
            <path d="M 12 14 Q 20 8 28 14" fill="none" stroke="#2D2D2D" strokeWidth="4" strokeLinecap="round" className="frown-path" />
          </svg>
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
          gap: 20px;
        }

        .core-chassis {
          position: relative;
          aspect-ratio: 1;
          background: linear-gradient(135deg, #F9F7F2 0%, #F0EAE0 100%);
          border: 4px solid #1D1D1D;
          border-radius: 40px; /* Squircle */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 
            8px 8px 0px #1D1D1D,
            inset 0 0 40px rgba(0,0,0,0.03);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          padding-top: 12px;
          animation: float 6s ease-in-out infinite;
        }

        .core-chassis.dormant {
          background: #C4BDB0; 
          filter: grayscale(100%) brightness(0.95);
          box-shadow: 4px 4px 0px #555;
          transform: translateY(4px) scale(0.98);
          animation: none;
        }
        
        /* Eyebrows */
        .eyebrow {
            position: absolute;
            width: 32px;
            height: 6px;
            background: #2D2D2D;
            border-radius: 6px;
            top: 60px; /* Position above eyes */
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            z-index: 5;
        }
        
        .eyebrow.left { left: 55px; }
        .eyebrow.right { right: 55px; }

        .eyebrow.left.happy { transform: translateY(0) rotate(-10deg); }
        .eyebrow.right.happy { transform: translateY(0) rotate(10deg); }

        .eyebrow.left.sad { transform: translateY(10px) rotate(15deg); }
        .eyebrow.right.sad { transform: translateY(10px) rotate(-15deg); }

        /* Stress Lines (Anime Style) */
        .stress-mark {
            position: absolute;
            top: 50px;
            right: 40px;
            display: flex;
            gap: 4px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .stress-mark.visible { opacity: 1; }
        .stress-mark span {
            width: 4px;
            height: 12px;
            background: #555;
            border-radius: 2px;
            animation: pulse-stress 1s infinite alternate;
        }
        .stress-mark span:nth-child(2) { height: 18px; margin-top: -3px; }

        .sensor-array {
          display: flex;
          align-items: center;
          gap: 28px; 
          margin-bottom: 24px; /* More space for nose */
          z-index: 2;
          position: relative;
          margin-top: 20px; /* Make room for eyebrows */
        }

        /* Blush Cheeks */
        .cheek {
            position: absolute;
            top: 55px; /* Below eyes */
            width: 24px;
            height: 12px;
            background: #FFB7B2; /* Soft pink */
            border-radius: 50%;
            opacity: 0;
            transition: opacity 0.5s ease;
            filter: blur(4px);
        }
        .cheek.left { left: -12px; }
        .cheek.right { right: -12px; }
        .cheek.active { opacity: 0.6; }

        .optic-unit {
          width: 80px;
          height: 80px;
          background: #FFF;
          border: 5px solid #1D1D1D;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: inset 4px 4px 10px rgba(0,0,0,0.1);
        }
        
        .lens-core {
           width: 36px;
           height: 36px;
           background: #1D1D1D;
           border-radius: 50%;
           animation: scan 5s infinite ease-in-out;
           transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
           position: relative;
        }

        /* Nice reflection glint */
        .lens-glint {
            position: absolute;
            top: 8px;
            right: 8px;
            width: 10px;
            height: 10px;
            background: white;
            border-radius: 50%;
            opacity: 1;
        }

        .core-chassis.dormant .lens-core {
            transform: scale(0.7);
            animation: none;
            background: #555;
        }
        
        .lens-shutter {
           position: absolute;
           top: 0; left: 0; right: 0; height: 0%;
           background: #1D1D1D;
           animation: blink 4s infinite;
           z-index: 2;
           transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .lens-shutter.closed {
            height: 60%; /* Less closed, more worried looking */
            animation: none;
        }

        .nose-unit {
            width: 8px;
            height: 8px; /* Button nose */
            background: #2D2D2D;
            border-radius: 50%;
            margin-bottom: 4px;
            opacity: 0.8; 
            margin-top: -10px;
        }

        /* Mouth Styles */
        .mouth-container {
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            transform: translateY(-2px);
        }

        .mouth-svg {
            overflow: visible;
        }

        .smile-path, .frown-path {
            transition: opacity 0.4s ease, stroke-dashoffset 0.6s ease;
            opacity: 0;
        }

        .mouth-svg.happy .smile-path { opacity: 1; }
        .mouth-svg.sad .frown-path { opacity: 1; }

        .status-indicator {
           position: absolute;
           top: 14px;
           left: 14px;
           display: flex;
           align-items: center;
           gap: 6px;
           background: rgba(29, 29, 29, 0.9);
           padding: 6px 10px;
           border-radius: 20px;
           z-index: 10;
           backdrop-filter: blur(4px);
        }

        .status-text {
           font-family: var(--font-mono);
           font-size: 8px;
           color: #fff;
           letter-spacing: 1px;
           font-weight: 800;
        }

        .status-led {
           width: 6px;
           height: 6px;
           border-radius: 50%;
        }

        .led-green { background: #00FF00; box-shadow: 0 0 8px #00FF00; }
        .led-red { background: #FF3333; opacity: 0.8; }

        .corner {
           position: absolute;
           width: 12px;
           height: 12px;
           border: 3px solid #E63946;
           opacity: 0.4;
           border-radius: 2px;
        }
        
        .c-tl { top: 12px; left: 12px; border-right: none; border-bottom: none; border-top-left-radius: 8px; opacity: 0; } 
        .c-tr { top: 12px; right: 12px; border-left: none; border-bottom: none; border-top-right-radius: 8px; }
        .c-bl { bottom: 12px; left: 12px; border-right: none; border-top: none; border-bottom-left-radius: 8px; }
        .c-br { bottom: 12px; right: 12px; border-left: none; border-top: none; border-bottom-right-radius: 8px; }

        .volume-indicator {
           border: 3px solid #1D1D1D;
           padding: 8px 12px;
           background: #fff;
           border-radius: 12px;
           box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
        }

        .volume-header {
           display: flex;
           justify-content: space-between;
           margin-bottom: 6px;
           font-family: var(--font-tech);
           font-size: 10px;
           color: #888;
           letter-spacing: 1px;
           font-weight: 700;
           text-transform: uppercase;
        }

        .v-val { font-weight: 900; color: #1D1D1D; }

        .volume-track {
           height: 18px;
           background: #EAEAEA;
           border: 2px solid #1D1D1D;
           border-radius: 8px;
           position: relative;
           overflow: hidden;
        }

        .volume-fill {
           height: 100%;
           background: #E63946;
           transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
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
           border-radius: 4px;
        }

        .track-marker {
           position: absolute;
           top: 0; bottom: 0; width: 1px;
           background: rgba(29, 29, 29, 0.1);
           z-index: 2;
        }

        @keyframes blink {
           0%, 48%, 52%, 100% { height: 0%; }
           50% { height: 25%; }
        }

        @keyframes scan {
           0%, 100% { transform: scale(1); }
           50% { transform: scale(0.95); }
        }
        
        @keyframes float {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-6px); }
        }
        
        @keyframes pulse-stress {
           from { opacity: 0.5; height: 10px; }
           to { opacity: 1; height: 14px; }
        }
      `}</style>
    </div>
  );
};
