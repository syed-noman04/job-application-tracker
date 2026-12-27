import {useState} from 'react'
import JobCell from '../JobCell'
import './index.css'
import AddApplicationButton from '../AddApplicationButton'

const Applications = ({applications, onAdd, onDelete}) => {


    return (
        <div className='applications-section'>
            <div className='applications-heading-section'>
                <h2 className='applications-heading'>Applications</h2>
                <AddApplicationButton onAdd={onAdd} onDelete={onDelete}/>
            </div>
            <div className='jobs-list'>
                {applications.map((e) => (<JobCell e={e} onDelete={onDelete}/>))}
            </div>
        </div>
    )
}

export default Applications
