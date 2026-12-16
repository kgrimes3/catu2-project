import { AiFillQuestionCircle } from "react-icons/ai";
import HelpIcon from './HelpIcon.jsx';

function StatBlock({ label, value , tooltipContent}) {
  return (
    <div style={{ backgroundColor: '#f5f5f5', color: '#000', padding: '16px', borderRadius: '8px' }}> 
        <h3>{label} <HelpIcon tooltipContent={tooltipContent} /></h3>
        <p>{value}</p>
    </div>
    )
}

export { StatBlock }