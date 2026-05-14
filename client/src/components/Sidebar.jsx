import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';
import { useNodesQuery, useAddNode } from '../api/nodeApi';
import { Sun, Moon, Server, Database, Activity, PlusCircle } from 'lucide-react';

const Sidebar = () => {
    const dispatch = useDispatch();
    const themeMode = useSelector((state) => state.theme.mode);
    const selectedNodeId = useSelector((state) => state.selection.selectedNodeId);
    const { data: nodes } = useNodesQuery();
    const addNode = useAddNode();

    const handleAddNode = () => {
        const name = prompt('Enter name for the new server:');
        if (name) {
            addNode.mutate({
                name,
                type: 'server',
                x: Math.random() * 400 + 50,
                y: Math.random() * 400 + 50
            });
        }
    };

    const selectedNode = nodes?.find(n => n.id === selectedNodeId);

    return (
        <aside className="sidebar">
            <header className="header">
                <h2>InfraMapper</h2>
                <button 
                    className="theme-toggle" 
                    onClick={() => dispatch(toggleTheme())}
                    title="Toggle Theme"
                >
                    {themeMode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </header>

            <div className="quick-actions">
                <button className="add-btn" onClick={handleAddNode}>
                    <PlusCircle size={18} /> Add New Server
                </button>
            </div>

            {selectedNode ? (
                <div className="node-details">
                    <div className="node-card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            {selectedNode.type === 'database' ? <Database className="accent-color" /> : <Server className="accent-color" />}
                            <h3 style={{ margin: 0 }}>{selectedNode.name}</h3>
                        </div>
                        
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            ID: {selectedNode.id}
                        </p>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Type: {selectedNode.type.replace('_', ' ')}
                        </p>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Position: ({Math.round(selectedNode.x)}, {Math.round(selectedNode.y)})
                        </p>
                        
                        <div className={`status-badge status-${selectedNode.status}`}>
                            {selectedNode.status}
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '2rem' }}>
                        <h4>Health Metrics</h4>
                        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span>Uptime</span>
                                <span>99.9%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span>Latency</span>
                                <span>12ms</span>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="empty-state">
                    <Activity size={48} strokeWidth={1} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>Select a node on the canvas to view detailed architecture status.</p>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
