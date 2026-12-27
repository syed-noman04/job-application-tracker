import React from 'react'
import './index.css'
import { STATUS_OPTIONS } from '../../constants/applications';

const JobCell = (props) => {
    const { e} = props;

    return (
        <div className='job-cell'>
            <div className='job-cell-left'>
                <p className="role">{e.role}</p>
                <p className="company">{e.company}, {e.location}</p>
                <select>
                    {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>
            <div className='job-cell-right'>
                <p>updated last: {e.time}</p>
                <button>delete</button>
            </div>
        </div>
    )
}

export default JobCell
