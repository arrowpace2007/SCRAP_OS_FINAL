"use client";

import { useState, useEffect } from 'react';

// Global log interceptor
const originalLog = console.log;
const originalError = console.error;
const originalWarn = console.warn;

export const logs: string[] = [];
let listeners: (() => void)[] = [];

function notify() {
    listeners.forEach(l => l());
}

export function addLog(msg: string) {
    logs.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
    if (logs.length > 50) logs.shift();
    notify();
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
        const update = () => setLocalLogs([...logs]);
        listeners.push(update);
        return () => {
            listeners = listeners.filter(l => l !== update);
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
