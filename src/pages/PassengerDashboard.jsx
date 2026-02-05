import React, {useState, useEffect} from 'react'
import { upcomingRides as seedRides } from '../mock/data'

const STORAGE_KEY = 'routeLock:upcoming'

export default function PassengerDashboard(){
  const [womenSafety, setWomenSafety] = useState(true)
  const [rides, setRides] = useState(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw) return JSON.parse(raw)
    }catch(e){}
    return seedRides
  })

  useEffect(()=>{
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(rides)) }catch(e){}
  },[rides])

  function bookRide(){
    const from = prompt('From:','Home')
    if(!from) return
    const to = prompt('To:','Airport')
    if(!to) return
    const time = prompt('Time:','In 15 minutes')
    const fare = Number(prompt('Fare (USD):','15')) || 0
    const newRide = { id: `u${Date.now()}`, from, to, time, fare, status: 'Booked' }
    setRides([newRide, ...rides])
  }

  function cancelRide(id){
    setRides(rides.filter(r=> r.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Passenger Dashboard</h2>
        <div className="flex items-center gap-3">
          <div className={`px-3 py-1 rounded-md ${womenSafety? 'bg-pink-100 text-pink-700':'bg-gray-100 text-gray-600'}`}>
            Women Safety Mode: {womenSafety? 'ON':'OFF'}
          </div>
          <button onClick={()=>setWomenSafety(s=>!s)} className="bg-gray-200 px-3 py-1 rounded">Toggle</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button onClick={bookRide} className="bg-indigo-600 text-white py-3 rounded shadow">Book Ride</button>
        <button onClick={()=>window.scrollTo({top:800,behavior:'smooth'})} className="bg-white border py-3 rounded">My Schedule</button>
        <button onClick={()=>alert('SOS sent!')} className="bg-red-600 text-white py-3 rounded">Emergency SOS</button>
      </div>

      <section>
        <h3 className="text-lg font-medium">Upcoming Rides</h3>
        <div className="mt-3 space-y-3">
          {rides.map(r=> (
            <div key={r.id} className="p-3 bg-white rounded shadow-sm flex justify-between">
              <div>
                <div className="font-medium">{r.from} → {r.to}</div>
                <div className="text-sm text-gray-500">{r.time}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${r.fare}</div>
                <div className="text-sm text-gray-500">{r.status}</div>
                <div className="mt-2 text-sm">
                  <button onClick={()=>cancelRide(r.id)} className="text-red-600">Cancel</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
