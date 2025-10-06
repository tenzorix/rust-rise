import Image from "next/image";
import Link from "next/link";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import LogoIcon from "~/logo";
import SteamIcon from "~/steam";
import TwitterIcon from "~/twitter";

export default function MainDown() {
    return (
        <div className="mainDown">
            <div className="mainDownBack">
                <div className="mainDownBackground"></div>
                <Image
                    src={"/assets/img/main-down/main-down-smoke-1.svg"}
                    fill
                    alt="background"
                    className="mainDownBackSmoke1"
                />
                <Image
                    src={"/assets/img/main-down/main-down-smoke-2.svg"}
                    width={2000}
                    height={2000}
                    alt="background"
                    className="mainDownBackSmoke2"
                />
                <Image
                    src={"/assets/img/main-down/main-down-smoke-3.svg"}
                    width={2000}
                    height={2000}
                    alt="background"
                    className="mainDownBackSmoke3"
                />
                <Image
                    src={"/assets/img/main-down/main-down-door.svg"}
                    width={2000}
                    height={2000}
                    alt="background"
                    className="mainDownBackDoor"
                />
                <Image
                    src={"/assets/img/main-down/main-down-man.png"}
                    width={2000}
                    height={2000}
                    alt="background"
                    className="mainDownBackMan"
                />
                <LogoIcon color="#0C0808" className="mainDownBackLogoImg" />
                <div className="mainDownContent">
                    <h1 className="mainHeader">
                        Ready to <br /> play. Always
                        <br /> reliable.
                    </h1>

                    <span className="mainText">Your All-in-One Survival Zone</span>

                    <div className="mainLinks">
                        {links.map(({ href, icon, className, label, target }) => (
                            <Link
                                key={href}
                                href={href}
                                target={target}
                                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                                className={className}
                            >
                                {icon}
                                {label && <span className="mainLinksText">{label}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const links = [
    {
        href: "/store",
        icon: <GiShopIcon color="#fff" />,
        className: "mainLinksBtn",
        label: "Store",
    },
    {
        href: "https://discord.com/",
        icon: <DiscordIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
    {
        href: "https://x.com/",
        icon: <TwitterIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
    {
        href: "https://store.steampowered.com",
        icon: <SteamIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
];
