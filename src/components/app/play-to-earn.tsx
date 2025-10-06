import Image from "next/image";

import SteamIcon from "~/steam";

export default function PlayToEarn() {
    return (
        <div className="pteContainer">
            <div className="pteMainContainer">
                <Image
                    src={"/assets/img/pte/pte-main.svg"}
                    width={2000}
                    height={2000}
                    alt="pte-main"
                    className="pteMainImg"
                />
                <Image
                    src={"/assets/img/pte/pte-dollar-1.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainDollar1Img"
                />
                <Image
                    src={"/assets/img/pte/pte-dollar-2.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainDollar2Img"
                />
                <Image
                    src={"/assets/img/pte/pte-dollar-3.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainDollar3Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-1.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit1Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-2.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit2Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-3.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit3Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-4.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit4Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-5.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit5Img"
                />
                <Image
                    src={"/assets/img/pte/pte-credit-6.svg"}
                    width={500}
                    height={500}
                    alt="pte-main"
                    className="pteMainCredit6Img"
                />
            </div>
            <div className="pteWordsContainer">
                <div className="pteWordsImgContainer">
                    <Image
                        src={"/assets/img/pte/pte-words.png"}
                        width={16000}
                        height={2000}
                        alt="pte-main"
                        className="pteWordsImg"
                    />
                    <Image
                        src={"/assets/img/pte/pte-dollar-1.svg"}
                        width={500}
                        height={500}
                        alt="pte-main"
                        className="pteDollar1Img"
                    />
                    <Image
                        src={"/assets/img/pte/pte-dollar-2.svg"}
                        width={500}
                        height={500}
                        alt="pte-main"
                        className="pteDollar2Img"
                    />
                </div>
                <p className="pteWords">
                    This ecosystem has been built to reward our player base by competing with each
                    other and be rewarded through Rise Credits that can be spent through our store
                    packages, marketplace and more to come!
                </p>
                <button className="logIn pteLogIn">
                    <SteamIcon className="baseIconSize" />
                    <span className="logInText">Log In</span>
                </button>
            </div>
        </div>
    );
}
