import {useState} from 'react'
import './index.css'

const MetricCard = () => {

    const [applied, setApplied] = useState(0);
    const [interviews, setInterviews] = useState(0);
    const [offers, setOffers] = useState(0);
    const [rejected, setRejected] = useState(0);

    return (
        <div className='metric-container'>
            <div className='metric-cell'>
                <h3 className='count-cell'>{applied}</h3>
                <p>Applied</p>
            </div>
            <div className='metric-cell'>
                <h3 className='count-cell'>{interviews}</h3>
                <p>Interviews</p>                
            </div>
            <div className='metric-cell'>
                <h3 className='count-cell'>{offers}</h3>
                <p>Offers</p>
            </div>
            <div className='metric-cell'>
                <h3 className='count-cell'>{rejected}</h3>
                <p>rejected</p>
            </div>
        </div>
    )
}

export default MetricCard
