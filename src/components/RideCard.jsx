import React from 'react'

export default function RideCard({ride, onAccept, onReject}){
  const statusColor = ride.status === 'accepted' ? 'bg-green-100 text-green-700' : ride.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
  return (
    <div className="p-3 bg-white rounded shadow-sm flex justify-between items-center transition">
      <div>
        <div className="font-medium">{ride.from} → {ride.to}</div>
        <div className="text-sm text-gray-500">{ride.time} · ${ride.fare}</div>
      </div>
      <div className="flex items-center gap-3">
        <div className={`px-2 py-1 rounded text-sm ${statusColor}`}>{ride.status}</div>
        <div className="flex gap-2">
          <button onClick={()=>onAccept && onAccept(ride.id)} disabled={ride.status==='accepted'} className="px-3 py-1 bg-green-600 text-white rounded disabled:opacity-50">Accept</button>
          <button onClick={()=>onReject && onReject(ride.id)} disabled={ride.status==='rejected'} className="px-3 py-1 bg-red-100 text-red-700 rounded disabled:opacity-50">Reject</button>
        </div>
      </div>
    </div>
  )
}
