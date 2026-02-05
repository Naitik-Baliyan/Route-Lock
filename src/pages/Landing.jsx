import React from 'react'
import { useNavigate } from 'react-router-dom'
import RoleCard from '../components/RoleCard'
import { useAuth } from '../context/AuthContext'


export default function Landing(){
  const nav = useNavigate()
  const { login } = useAuth()

  function selectRole(role){
    login(role)
    nav(role === 'Passenger'? '/passenger' : '/driver')
  }

  return (
    <div className="flex flex-col items-center gap-6 mt-12">
      <h1 className="text-3xl font-semibold">RouteLock</h1>
      <p className="text-gray-600">Choose your role to continue</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        <RoleCard title="Passenger" desc="Book rides, SOS, schedule" onClick={()=>selectRole('Passenger')} />
        <RoleCard title="Driver" desc="See available rides & earnings" onClick={()=>selectRole('Driver')} />
      </div>
      <div className="mt-6 text-sm text-gray-500">This is a frontend-only MVP with mock authentication.</div>
    </div>
  )
}
