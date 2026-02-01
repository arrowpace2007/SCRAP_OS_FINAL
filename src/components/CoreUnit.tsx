"use client";

import { FC } from "react";

interface CoreUnitProps {
  isAwake: boolean;
  batteryPercent: number;
}

export const CoreUnit: FC<CoreUnitProps> = ({ isAwake, batteryPercent }) => {
  // Clamp percentage
  const fill = Math.min(100, Math.max(0, batteryPercent));

  return (
    <div className="core-unit-container">

      {/* 1. Status Text - Isolated Top */}
      <div className={`status-label ${isAwake ? 'active' : 'offline'}`}>
        {isAwake ? "SYSTEM_ACTIVE" : "SYSTEM_OFFLINE"}
      </div>

      {/* 2. The Face - "Less Uniform" & Organic/Geometric Hybrid */}
      <div className={`core-face-shape ${isAwake ? "awake" : "sleep"}`}>

        <div className="face-inner">
          {/* Left Eye: Vertical Black Oval */}
          <div className="vertical-eye left">
            {isAwake && <div className="pupil-dot"></div>}
          </div>

          {/* Right Eye: Vertical Black Oval */}
          <div className="vertical-eye right">
            {isAwake && <div className="pupil-dot"></div>}
          </div>

          {/* Nose - Subtle */}
          <div className="tiny-nose"></div>

          {/* Mouth - Simple Geometric Stroke */}
          <div className="mouth-area">
            <svg width="30" height="12" viewBox="0 0 30 12" className="mouth-svg">
              <path
                d="M 2 2 Q 15 12 28 2"
                fill="none"
                stroke="#1D1D1D"
                strokeWidth="3"
                strokeLinecap="round"
                className={`mouth-stroke ${isAwake ? 'smile' : 'frown'}`}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 3. Battery Stats - Isolated Bottom */}
      <div className="stats-container">
        <div className="battery-label">BATTERY_LEVEL</div>
        <div className="battery-bar-track">
          <div
            className="battery-bar-fill"
            style={{ width: `${fill}%` }}
          ></div>
        </div>
        <div className="battery-value">{Math.floor(fill)}%</div>
      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 10px 0;
        }

        /* --- 1. Status Label --- */
        .status-label {
            font-family: 'Helvetica Neue', sans-serif;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 2px;
            color: #1D1D1D;
            text-transform: uppercase;
            border-bottom: 2px solid transparent;
            padding-bottom: 2px;
        }
        .status-label.active { border-bottom-color: #2A9D8F; } /* Teal */
        .status-label.offline { border-bottom-color: #E63946; color: #888; }

        /* --- 2. Face Shape --- */
        .core-face-shape {
            position: relative;
            width: 140px;
            height: 130px;
            background: #F4F1EA; /* Cream/Off-White */
            /* "Less Uniform": Asymmetrical Squircle */
            border-radius: 45% 55% 40% 60% / 50% 45% 55% 50%;
            border: 3px solid #1D1D1D;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 8px 8px 0px rgba(0,0,0,0.1);
            transition: all 0.5s ease;
            animation: breathe 6s ease-in-out infinite;
        }

        .core-face-shape.sleep {
            background: #E0E0E0;
            transform: scale(0.95) rotate(-2deg);
            filter: grayscale(100%);
            animation: none;
        }

        .face-inner {
            position: relative;
            width: 100%; height: 100%;
        }

        /* Vertical Oval Eyes */
        .vertical-eye {
            position: absolute;
            top: 40px;
            width: 24px;   /* Narrow */
            height: 42px;  /* Tall */
            background: #1D1D1D; /* Black */
            border-radius: 12px; /* Pill/Oval shape */
            display: flex;
            justify-content: center;
            align-items: center; /* Center pupils */
            transition: height 0.3s ease;
        }
        .vertical-eye.left { left: 35px; }
        .vertical-eye.right { right: 35px; }

        .core-face-shape.sleep .vertical-eye {
            height: 6px; /* Squint/Closed */
            top: 55px;
        }

        /* Small White Dot Pupils */
        .pupil-dot {
            width: 6px; 
            height: 6px; 
            background: #FFF; 
            border-radius: 50%;
            position: absolute;
            top: 8px; /* High gaze usually looks cuter */
            right: 6px;
        }

        /* Nose */
        .tiny-nose {
            position: absolute;
            top: 85px; left: 50%; transform: translateX(-50%);
            width: 6px; height: 6px;
            background: #F4A261; /* Amber dot */
            border-radius: 50%;
        }

        /* Mouth */
        .mouth-area {
            position: absolute;
            bottom: 20px;
            width: 100%;
            display: flex;
            justify-content: center;
        }
        .mouth-stroke { transition: d 0.4s ease; }
        .core-face-shape.sleep .mouth-stroke { d: path("M 2 8 Q 15 2 28 8"); stroke: #555; }

        /* --- 3. Battery Stats (Outside Face) --- */
        .stats-container {
            width: 160px;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .battery-label {
            font-family: var(--font-mono);
            font-size: 9px;
            font-weight: 700;
            color: #888;
            letter-spacing: 0.5px;
        }

        .battery-bar-track {
            width: 100%;
            height: 12px;
            background: #FFF;
            border: 2px solid #1D1D1D;
            border-radius: 6px; /* Slight roundness for standalone UI */
        }

        .battery-bar-fill {
            height: 100%;
            background: #F4A261; /* Amber for Battery now as per prev instruction, or Teal? Previous code used Teal. I'll use Amber to match "Energy" traditionally */
            background: #2A9D8F; /* Wait, in step 1091 I wrote teal for battery. Let's stick to Teal for 'System Active' and Battery, or Amber. User said 'match current colors'. Teal is System. Amber is Storage. Battery is usually Energy/Amber or Green/Teal. Let's use Teal to match the 'System Active' theme. */
            border-radius: 4px;
            transition: width 0.5s ease;
        }

        .battery-value {
            font-family: var(--font-mono);
            font-size: 10px;
            font-weight: 800;
            color: #1D1D1D;
            text-align: right;
        }

        @keyframes breathe {
            0%, 100% { border-radius: 45% 55% 40% 60% / 50% 45% 55% 50%; transform: translateY(0); }
            50% { border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%; transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
};
