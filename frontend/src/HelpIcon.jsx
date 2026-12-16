import { RxQuestionMarkCircled } from "react-icons/rx";
import { Tooltip } from 'react-tooltip';

function HelpIcon({ tooltipContent }) {
    return (
        <>
            <span
            data-tooltip-id="help-tooltip"
            data-tooltip-content={tooltipContent}
            style={{ display: 'inline-flex', cursor: 'pointer' }}
            >
                <RxQuestionMarkCircled />
            </span>

            <Tooltip id="help-tooltip" />
        </>
    );
}

export default HelpIcon;