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
                src={"/assets/img/hammer.svg"}
                alt="hammer"
                width={2000}
                height={2000}
                className="landingServersImg"
            />
            <div className="landingServersBigCard">
                <span className="landingServersBigCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersBigCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                    <p className="landingServersBigCardContentText">
                        visualizations will be created at the request of the client, based on the
                        concepts of the servers.
                    </p>
                </div>
            </div>
            <div className="landingServersSmallCard landingServersSmallCard1">
                <span className="landingServersSmallCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersSmallCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                </div>
            </div>
            <div className="landingServersSmallCard landingServersSmallCard2">
                <span className="landingServersSmallCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersSmallCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                </div>
            </div>
            <div className="landingServersBigCard2">
                <span className="landingServersBigCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersBigCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                    <p className="landingServersBigCardContentText">
                        visualizations will be created at the request of the client, based on the
                        concepts of the servers.
                    </p>
                </div>
            </div>
            <div className="landingServersSmallCard landingServersSmallCard3">
                <span className="landingServersSmallCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersSmallCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                </div>
            </div>
            <div className="landingServersSmallCard landingServersSmallCard4">
                <span className="landingServersSmallCardName">Training Grounds</span>
                <div className="landingServersBigCardContent">
                    <div className="landingServersSmallCardContentImgContainer">
                        <LogoIcon color="#281b1b" className="landingServersBigCardContentImg" />
                    </div>
                </div>
            </div>
        </div>
    );
}
