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
                        <div className="lens-shutter"></div>
                        <div className="lens-core"></div>
                    </div>

                    {/* Bridge */}
                    <div className="bridge-connector"></div>

                    {/* Right Eye - Data Sensor */}
                    <div className="optic-unit right">
                        <div className="d-pad-eye">
                            <div className="d-dot"></div>
                            <div className="d-dot"></div>
                            <div className="d-dot"></div>
                            <div className="d-dot active"></div>
                        </div>
                    </div>
                </div>

                {/* Input/Mouth Slot */}
                <div className="input-slot">
                    <div className="slot-line"></div>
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
          box-shadow: 6px 6px 0px #1D1D1D;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .core-chassis.dormant {
          background: #D3CDC0;
          opacity: 0.9;
          filter: grayscale(100%);
        }

        .sensor-array {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .optic-unit {
          width: 60px;
          height: 60px;
          background: #1D1D1D;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        
        .optic-unit.left {
           border-radius: 50%;
           border: 3px solid #1D1D1D;
           background: #F5F0E6; /* Cutout style */
           overflow: hidden;
        }
        
        .lens-core {
           width: 24px;
           height: 24px;
           background: #1D1D1D;
           border-radius: 50%;
           animation: scan 4s infinite ease-in-out;
        }
        
        .lens-shutter {
           position: absolute;
           top: 0; left: 0; right: 0; height: 0%;
           background: #1D1D1D;
           animation: blink 5s infinite;
        }

        .optic-unit.right {
           border-radius: 8px;
           background: #1D1D1D;
        }

        .d-pad-eye {
           display: grid;
           grid-template-columns: 1fr 1fr;
           gap: 4px;
        }

        .d-dot {
           width: 8px;
           height: 8px;
           background: #555;
           border-radius: 50%;
        }

        .d-dot.active {
           background: #E63946;
           box-shadow: 0 0 8px #E63946;
           animation: pulse-fast 1s infinite;
        }

        .bridge-connector {
           width: 30px;
           height: 8px;
           background: #1D1D1D;
           border-radius: 4px;
        }

        .input-slot {
           width: 60px;
           height: 12px;
           background: #2D2D2D;
           border-radius: 6px;
           display: flex;
           align-items: center;
           justify-content: center;
        }

        .slot-line {
           width: 50px;
           height: 2px;
           background: #000;
        }

        .status-indicator {
           position: absolute;
           top: 12px;
           left: 12px;
           display: flex;
           align-items: center;
           gap: 6px;
           background: #1D1D1D;
           padding: 4px 8px;
           border: 1px solid #1D1D1D;
        }

        .status-text {
           font-family: var(--font-mono);
           font-size: 10px;
           color: #fff;
           letter-spacing: 1px;
        }

        .status-led {
           width: 6px;
           height: 6px;
           border-radius: 50%;
        }

        .led-green { background: #00FF00; box-shadow: 0 0 5px #00FF00; }
        .led-red { background: #FF0000; }

        .corner {
           position: absolute;
           width: 12px;
           height: 12px;
           border: 2px solid #E63946;
        }
        
        .c-tl { top: 4px; left: 4px; border-right: none; border-bottom: none; }
        .c-tr { top: 4px; right: 4px; border-left: none; border-bottom: none; }
        .c-bl { bottom: 4px; left: 4px; border-right: none; border-top: none; }
        .c-br { bottom: 4px; right: 4px; border-left: none; border-top: none; }

        .volume-indicator {
           border: 2px solid #1D1D1D;
           padding: 4px;
           background: #fff;
        }

        .volume-header {
           display: flex;
           justify-content: space-between;
           margin-bottom: 4px;
           font-family: var(--font-tech);
           font-size: 10px;
           color: #666;
           letter-spacing: 1px;
        }

        .v-val { font-weight: 700; color: #1D1D1D; }

        .volume-track {
           height: 14px;
           background: #ddd;
           border: 1px solid #1D1D1D;
           position: relative;
        }

        .volume-fill {
           height: 100%;
           background: #E63946;
           transition: width 0.3s ease;
           /* Striped pattern */
           background-image: linear-gradient(
             45deg,
             rgba(255, 255, 255, 0.15) 25%,
             transparent 25%,
             transparent 50%,
             rgba(255, 255, 255, 0.15) 50%,
             rgba(255, 255, 255, 0.15) 75%,
             transparent 75%,
             transparent
           );
           background-size: 10px 10px;
        }

        .track-marker {
           position: absolute;
           top: 0; bottom: 0; width: 1px;
           background: rgba(29, 29, 29, 0.3);
           z-index: 2;
        }

        @keyframes blink {
           0%, 45%, 55%, 100% { height: 0%; }
           50% { height: 100%; }
        }

        @keyframes scan {
           0%, 100% { transform: scale(1); }
           50% { transform: scale(0.8); }
        }

        @keyframes pulse-fast {
           0%, 100% { opacity: 1; }
           50% { opacity: 0.5; }
        }
      `}</style>
        </div>
    );
};
