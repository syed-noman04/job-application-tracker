import React from 'react'
import './index.css'

const Header = () => {
  return (
    <nav>
      <div className='logo-details'>
        <svg className='logo' xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24"><title>careers-page</title><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M6 3.5h12A3.5 3.5 0 0 1 21.5 7v10a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 17V7A3.5 3.5 0 0 1 6 3.5m-3.5 4h19"/><path d="M9.688 12.25h4.625a2.19 2.19 0 0 1 2.187 2.188v1.125a2.19 2.19 0 0 1-2.187 2.187H9.688A2.19 2.19 0 0 1 7.5 15.563v-1.125a2.19 2.19 0 0 1 2.188-2.188m.562 0v-1a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1v1"/></g></svg>
        <h2>CareerTrack</h2>
      </div>
      <div className='header-details'>
        <p className='name'>
            Noman Hussain
        </p>
        <button className='account-button'>
            <svg className='account' xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>person</title><path fill="currentColor" d="M9.175 10.825Q8 9.65 8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12t-2.825-1.175M4 20v-2.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2V20z"/></svg>
        </button>
      </div>
    </nav>
  )
}

export default Header
