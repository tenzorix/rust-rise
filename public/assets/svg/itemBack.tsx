import { useId } from "react";

export default function ItemBack({ color = "#00BC72" }: { color?: string }) {
    const id = useId();
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="186"
            height="161"
            viewBox="0 0 186 161"
            fill="none"
            style={{ width: "15.5rem", height: "13.4167rem" }}
            className="inventoryItemBack"
        >
            <rect
                x="0.5"
                y="0.5"
                width="185"
                height="160"
                rx="7.5"
                fill={`url(#paint0_${id})`}
                fillOpacity="0.2"
            />
            <rect x="0.5" y="0.5" width="185" height="160" rx="7.5" stroke={`url(#paint1_${id})`} />
            <mask id={`mask0_${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="86">
                <path
                    opacity="0.3"
                    d="M0 8C0 3.58172 3.58172 0 8 0H112C116.418 0 120 3.58172 120 8V86H0V8Z"
                    fill={`url(#paint2_${id})`}
                />
            </mask>
            <g mask={`url(#mask0_${id})`}>
                <circle cx="2" cy="2" r="2" fill={color} />
                <circle cx="10" cy="2" r="2" fill={color} />
                <circle cx="18" cy="2" r="2" fill={color} />
                <circle cx="26" cy="2" r="2" fill={color} />
                <circle cx="34" cy="2" r="2" fill={color} />
                <circle cx="42" cy="2" r="2" fill={color} />
                <circle cx="50" cy="2" r="2" fill={color} />
                <circle cx="58" cy="2" r="2" fill={color} />
                <circle cx="66" cy="2" r="2" fill={color} />
                <circle cx="74" cy="2" r="2" fill={color} />
                <circle cx="82" cy="2" r="2" fill={color} />
                <circle cx="90" cy="2" r="2" fill={color} />
                <circle cx="98" cy="2" r="2" fill={color} />
                <circle cx="106" cy="2" r="2" fill={color} />
                <circle cx="2" cy="10" r="2" fill={color} />
                <circle cx="10" cy="10" r="2" fill={color} />
                <circle cx="18" cy="10" r="2" fill={color} />
                <circle cx="26" cy="10" r="2" fill={color} />
                <circle cx="34" cy="10" r="2" fill={color} />
                <circle cx="42" cy="10" r="2" fill={color} />
                <circle cx="50" cy="10" r="2" fill={color} />
                <circle cx="58" cy="10" r="2" fill={color} />
                <circle cx="66" cy="10" r="2" fill={color} />
                <circle cx="74" cy="10" r="2" fill={color} />
                <circle cx="82" cy="10" r="2" fill={color} />
                <circle cx="90" cy="10" r="2" fill={color} />
                <circle cx="98" cy="10" r="2" fill={color} />
                <circle cx="106" cy="10" r="2" fill={color} />
                <circle cx="2" cy="18" r="2" fill={color} />
                <circle cx="10" cy="18" r="2" fill={color} />
                <circle cx="18" cy="18" r="2" fill={color} />
                <circle cx="26" cy="18" r="2" fill={color} />
                <circle cx="34" cy="18" r="2" fill={color} />
                <circle cx="42" cy="18" r="2" fill={color} />
                <circle cx="50" cy="18" r="2" fill={color} />
                <circle cx="58" cy="18" r="2" fill={color} />
                <circle cx="66" cy="18" r="2" fill={color} />
                <circle cx="74" cy="18" r="2" fill={color} />
                <circle cx="82" cy="18" r="2" fill={color} />
                <circle cx="90" cy="18" r="2" fill={color} />
                <circle cx="98" cy="18" r="2" fill={color} />
                <circle cx="106" cy="18" r="2" fill={color} />
                <circle cx="2" cy="26" r="2" fill={color} />
                <circle cx="10" cy="26" r="2" fill={color} />
                <circle cx="18" cy="26" r="2" fill={color} />
                <circle cx="26" cy="26" r="2" fill={color} />
                <circle cx="34" cy="26" r="2" fill={color} />
                <circle cx="42" cy="26" r="2" fill={color} />
                <circle cx="50" cy="26" r="2" fill={color} />
                <circle cx="58" cy="26" r="2" fill={color} />
                <circle cx="66" cy="26" r="2" fill={color} />
                <circle cx="74" cy="26" r="2" fill={color} />
                <circle cx="82" cy="26" r="2" fill={color} />
                <circle cx="90" cy="26" r="2" fill={color} />
                <circle cx="98" cy="26" r="2" fill={color} />
                <circle cx="106" cy="26" r="2" fill={color} />
                <circle cx="2" cy="34" r="2" fill={color} />
                <circle cx="10" cy="34" r="2" fill={color} />
                <circle cx="18" cy="34" r="2" fill={color} />
                <circle cx="26" cy="34" r="2" fill={color} />
                <circle cx="34" cy="34" r="2" fill={color} />
                <circle cx="42" cy="34" r="2" fill={color} />
                <circle cx="50" cy="34" r="2" fill={color} />
                <circle cx="58" cy="34" r="2" fill={color} />
                <circle cx="66" cy="34" r="2" fill={color} />
                <circle cx="74" cy="34" r="2" fill={color} />
                <circle cx="82" cy="34" r="2" fill={color} />
                <circle cx="90" cy="34" r="2" fill={color} />
                <circle cx="98" cy="34" r="2" fill={color} />
                <circle cx="106" cy="34" r="2" fill={color} />
                <circle cx="2" cy="42" r="2" fill={color} />
                <circle cx="10" cy="42" r="2" fill={color} />
                <circle cx="18" cy="42" r="2" fill={color} />
                <circle cx="26" cy="42" r="2" fill={color} />
                <circle cx="34" cy="42" r="2" fill={color} />
                <circle cx="42" cy="42" r="2" fill={color} />
                <circle cx="50" cy="42" r="2" fill={color} />
                <circle cx="58" cy="42" r="2" fill={color} />
                <circle cx="66" cy="42" r="2" fill={color} />
                <circle cx="74" cy="42" r="2" fill={color} />
                <circle cx="82" cy="42" r="2" fill={color} />
                <circle cx="90" cy="42" r="2" fill={color} />
                <circle cx="98" cy="42" r="2" fill={color} />
                <circle cx="106" cy="42" r="2" fill={color} />
                <circle cx="2" cy="50" r="2" fill={color} />
                <circle cx="10" cy="50" r="2" fill={color} />
                <circle cx="18" cy="50" r="2" fill={color} />
                <circle cx="26" cy="50" r="2" fill={color} />
                <circle cx="34" cy="50" r="2" fill={color} />
                <circle cx="42" cy="50" r="2" fill={color} />
                <circle cx="50" cy="50" r="2" fill={color} />
                <circle cx="58" cy="50" r="2" fill={color} />
                <circle cx="66" cy="50" r="2" fill={color} />
                <circle cx="74" cy="50" r="2" fill={color} />
                <circle cx="82" cy="50" r="2" fill={color} />
                <circle cx="90" cy="50" r="2" fill={color} />
                <circle cx="98" cy="50" r="2" fill={color} />
                <circle cx="106" cy="50" r="2" fill={color} />
                <circle cx="2" cy="58" r="2" fill={color} />
                <circle cx="10" cy="58" r="2" fill={color} />
                <circle cx="18" cy="58" r="2" fill={color} />
                <circle cx="26" cy="58" r="2" fill={color} />
                <circle cx="34" cy="58" r="2" fill={color} />
                <circle cx="42" cy="58" r="2" fill={color} />
                <circle cx="50" cy="58" r="2" fill={color} />
                <circle cx="58" cy="58" r="2" fill={color} />
                <circle cx="66" cy="58" r="2" fill={color} />
                <circle cx="74" cy="58" r="2" fill={color} />
                <circle cx="82" cy="58" r="2" fill={color} />
                <circle cx="90" cy="58" r="2" fill={color} />
                <circle cx="98" cy="58" r="2" fill={color} />
                <circle cx="106" cy="58" r="2" fill={color} />
                <circle cx="2" cy="66" r="2" fill={color} />
                <circle cx="10" cy="66" r="2" fill={color} />
                <circle cx="18" cy="66" r="2" fill={color} />
                <circle cx="26" cy="66" r="2" fill={color} />
                <circle cx="34" cy="66" r="2" fill={color} />
                <circle cx="42" cy="66" r="2" fill={color} />
                <circle cx="50" cy="66" r="2" fill={color} />
                <circle cx="58" cy="66" r="2" fill={color} />
                <circle cx="66" cy="66" r="2" fill={color} />
                <circle cx="74" cy="66" r="2" fill={color} />
                <circle cx="82" cy="66" r="2" fill={color} />
                <circle cx="90" cy="66" r="2" fill={color} />
                <circle cx="98" cy="66" r="2" fill={color} />
                <circle cx="106" cy="66" r="2" fill={color} />
                <circle cx="2" cy="74" r="2" fill={color} />
                <circle cx="10" cy="74" r="2" fill={color} />
                <circle cx="18" cy="74" r="2" fill={color} />
                <circle cx="26" cy="74" r="2" fill={color} />
                <circle cx="34" cy="74" r="2" fill={color} />
                <circle cx="42" cy="74" r="2" fill={color} />
                <circle cx="50" cy="74" r="2" fill={color} />
                <circle cx="58" cy="74" r="2" fill={color} />
                <circle cx="66" cy="74" r="2" fill={color} />
                <circle cx="74" cy="74" r="2" fill={color} />
                <circle cx="82" cy="74" r="2" fill={color} />
                <circle cx="90" cy="74" r="2" fill={color} />
                <circle cx="98" cy="74" r="2" fill={color} />
                <circle cx="106" cy="74" r="2" fill={color} />
            </g>
            <defs>
                <linearGradient
                    id={`paint0_${id}`}
                    x1="0"
                    y1="0"
                    x2="56.4828"
                    y2="83.8091"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor={color} />
                    <stop offset="1" stopColor={color} stopOpacity="0" />
                </linearGradient>
                <linearGradient
                    id={`paint1_${id}`}
                    x1="0"
                    y1="0"
                    x2="56.4828"
                    y2="83.8091"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor={color} />
                    <stop offset="1" stopColor={color} stopOpacity="0" />
                </linearGradient>
                <radialGradient
                    id={`paint2_${id}`}
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="rotate(65.1062) scale(84.3356 117.678)"
                >
                    <stop stopColor="#D9D9D9" />
                    <stop offset="1" stopColor="#737373" stopOpacity="0" />
                </radialGradient>
            </defs>
        </svg>
    );
}
