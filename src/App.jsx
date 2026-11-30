import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell.jsx';
import { Checklist } from './pages/Checklist.jsx';
import { Feed } from './pages/Feed.jsx';
import { Glossary } from './pages/Glossary.jsx';
import { LearnHome } from './pages/LearnHome.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { Reader } from './pages/Reader.jsx';
import { Sources } from './pages/Sources.jsx';
import { Topic } from './pages/Topic.jsx';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Navigate to="/learn" replace />} />
          <Route path="/learn" element={<LearnHome />} />
          <Route path="/learn/glossary" element={<Glossary />} />
          <Route path="/learn/checklist" element={<Checklist />} />
          <Route path="/learn/sources" element={<Sources />} />
          <Route path="/learn/:slug" element={<Topic />} />
          <Route path="/briefings" element={<Feed />} />
          <Route path="/briefings/:id" element={<Reader />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
