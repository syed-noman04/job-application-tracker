import React from 'react'
import { Link } from "react-router-dom"
import './index.css'

const LeftBar = () => {
    return (
        <div className='workspace-section'>
            <div>
                <h3>WORKSPACE</h3>
                <div className='workspace-navs'>
                    <Link to="/">Dashboard</Link>
                    <Link to="/applications">Applications</Link>
                    <Link to="/calendar">Calendar</Link>
                    <Link to="/tasks">Tasks</Link>
                    <Link to="/analytics">Analytics</Link>
                    <Link to="/documents">Documents</Link>
                </div>
            </div>
            <hr />
            <div>
                <h3>SETTINGS</h3>
                <div className='settings-section'>
                    <Link to="/settings">Settings</Link>
                </div>
            </div>
        </div>
    )
}

export default LeftBar
