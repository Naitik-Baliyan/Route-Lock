import React from 'react'

export default function RoleCard({title, desc, onClick}){
  return (
    <button onClick={onClick} className="p-6 bg-white rounded-lg shadow hover:shadow-md text-left flex flex-col justify-between h-36 w-full transition">
      <div className="flex items-center gap-3">
        <div className="text-3xl">{title === 'Passenger' ? '🧑‍🤝‍🧑' : '🚗'}</div>
        <div>
          <div className="text-lg font-semibold">{title}</div>
          <div className="text-sm text-gray-500 mt-1">{desc}</div>
        </div>
      </div>
      <div className="text-xs text-gray-400 mt-2">Tap to continue</div>
    </button>
  )
}
