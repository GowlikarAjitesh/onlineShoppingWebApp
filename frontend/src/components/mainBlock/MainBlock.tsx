import React from 'react'
import { Outlet } from 'react-router-dom'

export default function MainBlock() {
  return (
    <div className="mainBlock">
      <Outlet/>
    </div>
  )
}
