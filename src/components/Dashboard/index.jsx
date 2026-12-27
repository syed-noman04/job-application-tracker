import './index.css'
import MetricCard from '../MetricCard'

import React from 'react'

const Dashboard = () => {
  return (
    <div className='dashboard-section'>
      <div className='dashboard-heading'>
        <h2>Dashboard</h2>
        <p>Your job search at a glance.</p>
      </div>
      <MetricCard />
    </div>
  )
}

export default Dashboard
