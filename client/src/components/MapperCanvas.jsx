import React from 'react';
import { Stage, Layer } from 'react-konva';
import { useNodesQuery } from '../api/nodeApi';
import SystemNode from './SystemNode';
import ZoomControls from './ZoomControls';
import { useDispatch } from 'react-redux';
import { clearSelection } from '../store/selectionSlice';

const MapperCanvas = () => {
    const { data: nodes, isLoading, isError } = useNodesQuery();
    const dispatch = useDispatch();
    const stageRef = React.useRef(null);

    const handleStageClick = (e) => {
        // If clicked on empty area, clear selection
        if (e.target === e.target.getStage()) {
            dispatch(clearSelection());
        }
    };

    const handleWheel = (e) => {
        e.evt.preventDefault();
        const stage = e.target.getStage();
        const oldScale = stage.scaleX();
        const pointer = stage.getPointerPosition();

        const mousePointTo = {
            x: (pointer.x - stage.x()) / oldScale,
            y: (pointer.y - stage.y()) / oldScale,
        };

        const speed = 1.00;
        const newScale = e.evt.deltaY > 0 ? oldScale / speed : oldScale * speed;

        stage.scale({ x: newScale, y: newScale });

        const newPos = {
            x: pointer.x - mousePointTo.x * newScale,
            y: pointer.y - mousePointTo.y * newScale,
        };
        stage.position(newPos);
    };

    const handleZoom = (direction) => {
        const stage = stageRef.current;
        const oldScale = stage.scaleX();
        const speed = 1.2;
        const newScale = direction === 'in' ? oldScale * speed : oldScale / speed;

        stage.scale({ x: newScale, y: newScale });
        stage.batchDraw();
    };

    const handleReset = () => {
        const stage = stageRef.current;
        stage.scale({ x: 1, y: 1 });
        stage.position({ x: 0, y: 0 });
        stage.batchDraw();
    };

    if (isLoading) return <div className="canvas-loading">Loading Infrastructure...</div>;
    if (isError) return <div className="canvas-error">Error loading nodes</div>;

    return (
        <div className="canvas-wrapper">
            <Stage
                ref={stageRef}
                width={window.innerWidth - 320}
                height={window.innerHeight}
                onClick={handleStageClick}
                onWheel={handleWheel}
                draggable
            >
                <Layer>
                    {nodes?.map((node) => (
                        <SystemNode key={node.id} node={node} />
                    ))}
                </Layer>
            </Stage>
            <ZoomControls
                onZoomIn={() => handleZoom('in')}
                onZoomOut={() => handleZoom('out')}
                onReset={handleReset}
            />
        </div>
    );
};

export default MapperCanvas;
