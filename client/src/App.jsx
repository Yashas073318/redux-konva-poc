import React from 'react';
import { useSelector } from 'react-redux';
import MapperCanvas from './components/MapperCanvas';
import Sidebar from './components/Sidebar';

function App() {
  const themeMode = useSelector((state) => state.theme.mode);

  return (
    <div className="app-container" data-theme={themeMode}>
      <MapperCanvas />
      <Sidebar />
    </div>
  );
}

export default App;
