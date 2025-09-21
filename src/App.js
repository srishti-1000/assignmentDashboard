import './App.css';
import LeftSideBar from './components/LeftSideBar';
import MiddleScreen from './components/MiddleScreen';
import RightSideBar from './components/RightSideBar';
import { useState } from 'react';

function App() {
  const [showLeftSidebar, setShowLeftSidebar] = useState(true);
  const [showRishtSidebar, setShowRightSidebar] = useState(true);

  return (
    <div className='App'>
      {showLeftSidebar && <LeftSideBar />}
      <MiddleScreen setShowLeftSidebar={setShowLeftSidebar} setShowRightSidebar={setShowRightSidebar} />
      {showRishtSidebar && <RightSideBar />}
    </div>
  );
}

export default App;
