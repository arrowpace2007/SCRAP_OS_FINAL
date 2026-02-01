"use client";

import { FC } from "react";

interface ToastProps {
    message: string;
    onClose: () => void;
}

export const Toast: FC<ToastProps> = ({ message, onClose }) => {
    return (
        <div className="toast" onClick={onClose}>
            {message}
        </div>
    );
};
