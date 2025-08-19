export default function LogoIcon({
    className,
    color = "white",
}: {
    className?: string;
    color?: string;
}) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="10"
            viewBox="0 0 8 10"
            fill="none"
            className={className}
        >
            <path
                d="M3.75 10H2.5V7.5L4.25 5L8 4.50781L3.75 10ZM5.5 2.5L3.75 5L0 5.49219L4.25 0H5.5V2.5Z"
                fill={color}
            />
        </svg>
    );
}
