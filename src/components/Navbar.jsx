import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { role, logout, login } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-semibold text-lg">RouteLock</Link>
          <button onClick={()=>setOpen(v=>!v)} className="sm:hidden p-2 rounded hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 5h14a1 1 0 010 2H3a1 1 0 110-2zm0 4h14a1 1 0 010 2H3a1 1 0 110-2zm0 4h14a1 1 0 010 2H3a1 1 0 110-2z" clipRule="evenodd"/></svg>
          </button>
        </div>

        <nav className={`items-center gap-3 hidden sm:flex`}> 
          <Link to="/passenger" className="text-sm text-gray-600">Passenger</Link>
          <Link to="/driver" className="text-sm text-gray-600">Driver</Link>
          <Link to="/earnings" className="text-sm text-gray-600">Earnings</Link>
          <div className="h-6 border-l mx-2" />
          {role ? (
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-sm">{role}</div>
              <button onClick={()=>logout()} className="text-sm text-red-600">Logout</button>
            </div>
          ) : (
            <div className="flex gap-1">
              <button onClick={()=>login('Passenger')} className="text-sm text-gray-600">Login Passenger</button>
              <button onClick={()=>login('Driver')} className="text-sm text-gray-600">Login Driver</button>
            </div>
          )}
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="sm:hidden absolute left-4 right-4 top-16 bg-white border rounded shadow-md p-3">
            <div className="flex flex-col gap-2">
              <Link to="/passenger" onClick={()=>setOpen(false)} className="text-gray-700">Passenger</Link>
              <Link to="/driver" onClick={()=>setOpen(false)} className="text-gray-700">Driver</Link>
              <Link to="/earnings" onClick={()=>setOpen(false)} className="text-gray-700">Earnings</Link>
              <div className="border-t mt-2 pt-2" />
              {role ? (
                <div className="flex items-center justify-between">
                  <div className="text-sm text-indigo-700">{role}</div>
                  <button onClick={()=>{logout(); setOpen(false)}} className="text-sm text-red-600">Logout</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button onClick={()=>{login('Passenger'); setOpen(false)}} className="text-sm text-gray-600">Login Passenger</button>
                  <button onClick={()=>{login('Driver'); setOpen(false)}} className="text-sm text-gray-600">Login Driver</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
