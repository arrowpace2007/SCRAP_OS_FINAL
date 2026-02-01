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
      {/* Bauhaus Body - Refined & Animated */}
      <div className={`core-chassis ${isAwake ? "active" : "dormant"}`}>

        {/* Face Container */}
        <div className="face-container">
          {/* Eyebrows Layer */}
          <div className="eyebrows-layer">
            <div className={`eyebrow left ${!isAwake ? 'sad' : 'happy'}`}></div>
            <div className={`eyebrow right ${!isAwake ? 'sad' : 'happy'}`}></div>
          </div>

          {/* Eyes Row */}
          <div className="eyes-row">
            {/* Left Eye */}
            <div className="eye left">
              <div className={`eyelid ${!isAwake ? 'closed' : ''}`}></div>
              <div className="pupil">
                <div className="glint"></div>
              </div>
            </div>

            {/* Nose (Tiny Square) */}
            <div className="nose"></div>

            {/* Right Eye */}
            <div className="eye right">
              <div className={`eyelid ${!isAwake ? 'closed' : ''}`}></div>
              <div className="pupil">
                <div className="glint"></div>
              </div>
            </div>
          </div>

          {/* Mouth */}
          <div className="mouth-container">
            <svg width="32" height="16" viewBox="0 0 32 16" className={`mouth-svg ${isAwake ? 'happy' : 'sad'}`}>
              <path d="M 4 4 Q 16 16 28 4" fill="none" stroke="#1D1D1D" strokeWidth="3" strokeLinecap="square" className="smile-path" />
              <path d="M 4 12 Q 16 2 28 12" fill="none" stroke="#1D1D1D" strokeWidth="3" strokeLinecap="square" className="frown-path" />
            </svg>
          </div>
        </div>

        {/* Status Badge (Sharp Tag) */}
        <div className={`status-badge ${isAwake ? 'online' : 'offline'}`}>
          <div className="status-square"></div>
          <span>{isAwake ? "SYSTEM OK" : "OFFLINE"}</span>
        </div>
      </div>

      {/* Extraction Volume (Sharp Bar) */}
      <div className="volume-bar-container">
        <div className="volume-header">
          <span className="volume-label">BUFFER</span>
          <span className="volume-value">{Math.floor(fillPercentage)}%</span>
        </div>
        <div className="volume-track">
          <div
            className="volume-fill"
            style={{ width: `${fillPercentage}%` }}
          ></div>
        </div>
      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          max-width: 240px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 32px; /* Breathing room */
          align-items: center;
        }

        /* Bauhaus Main Chassis - The "Cube" */
        .core-chassis {
          position: relative;
          width: 160px;
          height: 160px;
          background: #E8E6E1; /* Swiss Paper */
          border: 3px solid #1D1D1D;
          border-radius: 0px; /* SHARP */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          /* Sharp hard shadow */
          box-shadow: 8px 8px 0px #1D1D1D;
          transition: transform 0.5s ease, box-shadow 0.5s ease;
          animation: float 6s ease-in-out infinite; 
          z-index: 5;
        }

        .core-chassis.dormant {
          background: #D0CDC5; 
          box-shadow: 4px 4px 0px #555;
          animation: none;
          transform: translateY(4px);
        }

        .face-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          width: 100%;
          gap: 12px;
        }

        .eyes-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px; 
          width: 100%;
        }

        /* Geometric Eyes */
        .eye {
          width: 24px;
          height: 24px;
          background: #1D1D1D; 
          border-radius: 50%;
          position: relative;
          overflow: hidden;
        }

        .eyelid {
          position: absolute;
          top: 0; left: 0; right: 0; height: 0%;
          background: #E8E6E1;
          z-index: 10;
          transition: height 0.2s cubic-bezier(0.8, 0, 0.2, 1);
          border-bottom: 2px solid #1D1D1D;
        }
        .core-chassis.dormant .eyelid { background: #D0CDC5; } 

        .eyelid.closed { height: 75%; }

        /* Nose - Tiny Center Square anchor */
        .nose {
            width: 4px; height: 4px;
            background: #1D1D1D;
            opacity: 0.2;
            margin-top: 8px; /* Offset down */
        }

        .glint {
          position: absolute;
          top: 4px; right: 4px;
          width: 6px; height: 6px;
          background: #FFF;
          border-radius: 50%;
        }

        /* Eyebrows */
        .eyebrows-layer {
          position: absolute;
          top: -18px;
          width: 100px;
          display: flex;
          justify-content: space-between;
        }

        .eyebrow {
          width: 20px;
          height: 4px;
          background: #1D1D1D;
          border-radius: 0px;
          transition: transform 0.4s ease;
        }

        .eyebrow.left.happy { transform: translateY(0) rotate(-5deg); }
        .eyebrow.right.happy { transform: translateY(0) rotate(5deg); }
        .eyebrow.left.sad { transform: translateY(6px) rotate(10deg); }
        .eyebrow.right.sad { transform: translateY(6px) rotate(-10deg); }

        /* Mouth */
        .mouth-container {
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateY(-2px);
        }
        
        .mouth-svg { overflow: visible; }
        .smile-path, .frown-path { transition: opacity 0.4s ease; opacity: 0; }
        .mouth-svg.happy .smile-path { opacity: 1; }
        .mouth-svg.sad .frown-path { opacity: 1; }

        /* Sharp Badge */
        .status-badge {
          position: absolute;
          bottom: -14px;
          left: -3px; /* Align with border */
          background: #1D1D1D;
          padding: 4px 8px;
          border-radius: 0px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 700;
          color: #E8E6E1;
          letter-spacing: 0.5px;
        }
        
        .status-square { width: 6px; height: 6px; background: #555; }
        .status-badge.online .status-square { background: #FF4D00; } /* International Orange */
        .status-badge.offline .status-square { background: #555; }

        /* Volume Bar - Clean Industrial */
        .volume-bar-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .volume-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: var(--font-mono);
            font-size: 10px;
            font-weight: 700;
            color: #1D1D1D;
            letter-spacing: 1px;
        }

        .volume-track {
          width: 100%;
          height: 16px;
          background: #FFF;
          border: 2px solid #1D1D1D;
          border-radius: 0px;
          position: relative;
          /* Hatch pattern background */
          background-image: repeating-linear-gradient(
            45deg,
            #FFF,
            #FFF 4px,
            #F0F0F0 4px,
            #F0F0F0 8px
          );
        }

        .volume-fill {
          height: 100%;
          background: #FF4D00; /* International Orange */
          border-radius: 0px;
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          border-right: 2px solid #1D1D1D; /* Sharp cut */
        }

        @keyframes float {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};
