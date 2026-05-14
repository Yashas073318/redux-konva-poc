import React from 'react';
import { Plus, Minus, Maximize } from 'lucide-react';

const ZoomControls = ({ onZoomIn, onZoomOut, onReset }) => {
    return (
        <div className="zoom-controls">
            <button onClick={onZoomIn} title="Zoom In"><Plus size={20} /></button>
            <button onClick={onZoomOut} title="Zoom Out"><Minus size={20} /></button>
            <button onClick={onReset} title="Reset View"><Maximize size={20} /></button>
        </div>
    );
};

export default ZoomControls;
