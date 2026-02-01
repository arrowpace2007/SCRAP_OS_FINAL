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
      {/* Pure Bauhaus - Swiss Grid Composition */}
      <div className={`bauhaus-poster ${isAwake ? "state-active" : "state-dormant"}`}>

        {/* Geometric Background Grid */}
        <div className="grid-line v-left"></div>
        <div className="grid-line v-right"></div>
        <div className="grid-line h-top"></div>

        {/* Status Typography - Sideways anchored */}
        <div className="typo-status">
          <span>{isAwake ? "SYSTEM_ACTIVE" : "SYSTEM_OFFLINE"}</span>
        </div>

        {/* The Face Composition */}
        <div className="geo-face">
          {/* Left Eye */}
          <div className="geo-eye left">
            <div className="pupil-shape"></div>
          </div>

          {/* Right Eye */}
          <div className="geo-eye right">
            <div className="pupil-shape"></div>
          </div>

          {/* Nose - Triangle */}
          <div className="geo-nose"></div>

          {/* Mouth - SemiCircle or Line */}
          <div className="geo-mouth-container">
            <svg width="40" height="20" viewBox="0 0 40 20" className="bauhaus-mouth">
              <path
                d="M 2 2 Q 20 25 38 2"
                fill="none"
                stroke="#1D1D1D"
                strokeWidth="4"
                strokeLinecap="square"
                className={`stroke-path ${isAwake ? 'smile' : 'frown'}`}
              />
            </svg>
          </div>
        </div>

        {/* Structural Volume Bar - Acts as a footer block */}
        <div className="structure-bar">
          {/* Value Label */}
          <div className="bar-label">STORAGE</div>

          {/* Geometric Bar */}
          <div className="bar-fill-container">
            <div className="bar-fill" style={{ width: `${fillPercentage}%` }}></div>
          </div>

          {/* Numeric Typography */}
          <div className="bar-value">{Math.floor(fillPercentage)}%</div>
        </div>

      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 20px 0;
        }

        /* --- Bauhaus Poster Frame --- */
        .bauhaus-poster {
          position: relative;
          width: 220px;
          height: 280px; /* Tall poster format */
          background: #F4F1EA; /* Cream Canvas */
          border: 4px solid #1D1D1D; /* Heavy Ink Border */
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: transform 0.4s ease;
          box-shadow: 12px 12px 0px rgba(0,0,0,0.15); /* Hard graphic shadow */
        }

        .bauhaus-poster.state-dormant {
            filter: grayscale(100%);
            transform: scale(0.98);
        }

        /* --- Grid Lines (Structural) --- */
        .grid-line {
            position: absolute;
            background: #1D1D1D;
            opacity: 0.1;
            z-index: 0;
            pointer-events: none;
        }
        .v-left { top:0; bottom:0; left: 25%; width: 1px; }
        .v-right { top:0; bottom:0; right: 25%; width: 1px; }
        .h-top { left:0; right:0; top: 70%; height: 1px; }

        /* --- Typography --- */
        .typo-status {
            position: absolute;
            top: 40px;
            right: -30px;
            transform: rotate(90deg);
            transform-origin: center;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; /* True Swiss */
            font-weight: 900;
            font-size: 10px;
            letter-spacing: 2px;
            color: #1D1D1D;
            border-bottom: 3px solid #2A9D8F; /* Teal underline */
            padding-bottom: 4px;
        }
        
        .state-dormant .typo-status {
            border-bottom-color: #E63946; /* Red for offline */
            color: #888;
        }

        /* --- Geometric Face --- */
        .geo-face {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 2;
            transform: translateY(-10px);
        }

        /* Eyes */
        .geo-eye {
            position: absolute;
            width: 40px; height: 40px;
            border: 4px solid #1D1D1D;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #F4F1EA;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            z-index: 2;
        }
        .geo-eye.left { left: 45px; top: 60px; }
        .geo-eye.right { right: 45px; top: 60px; }

        /* Pupil Shapes */
        .pupil-shape {
            width: 16px; height: 16px;
            background: #2A9D8F; /* Teal */
            border-radius: 50%; /* Circle */
            transition: all 0.4s ease;
        }

        /* Dormant State: Eyes become Lines */
        .state-dormant .geo-eye {
            height: 4px; 
            border-radius: 0;
            border: none; 
            background: #1D1D1D;
            transform: rotate(-15deg);
        }
        .state-dormant .geo-eye.right { transform: rotate(15deg); }
        .state-dormant .pupil-shape { opacity: 0; }

        /* Nose - Pure Triangle */
        .geo-nose {
            position: absolute;
            top: 110px;
            width: 0; 
            height: 0; 
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-bottom: 14px solid #F4A261; /* Amber */
            z-index: 1;
        }

        /* Mouth Container */
        .geo-mouth-container {
            position: absolute;
            top: 140px;
        }
        
        .bauhaus-mouth { overflow: visible; }
        .stroke-path {
            transition: d 0.5s ease, stroke 0.5s ease;
        }
        /* Smile */
        .state-active .stroke-path { 
            d: path("M 2 2 Q 20 25 38 2"); 
            stroke: #1D1D1D;
        }
        /* Frown (Inverted) */
        .state-dormant .stroke-path {
            d: path("M 2 15 Q 20 0 38 15"); 
            stroke: #E63946;
        }

        /* --- Structure Bar (Footer) --- */
        .structure-bar {
            height: 60px;
            background: #1D1D1D;
            display: flex;
            align-items: center;
            padding: 0 16px;
            gap: 16px;
            color: #F4F1EA;
            border-top: 4px solid #1D1D1D;
        }

        .bar-label {
            font-family: var(--font-mono);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 1px;
            writing-mode: vertical-rl;
            transform: rotate(180deg);
            opacity: 0.7;
        }

        .bar-fill-container {
            flex: 1;
            height: 24px;
            background: #333;
            position: relative;
            border: 0px;
        }

        .bar-fill {
            height: 100%;
            background: #F4A261; /* Amber */
            transition: width 0.5s ease;
        }
        /* Hatch Pattern on Fill */
        .bar-fill::after {
            content: ''; position: absolute; top:0; bottom:0; left:0; right:0;
            background-image: repeating-linear-gradient(
                90deg, 
                transparent, 
                transparent 4px, 
                rgba(0,0,0,0.2) 4px, 
                rgba(0,0,0,0.2) 6px
            );
        }

        .bar-value {
            font-family: 'Helvetica Neue', sans-serif;
            font-size: 18px;
            font-weight: 900;
            width: 40px;
            text-align: right;
        }

      `}</style>
    </div>
  );
};
