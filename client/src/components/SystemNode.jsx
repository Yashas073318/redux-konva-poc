import React from 'react';
import { Rect, Circle, Group, Text } from 'react-konva';
import { useDispatch, useSelector } from 'react-redux';
import { selectNode } from '../store/selectionSlice';
import { useUpdateNodeCoordinates } from '../api/nodeApi';

const SystemNode = ({ node }) => {
    const dispatch = useDispatch();
    const selectedNodeId = useSelector((state) => state.selection.selectedNodeId);
    const themeMode = useSelector((state) => state.theme.mode);
    const updateCoords = useUpdateNodeCoordinates();

    const isSelected = selectedNodeId === node.id;
    const colorMap = {
        healthy: '#22c55e',
        warning: '#eab308',
        critical: '#ef4444'
    };

    const handleDragEnd = (e) => {
        const { x, y } = e.target.attrs;
        updateCoords.mutate({ id: node.id, x, y });
    };

    const handleClick = () => {
        dispatch(selectNode(node.id));
    };

    const renderShape = () => {
        const props = {
            width: 80,
            height: 80,
            fill: themeMode === 'dark' ? '#1e293b' : '#ffffff',
            stroke: isSelected ? '#3b82f6' : colorMap[node.status],
            strokeWidth: isSelected ? 4 : 2,
            cornerRadius: 12,
            shadowBlur: isSelected ? 15 : 5,
            shadowOpacity: 0.2,
        };

        if (node.type === 'database') {
            return <Circle {...props} radius={40} x={40} y={40} />;
        }
        return <Rect {...props} />;
    };

    return (
        <Group
            x={node.x}
            y={node.y}
            draggable
            onDragEnd={handleDragEnd}
            onClick={handleClick}
            onTap={handleClick}
        >
            {renderShape()}
            <Text
                text={node.name}
                y={90}
                width={80}
                align="center"
                fill={themeMode === 'dark' ? '#f8fafc' : '#0f172a'}
                fontStyle="bold"
                fontSize={12}
            />
            <Circle
                x={70}
                y={10}
                radius={6}
                fill={colorMap[node.status]}
                stroke="#fff"
                strokeWidth={1}
            />
        </Group>
    );
};

export default SystemNode;
