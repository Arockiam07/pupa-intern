import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Auth from './components/Auth'
import Profile from './pages/Profile'
import Task from './pages/Task'


import './App.css'

function App() {
  const [activeView, setActiveView] = useState('tasks')
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleUpdateUser = (updatedUser) => {
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
        <Auth />
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Sidebar user={user} onLogout={handleLogout} activeView={activeView} onViewChange={setActiveView} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#ffffff' }}>
          {activeView === 'tasks' ? (
            <Task user={user} />
          ) : (
            <Profile user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
