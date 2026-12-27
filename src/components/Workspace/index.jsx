import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Calendar from '../Calendar'
import LeftBar from '../LeftBar'
import Dashboard from '../Dashboard'
import './index.css'
import NotFound from '../NotFound'
import Applications from '../Applications'
import { APPLICATIONS_STORAGE_KEY } from '../../constants/applications'

const Workspace = () => {

  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem(APPLICATIONS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      APPLICATIONS_STORAGE_KEY,
      JSON.stringify(applications)
    );
  }, [applications]);

  function handleApplication(newApplication) {
    setApplications((prev) => [newApplication, ...prev]);
  }

  function handleDeleteApplication(id) {
  setApplications((prev) =>
    prev.filter((app) => app.id !== id)
  );
}

  return (
    <BrowserRouter>
      <div className='full-container'>
        <LeftBar />
        <Routes>
          <Route path='/' element={<Dashboard applications={applications} />} />
          <Route path='/applications' element={<Applications applications={applications} onAdd={handleApplication} onDelete={handleDeleteApplication}/>} />
          <Route path='/calendar' element={<Calendar />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter >

  )
}

export default Workspace
