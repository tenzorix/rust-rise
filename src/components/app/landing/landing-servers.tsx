import {
    LANDING_SERVER_BIG_CARDS,
    LANDING_SERVER_SMALL_CARD_GROUPS,
} from "../../../constants/landing-servers";
import type {
    LandingServerBigCard,
    LandingServerSmallCard,
    LandingServerSmallCardGroup,
} from "./../types";
import Image from "next/image";

import LogoIcon from "~/logo";

export default function LandingServers() {
    return (
        <div className="landingServersContainer">
            <span className="landingServersText">
                <span>OUR</span>
                <span className="landingServersText2">RISE</span>
                <span>SERVERS</span>
            </span>
            <Image
                src={"/assets/img/hammer.png"}
                alt="hammer"
                width={2000}
                height={2000}
                className="landingServersImg"
            />
            <Image
                src={"/assets/img/landing-back.svg"}
                alt="dots"
                width={2000}
                height={2000}
                className="landingServersBackImg1"
            />

            <Image
                src={"/assets/img/landing-back.svg"}
                alt="dots"
                width={2000}
                height={2000}
                className="landingServersBackImg2"
            />

            <LandingServersBigCard {...LANDING_SERVER_BIG_CARDS[0]} />
            <LandingServersSmallCardGroup {...LANDING_SERVER_SMALL_CARD_GROUPS[0]} />
            <LandingServersBigCard {...LANDING_SERVER_BIG_CARDS[1]} />
            <LandingServersSmallCardGroup {...LANDING_SERVER_SMALL_CARD_GROUPS[1]} />
        </div>
    );
}

function LandingServersBigCard({
    containerClassName,
    cardClassName,
    name,
    description,
}: LandingServerBigCard) {
    return (
        <div className={containerClassName}>
            <div className={cardClassName}>
                <span className="landingServersBigCardName">{name}</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersBigCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                    <p className="landingServersBigCardContentText">{description}</p>
                </div>
            </div>
        </div>
    );
}

function LandingServersSmallCardGroup({ containerClassName, cards }: LandingServerSmallCardGroup) {
    return (
        <div className={containerClassName}>
            {cards.map((card) => (
                <LandingServersSmallCard key={card.className} {...card} />
            ))}
        </div>
    );
}

function LandingServersSmallCard({ className, name }: LandingServerSmallCard) {
    return (
        <div className={className}>
            <span className="landingServersSmallCardName">{name}</span>
            <div className="landingServersBigCardContent">
                <div className="landingServersSmallCardContentImgContainer">
                    <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                </div>
            </div>
        </div>
    );
}
