import {useId} from "react";

// Same mark as public/straw-hat.svg minus the background tile; keep the two in sync.
const StrawHat = ({className = "", title}) => {
    const clipId = useId();

    return (
        <svg
            viewBox="2 6 28 20"
            className={className}
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : "true"}
            aria-label={title}
        >
            <defs>
                <clipPath id={clipId}>
                    <path d="M8.6 20 C8.6 10.8 12 7 16 7 C20 7 23.4 10.8 23.4 20 Z"/>
                </clipPath>
            </defs>
            <path d="M8.6 20 C8.6 10.8 12 7 16 7 C20 7 23.4 10.8 23.4 20 Z" fill="#F2A93B"/>
            <rect x="8" y="15" width="16" height="3.4" fill="#C5533B" clipPath={`url(#${clipId})`}/>
            <ellipse cx="16" cy="21.2" rx="14" ry="3.8" fill="#C98626"/>
            <ellipse cx="16" cy="20.3" rx="14" ry="3.6" fill="#F2A93B"/>
        </svg>
    );
};

export default StrawHat;
