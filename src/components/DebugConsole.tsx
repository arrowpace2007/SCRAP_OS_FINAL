"use client";

import { useState, useEffect } from 'react';

// Global log interceptor
const originalLog = console.log;
const originalError = console.error;
const originalWarn = console.warn;

declare global {
    interface Window {
        __DEBUG_LOGS__: string[];
        __DEBUG_LISTENERS__: (() => void)[];
    }
}

if (typeof window !== 'undefined') {
    window.__DEBUG_LOGS__ = window.__DEBUG_LOGS__ || [];
    window.__DEBUG_LISTENERS__ = window.__DEBUG_LISTENERS__ || [];
}

function notify() {
    if (typeof window !== 'undefined') {
        window.__DEBUG_LISTENERS__.forEach(l => l());
    }
}

export function addLog(msg: string) {
    if (typeof window !== 'undefined') {
        window.__DEBUG_LOGS__.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
        if (window.__DEBUG_LOGS__.length > 50) window.__DEBUG_LOGS__.shift();
        notify();
    }
}

// Override console methods to capture logs
if (typeof window !== 'undefined' && !(window as any)._debug_hooked) {
    (window as any)._debug_hooked = true;
    console.log = (...args) => {
        originalLog(...args);
        addLog(`LOG: ${args.join(' ')}`);
    };
    console.error = (...args) => {
        originalError(...args);
        addLog(`ERR: ${args.join(' ')}`);
    };
    console.warn = (...args) => {
        originalWarn(...args);
        addLog(`WRN: ${args.join(' ')}`);
    };
}

export const DebugConsole = () => {
    const [visible, setVisible] = useState(false);
    const [localLogs, setLocalLogs] = useState<string[]>([]);

    useEffect(() => {
        const update = () => {
            if (typeof window !== 'undefined') {
                setLocalLogs([...window.__DEBUG_LOGS__]);
            }
        };

        if (typeof window !== 'undefined') {
            window.__DEBUG_LISTENERS__.push(update);
            update(); // Initial sync
        }

        return () => {
            if (typeof window !== 'undefined') {
                window.__DEBUG_LISTENERS__ = window.__DEBUG_LISTENERS__.filter(l => l !== update);
            }
        };
    }, []);

    if (!visible) {
        return (
            <button
                onClick={() => setVisible(true)}
                style={{
                    position: 'fixed',
                    bottom: '10px',
                    left: '10px',
                    zIndex: 9999,
                    background: 'red',
                    color: 'white',
                    padding: '8px',
                    borderRadius: '50%',
                    fontSize: '12px',
                    opacity: 0.5
                }}
            >
                BUG
            </button>
        );
    }

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '200px',
            background: 'rgba(0,0,0,0.9)',
            color: '#0f0',
            fontFamily: 'monospace',
            zIndex: 9999,
            overflowY: 'auto',
            padding: '10px',
            fontSize: '10px',
            pointerEvents: 'auto'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>DEBUG CONSOLE</span>
                <button onClick={() => setVisible(false)} style={{ background: 'white', color: 'black' }}>X</button>
            </div>
            {localLogs.map((log, i) => (
                <div key={i} style={{ borderBottom: '1px solid #333' }}>{log}</div>
            ))}
        </div>
    );
};
