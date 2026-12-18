import { AiFillQuestionCircle } from "react-icons/ai";
import HelpIcon from './HelpIcon.jsx';
import { HiArrowUp, HiArrowDown } from "react-icons/hi";

function StatBlock({ label, value , tooltipContent, bgColor, statUp, statDown}) {
  return (
    <div style={{ backgroundColor: bgColor, color: '#000', padding: '16px', borderRadius: '8px' }}> 
        <h3>{label} <HelpIcon tooltipContent={tooltipContent} /></h3>
        <p>{value} 
          {statUp  && <HiArrowUp color="#00dd00" style={{ boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)' }}/>} 
          {statDown  && <HiArrowDown color="#dd0000" style={{ boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)' }}/>} 
          </p>
    </div>
    )
}

export { StatBlock }