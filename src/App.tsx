import { Routes, Route } from 'react-router';
import UiPreview from './UiPreview';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UiPreview />} />
    </Routes>
  );
}