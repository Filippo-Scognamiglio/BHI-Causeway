import { Routes, Route } from 'react-router-dom';
import { PersonaSelection } from './pages/PersonaSelection';
import { Dashboard } from './pages/Dashboard';
import { TopicDetail } from './pages/TopicDetail';
import { ExpertDetail } from './pages/ExpertDetail';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<PersonaSelection />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/topic/:topicId" element={<TopicDetail />} />
        <Route path="/expert/:expertId" element={<ExpertDetail />} />
      </Routes>
    </div>
  );
}

export default App;

