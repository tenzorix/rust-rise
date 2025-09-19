import type { SelectServerCardProps } from "./../types";
import Link from "next/link";

import LogoIcon from "~/logo";

export default function ServerCard({ header, text, link }: SelectServerCardProps) {
    return (
        <Link href={link} className="selectServer">
            <div className="selectServerContent">
                <h2 className="selectServerContentHeader">{header}</h2>
                <p className="selectServerContentText">{text}</p>
            </div>
            <div className="selectServerShadow"></div>
            <div className="selectServerIconContainer">
                <LogoIcon color="#181010" className="selectServerIcon" />
            </div>
        </Link>
    );
}
