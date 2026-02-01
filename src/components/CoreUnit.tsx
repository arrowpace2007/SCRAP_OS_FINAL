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
      {/* Bauhaus Body - Refined      {/* Industrial Module Body */}
      <div className={`core-module ${isAwake ? "active" : "dormant"}`}>

        {/* Mechanical Housing Details */}
        <div className="screw c-tl"></div>
        <div className="screw c-tr"></div>
        <div className="screw c-bl"></div>
        <div className="screw c-br"></div>

        <div className="vent-slots left">
          <span></span><span></span><span></span>
        </div>
        <div className="vent-slots right">
          <span></span><span></span><span></span>
        </div>

        {/* Inset Monitor Screen */}
        <div className="monitor-screen">
          <div className="screen-glare"></div>
          <div className="scanline"></div>

          {/* Face Elements (Digital Style) */}
          <div className="face-grid">

            {/* Eyebrows */}
            <div className="eyebrow-row">
              <div className={`digi-brow left ${!isAwake ? 'sad' : 'happy'}`}>
                <div className="pixel p1"></div><div className="pixel p2"></div><div className="pixel p3"></div>
              </div>
              <div className={`digi-brow right ${!isAwake ? 'sad' : 'happy'}`}>
                <div className="pixel p1"></div><div className="pixel p2"></div><div className="pixel p3"></div>
              </div>
            </div>

            {/* Eyes (LCD Rectangles) */}
            <div className="eyes-row">
              <div className="digi-eye left">
                <div className={`shutter ${!isAwake ? 'closed' : ''}`}></div>
                <div className="pupil-rect"></div>
              </div>
              <div className="digi-eye right">
                <div className={`shutter ${!isAwake ? 'closed' : ''}`}></div>
                <div className="pupil-rect"></div>
              </div>
            </div>

            {/* Mouth (LED Array) */}
            <div className={`digi-mouth ${isAwake ? 'happy' : 'sad'}`}>
              <div className="led l1"></div>
              <div className="led l2"></div>
              <div className="led l3"></div>
              <div className="led l4"></div>
              <div className="led l5"></div>
            </div>

          </div>
        </div>

        {/* Integrated status chin */}
        <div className="module-chin">
          <div className={`status-chip ${isAwake ? 'online' : 'offline'}`}>
            <div className="chip-led"></div>
            <span className="chip-text">{isAwake ? "SYS.ONLINE" : "SYS.OFFLINE"}</span>
          </div>
          <div className="model-number">MK-IV</div>
        </div>
      </div>

      {/* Industrial Fuel Gauge */}
      <div className="gauge-container">
        <div className="gauge-labels">
          <span>BUFFER_CAPACITY</span>
          <span>{Math.floor(fillPercentage)}%</span>
        </div>
        <div className="gauge-track">
          {/* Tick Marks */}
          <div className="ticks">
            {[...Array(10)].map((_, i) => <div key={i} className="tick"></div>)}
          </div>
          <div className="gauge-fill" style={{ width: `${fillPercentage}%` }}></div>
        </div>
      </div>

      <style jsx>{`
        .core-unit-container {
          width: 100%;
          max-width: 240px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 10px 0;
        }

        /* --- Main Module Chassis --- */
        .core-module {
          position: relative;
          width: 200px;
          height: 170px;
          background: #E0E0E0; /* Industrial Grey */
          clip-path: polygon(
             15px 0, 100% 0, 
             100% 100%, 85% 100%, 
             85% 95%, 15% 95%, 
             15% 100%, 0 100%, 
             0 15px
          ); /* Chamfered corners + chin cutout */
          border: 0px solid #none; /* Clip path replaces border */
          /* Simulated 3D bezel via inset shadow on container or pseudo */
          filter: drop-shadow(4px 4px 0px #1D1D1D);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 12px;
          transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .core-module::before {
            /* Bezel highlight */
            content: ''; position: absolute; top:0; left:0; right:0; bottom:0;
            background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(0,0,0,0.1) 100%);
            z-index: 1; pointer-events: none; mix-blend-mode: overlay;
        }

        .core-module.active { animation: hover 4s ease-in-out infinite; }
        .core-module.dormant { filter: grayscale(100%) brightness(0.8) drop-shadow(2px 2px 0px #000); transform: translateY(5px); }

        /* Hardware Details */
        .screw {
            position: absolute; width: 6px; height: 6px;
            background: #A0A0A0;
            border-radius: 50%;
            border: 1px solid #555;
            z-index: 5;
            box-shadow: inset 1px 1px 0 rgba(255,255,255,0.5);
        }
        .screw::after { content: ''; position: absolute; top: 2px; left:0; right:0; height:1px; background: #555; transform: rotate(45deg); }
        .c-tl { top: 6px; left: 6px; }
        .c-tr { top: 6px; right: 6px; }
        .c-bl { bottom: 20px; left: 6px; } /* Above chin */
        .c-br { bottom: 20px; right: 6px; }

        .vent-slots {
            position: absolute; top: 50%; transform: translateY(-50%);
            display: flex; flex-direction: column; gap: 3px;
        }
        .vent-slots.left { left: 6px; }
        .vent-slots.right { right: 6px; }
        .vent-slots span { width: 4px; height: 12px; background: #999; border-radius: 2px; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.3); }

        /* --- Monitor Screen --- */
        .monitor-screen {
            width: 140px;
            height: 100px;
            background: #151515;
            border: 2px solid #555;
            margin-top: 4px;
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: inset 0 0 10px rgba(0,0,0,0.8);
            z-index: 2;
        }

        /* Screen Effects */
        .screen-glare {
            position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
            background: linear-gradient(rgba(255,255,255,0.05), transparent);
            transform: rotate(30deg);
            pointer-events: none;
        }

        .scanline {
            position: absolute; top: 0; left: 0; right: 0; height: 2px;
            background: rgba(255, 255, 255, 0.1);
            opacity: 0.5;
            animation: scan 3s linear infinite;
        }

        .face-grid {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            z-index: 5;
        }

        /* Digital Eyes - COLOR MATCH UPDATE: Teal #2A9D8F */
        .eyes-row {
            display: flex; gap: 16px;
        }

        .digi-eye {
            width: 32px; height: 24px;
            background: #0A2926; /* Dark Teal Off */
            border: 1px solid #1A4D45;
            position: relative;
            overflow: hidden;
            transition: all 0.3s;
        }
        
        .core-module.active .digi-eye {
            background: #2A9D8F; /* App Theme Teal On */
            box-shadow: 0 0 10px rgba(42, 157, 143, 0.6);
            border: none;
        }
        .core-module.active .digi-eye .pupil-rect {
            position: absolute; top: 6px; right: 6px;
            width: 8px; height: 8px; background: #05201C;
        }

        .shutter {
            position: absolute; top:0; left:0; right:0; height:0;
            background: #151515; z-index: 10;
            transition: height 0.2s;
        }
        .shutter.closed { height: 100%; }

        /* Digi Brows */
        .eyebrow-row { display: flex; gap: 28px; width: 100%; justify-content: center; height: 6px; }
        .digi-brow { display: flex; gap: 1px; transition: transform 0.3s; }
        .pixel { width: 6px; height: 6px; background: #444; }
        .active .digi-brow .pixel { background: #2A9D8F; opacity: 0.8; }
        
        .digi-brow.left.happy { transform: translateY(2px); } 
        .digi-brow.right.happy { transform: translateY(2px); }
        .digi-brow.left.sad { transform: translateY(0px) rotate(15deg); } /* Worried */
        .digi-brow.right.sad { transform: translateY(0px) rotate(-15deg); }

        /* Digi Mouth */
        .digi-mouth {
            display: flex; gap: 2px; height: 4px; align-items: flex-end;
        }
        .led { width: 4px; height: 4px; background: #333; }
        .active .digi-mouth .led { background: #2A9D8F; }
        
        /* Mouth Expressions */
        .digi-mouth.happy .led:nth-child(1), .digi-mouth.happy .led:nth-child(5) { height: 2px; } /* Smile curve implied */
        .digi-mouth.sad .led:nth-child(3) { transform: translateY(-2px); } /* Frown */

        /* --- Footer Chin --- */
        .module-chin {
            position: absolute; bottom: 4px; left: 15%; right: 15%;
            display: flex; justify-content: space-between; align-items: center;
        }
        
        .status-chip {
            display: flex; align-items: center; gap: 4px;
            background: #111; padding: 2px 6px;
            border: 1px solid #444;
        }
        .chip-led { width: 4px; height: 4px; background: #555; }
        .online .chip-led { background: #2A9D8F; box-shadow: 0 0 5px #2A9D8F; }
        
        .chip-text { font-family: var(--font-mono); font-size: 7px; color: #FFF; }
        .model-number { font-family: var(--font-tech); font-size: 8px; color: #777; font-weight: 900; }

        /* --- Gauge --- */
        .gauge-container { width: 100%; display: flex; flex-direction: column; gap: 4px; }
        .gauge-labels { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10px; color: #555; font-weight: 700; }
        
        .gauge-track {
            height: 12px; background: #DDD; 
            border: 1px solid #999;
            position: relative;
        }
        .gauge-fill {
            height: 100%;
            background: repeating-linear-gradient(
              45deg,
              #F4A261,
              #F4A261 4px,
              #E76F51 4px,
              #E76F51 8px
            ); /* Matches Sandy Brown / Burnt Sienna theme */
            transition: width 0.5s ease;
            box-shadow: 0 0 10px rgba(244, 162, 97, 0.4);
        }
        .ticks {
            position: absolute; top:0; bottom:0; left:0; right:0;
            display: flex; justify-content: space-between; padding: 0 2px;
        }
        .tick { width: 1px; height: 100%; background: rgba(0,0,0,0.1); }

        @keyframes scan { 0% { top: 0%; opacity: 0; } 50% { opacity: 0.5; } 100% { top: 100%; opacity: 0; } }
        @keyframes hover { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      `}</style>
    </div>
  );
};
