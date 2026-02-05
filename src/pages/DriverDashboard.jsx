import React, {useEffect, useState} from 'react'
import { availableRides, weeklyEarnings } from '../mock/data'

const STORAGE_KEY = 'routeLock:rides'

export default function DriverDashboard(){
  const [rides, setRides] = useState(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw) return JSON.parse(raw)
    }catch(e){}
    return availableRides
  })

  useEffect(()=>{
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(rides)) }catch(e){}
  },[rides])

  function handleUpdate(id, status){
    setRides(rides.map(r=> r.id===id? {...r, status}: r))
  }

  const total = weeklyEarnings.reduce((s,w)=> s + w.amount,0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Driver Dashboard</h2>
        <div className="text-right">
          <div className="text-sm text-gray-500">This week</div>
          <div className="text-xl font-bold">${total}</div>
        </div>
      </div>

      <section>
        <h3 className="text-lg font-medium">Available Rides</h3>
        <div className="mt-3 space-y-3">
          {rides.map(r=> (
            <div key={r.id} className="p-3 bg-white rounded shadow-sm flex justify-between items-center">
              <div>
                <div className="font-medium">{r.from} → {r.to}</div>
                <div className="text-sm text-gray-500">{r.time} · ${r.fare}</div>
              </div>
              <div className="flex gap-2">
                <button disabled={r.status==='accepted'} onClick={()=>handleUpdate(r.id,'accepted')} className="px-3 py-1 bg-green-600 text-white rounded">Accept</button>
                <button disabled={r.status==='rejected'} onClick={()=>handleUpdate(r.id,'rejected')} className="px-3 py-1 bg-red-100 text-red-700 rounded">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
