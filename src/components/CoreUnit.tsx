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
      {/* Mochi Body - Flat 2D Illustration */}
      <div className={`core-chassis ${isAwake ? "active" : "dormant"}`}>

        {/* Face Container */}
        <div className="face-container">
          {/* Eyebrows Layer */}
          <div className="eyebrows-layer">
            <div className={`eyebrow left ${!isAwake ? 'sad' : 'happy'}`}></div>
            <div className={`eyebrow right ${!isAwake ? 'sad' : 'happy'}`}></div>
          </div>

          {/* Eyes & Cheeks Row */}
          <div className="eyes-row">
            <div className={`cheek left ${isAwake ? 'active' : ''}`}></div>

            <div className="eye left">
              <div className={`eyelid ${!isAwake ? 'closed' : ''}`}></div>
              <div className="pupil">
                <div className="glint"></div>
              </div>
            </div>

            <div className="eye right">
              <div className={`eyelid ${!isAwake ? 'closed' : ''}`}></div>
              <div className="pupil">
                <div className="glint"></div>
              </div>
            </div>

            <div className={`cheek right ${isAwake ? 'active' : ''}`}></div>
          </div>

          {/* Nose (Soft Cute Dot) */}
          <div className="nose"></div>

          {/* Mouth */}
          <div className="mouth-container">
            <svg width="36" height="18" viewBox="0 0 36 18" className={`mouth-svg ${isAwake ? 'happy' : 'sad'}`}>
              <path d="M 6 6 Q 18 18 30 6" fill="none" stroke="#333" strokeWidth="4" strokeLinecap="round" className="smile-path" />
              <path d="M 6 12 Q 18 2 30 12" fill="none" stroke="#333" strokeWidth="4" strokeLinecap="round" className="frown-path" />
            </svg>
          </div>
        </div>

        {/* Status Badge (Floating Pill) */}
        <div className={`status-badge ${isAwake ? 'online' : 'offline'}`}>
          <div className="status-dot"></div>
          <span>{isAwake ? "ONLINE" : "OFFLINE"}</span>
        </div>
      </div>

      {/* Extraction Volume (Soft Pill) */}
      <div className="volume-pill-container">
        <div className="volume-label">STORAGE</div>
        <div className="volume-track">
          <div
            className="volume-fill"
            style={{ width: `${fillPercentage}%` }}
          ></div>
        </div>
        <div className="volume-value">{Math.floor(fillPercentage)}%</div>
      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          max-width: 260px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
          align-items: center;
        }

        /* The Mochi Body */
        .core-chassis {
          position: relative;
          width: 180px;
          height: 180px;
          background: #FAF9F6; /* Soft Off-White */
          border-radius: 60px; /* Super soft squircle */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          /* Soft Flat Shade - No black borders */
          box-shadow: 
            0 20px 40px -10px rgba(0,0,0,0.1), /* Soft drop shadow */
            0 0 0 8px rgba(255,255,255,0.5); /* Outer glow ring */
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: float 6s ease-in-out infinite;
        }

        .core-chassis.dormant {
          background: #EEECF1; /* Greyish lavender when offline */
          transform: scale(0.95);
          box-shadow: 0 10px 20px -5px rgba(0,0,0,0.1);
          animation: none;
        }

        .face-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          transform: translateY(-5px);
        }

        .eyes-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 32px;
          margin-bottom: 12px;
          position: relative;
          width: 100%;
        }

        /* Flat Illustration Eyes */
        .eye {
          width: 32px;
          height: 32px;
          background: #333; /* Soft Black */
          border-radius: 50%;
          position: relative;
          overflow: hidden;
        }

        .eyelid {
          position: absolute;
          top: 0; left: 0; right: 0; height: 0%;
          background: #FAF9F6; /* Matches body to hide eye */
          z-index: 10;
          transition: height 0.3s ease;
        }
        .core-chassis.dormant .eyelid { background: #EEECF1; } /* Match dormant body */

        .eyelid.closed { height: 75%; } /* Sleepy look */

        .glint {
          position: absolute;
          top: 6px; right: 8px;
          width: 8px; height: 8px;
          background: #FFF;
          border-radius: 50%;
        }

        .pupil {
            width: 100%; height: 100%;
        }

        /* Eyebrows - Floating strokes */
        .eyebrows-layer {
          position: absolute;
          top: -20px;
          width: 140px;
          display: flex;
          justify-content: space-between;
          padding: 0 10px;
        }

        .eyebrow {
          width: 20px;
          height: 4px;
          background: #333;
          border-radius: 10px;
          transition: transform 0.4s ease;
        }

        .eyebrow.left.happy { transform: translateY(5px) rotate(-8deg); }
        .eyebrow.right.happy { transform: translateY(5px) rotate(8deg); }
        .eyebrow.left.sad { transform: translateY(12px) rotate(15deg); }
        .eyebrow.right.sad { transform: translateY(12px) rotate(-15deg); }

        /* Cheeks */
        .cheek {
          position: absolute;
          top: 25px;
          width: 16px; 
          height: 10px;
          background: #FFAB91; /* Warm Salmon */
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.5s;
        }
        .cheek.left { left: -24px; }
        .cheek.right { right: -24px; }
        .cheek.active { opacity: 0.8; }

        .nose {
          width: 6px; height: 4px;
          background: #D7CCC8;
          border-radius: 4px;
          margin-bottom: 6px;
        }

        /* Mouth */
        .mouth-container {
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .mouth-svg { overflow: visible; }
        .smile-path, .frown-path { transition: opacity 0.4s ease; opacity: 0; }
        .mouth-svg.happy .smile-path { opacity: 1; }
        .mouth-svg.sad .frown-path { opacity: 1; }

        /* Floating Badge */
        .status-badge {
          position: absolute;
          bottom: -18px;
          background: #FFF;
          padding: 6px 16px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 800;
          color: #888;
        }
        
        .status-dot { width: 8px; height: 8px; border-radius: 50%; background: #ccc; }
        .status-badge.online .status-dot { background: #4CAF50; box-shadow: 0 0 8px #4CAF50; }
        .status-badge.offline .status-dot { background: #E57373; }
        .status-badge.online { color: #2E7D32; }

        /* Volume Pill */
        .volume-pill-container {
          width: 100%;
          padding: 0 10px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .volume-label {
          font-size: 10px;
          font-weight: 700;
          color: #AAA;
          width: 45px;
        }

        .volume-track {
          flex: 1;
          height: 12px;
          background: #F0F0F0;
          border-radius: 6px;
          overflow: hidden;
        }

        .volume-fill {
          height: 100%;
          background: #FF7043; /* Soft Orange/Coral */
          border-radius: 6px;
          transition: width 0.5s ease;
        }

        .volume-value {
          font-size: 11px;
          font-weight: 800;
          color: #555;
          width: 30px;
          text-align: right;
        }

        @keyframes float {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};
