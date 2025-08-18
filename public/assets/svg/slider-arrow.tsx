export default function SliderArrowIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={className}
        >
            <mask
                id="mask0_308_32288"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="24"
                height="24"
            >
                <rect x="24" width="24" height="24" transform="rotate(90 24 0)" fill="#D9D9D9" />
            </mask>
            <g mask="url(#mask0_308_32288)">
                <path
                    d="M4.00005 8L11 8L11 5.1C11 4.66666 11.1875 4.3625 11.5625 4.1875C11.9375 4.0125 12.2917 4.05833 12.625 4.325L21.05 11.225C21.3 11.425 21.425 11.6833 21.425 12C21.425 12.3167 21.3 12.575 21.05 12.775L12.625 19.675C12.2917 19.9417 11.9375 19.9875 11.5625 19.8125C11.1875 19.6375 11 19.3333 11 18.9L11 16L4.00005 16C3.71671 16 3.47922 15.9042 3.28755 15.7125C3.09588 15.5208 3.00005 15.2833 3.00005 15L3.00005 9C3.00005 8.71666 3.09588 8.47916 3.28755 8.2875C3.47922 8.09583 3.71671 8 4.00005 8Z"
                    className="sliderArrowActive"
                />
            </g>
        </svg>
    );
}
