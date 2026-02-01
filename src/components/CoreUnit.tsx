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
      {/* Bauhaus Body - Geometric & Sharp */}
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

          {/* Nose (Geometric Square) */}
          <div className="nose"></div>

          {/* Mouth */}
          <div className="mouth-container">
            <svg width="36" height="18" viewBox="0 0 36 18" className={`mouth-svg ${isAwake ? 'happy' : 'sad'}`}>
              <path d="M 6 6 Q 18 18 30 6" fill="none" stroke="#2D2D2D" strokeWidth="4" strokeLinecap="round" className="smile-path" />
              <path d="M 6 12 Q 18 2 30 12" fill="none" stroke="#2D2D2D" strokeWidth="4" strokeLinecap="round" className="frown-path" />
            </svg>
          </div>
        </div>

        {/* Status Badge (Sharp Tag) */}
        <div className={`status-badge ${isAwake ? 'online' : 'offline'}`}>
          <div className="status-square"></div>
          <span>{isAwake ? "ONLINE" : "OFFLINE"}</span>
        </div>
      </div>

      {/* Extraction Volume (Sharp Bar) */}
      <div className="volume-bar-container">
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

        /* Bauhaus Main Chassis - The "Cube" */
        .core-chassis {
          position: relative;
          width: 180px;
          height: 180px;
          background: #E8E5D5; /* Warm Beige */
          border: 3px solid #1D1D1D;
          border-radius: 0px; /* SHARP corners */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          /* Hard, sharp shadow */
          box-shadow: 8px 8px 0px rgba(0,0,0,0.15);
          transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          animation: float 8s ease-in-out infinite;
        }

        .core-chassis.dormant {
          background: #C4BDB0;
          transform: translateY(4px);
          box-shadow: 4px 4px 0px rgba(0,0,0,0.15);
          animation: none;
        }

        .face-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          transform: translateY(-8px);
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

        /* Geometric Eyes - Circles are a primary shape */
        .eye {
          width: 36px;
          height: 36px;
          background: #1D1D1D;
          border-radius: 50%; /* Circles allowed */
          position: relative;
          overflow: hidden;
        }

        .eyelid {
          position: absolute;
          top: 0; left: 0; right: 0; height: 0%;
          background: #E8E5D5; /* Matches chassis */
          z-index: 10;
          transition: height 0.3s ease;
          border-bottom: 2px solid #1D1D1D;
        }
        .core-chassis.dormant .eyelid { background: #C4BDB0; }

        .eyelid.closed { height: 70%; }

        .glint {
          position: absolute;
          top: 8px; right: 8px;
          width: 8px; height: 8px;
          background: #FFF;
          border-radius: 50%;
        }

        .pupil { width: 100%; height: 100%; }

        /* Eyebrows - Sharp Rectangles */
        .eyebrows-layer {
          position: absolute;
          top: -24px;
          width: 140px;
          display: flex;
          justify-content: space-between;
          padding: 0 8px;
        }

        .eyebrow {
          width: 24px;
          height: 6px;
          background: #1D1D1D;
          border-radius: 0px; /* Sharp */
          transition: transform 0.4s ease;
        }

        .eyebrow.left.happy { transform: translateY(5px) rotate(-5deg); }
        .eyebrow.right.happy { transform: translateY(5px) rotate(5deg); }
        .eyebrow.left.sad { transform: translateY(12px) rotate(10deg); }
        .eyebrow.right.sad { transform: translateY(12px) rotate(-10deg); }

        /* Cheeks - Circles or Squares? Let's use Circles for warmth within geometry */
        .cheek {
          position: absolute;
          top: 28px;
          width: 14px;
          height: 14px;
          background: #E07A5F; /* Muted Terra Cotta */
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.5s;
        }
        .cheek.left { left: -20px; }
        .cheek.right { right: -20px; }
        .cheek.active { opacity: 0.8; }

        .nose {
          width: 4px; height: 6px;
          background: #1D1D1D;
          border-radius: 0px; /* Sharp */
          margin-bottom: 8px;
          opacity: 0.3;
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

        /* Sharp Badge */
        .status-badge {
          position: absolute;
          bottom: -16px;
          background: #1D1D1D;
          padding: 4px 12px;
          border-radius: 0px; /* Sharp */
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          color: #FFF;
          letter-spacing: 1px;
        }

        .status-square { width: 6px; height: 6px; background: #666; border-radius: 0px; }
        .status-badge.online .status-square { background: #81B29A; } /* Muted Green */
        .status-badge.offline .status-square { background: #E07A5F; } /* Muted Red */

        /* Volume Bar - Sharp */
        .volume-bar-container {
          width: 100%;
          padding: 0 4px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .volume-label {
          font-size: 10px;
          font-weight: 700;
          color: #888;
          width: 45px;
          font-family: var(--font-mono);
        }

        .volume-track {
          flex: 1;
          height: 14px;
          background: #FFF;
          border: 2px solid #1D1D1D;
          border-radius: 0px; /* Sharp */
          position: relative;
        }

        .volume-fill {
          height: 100%;
          background: #1D1D1D;
          border-radius: 0px; /* Sharp */
          transition: width 0.5s ease;
        }

        .volume-value {
          font-size: 11px;
          font-weight: 800;
          color: #1D1D1D;
          width: 30px;
          text-align: right;
          font-family: var(--font-mono);
        }

        @keyframes float {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
};
