import React from 'react'
import { weeklyEarnings } from '../mock/data'

export default function Earnings(){
  const total = weeklyEarnings.reduce((s,w)=> s + w.amount,0)
  const rides = weeklyEarnings.reduce((s,w)=> s + w.rides,0)
  const avg = (total / Math.max(rides,1)).toFixed(2)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Earnings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Total Earnings</div>
          <div className="text-xl font-bold">${total}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Total Rides</div>
          <div className="text-xl font-bold">{rides}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Average Fare</div>
          <div className="text-xl font-bold">${avg}</div>
        </div>
      </div>

      <section>
        <h3 className="text-lg font-medium">Weekly Breakdown</h3>
        <div className="mt-3 space-y-2">
          {weeklyEarnings.map(w=> (
            <div key={w.day} className="p-3 bg-white rounded flex justify-between">
              <div>{w.day}</div>
              <div className="text-right">
                <div className="font-medium">${w.amount}</div>
                <div className="text-sm text-gray-500">{w.rides} rides</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
