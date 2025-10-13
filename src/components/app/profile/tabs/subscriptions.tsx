"use client";

import Link from "next/link";

import DiscordIcon from "~/discord";
import DoneIcon from "~/done";
import LockItem from "~/lock";
import LogoIcon from "~/logo";
import LogoGradientIcon from "~/logoGradient";
import RustIcon from "~/rust";
import SliderArrowIcon from "~/slider-arrow";
import SteamIcon from "~/steam";
import SwordsIcon from "~/swords";
import TrophyIcon from "~/trophy";

export function SubscriptionsTab() {
    return (
        <div className="subscriptionContainer">
            <div className="subscriptionMainContainer">
                <div className="subscriptionMainHeaderContainer">
                    <h1 className="subscriptionMainHeader">RISE PRIME</h1>
                    <LogoGradientIcon />
                </div>
                <p className="subscriptionMainText">
                    This feature aims to make your experience better and reduce the amount of
                    cheaters/scripters through security checks in addition of providing you
                    exclusive perks
                </p>
            </div>
            <div className="subscriptionAdvantagesContainer">
                <div className="subscriptionAdvantageContainer">
                    <div className="subscriptionAdvantage">
                        <h3 className="subscriptionAdvantageHeader">LEADERBOARD REWARDS</h3>
                        <p className="subscriptionAdvantageText">
                            Compete with the best players and get rewarded for your efforts with
                            prizes each season!
                        </p>
                    </div>
                    <div className="subscriptionIconShadow"></div>
                    <TrophyIcon className="subscriptionAdvantageIcon" color="white" />
                </div>
                <div className="subscriptionAdvantageContainer">
                    <div className="subscriptionAdvantage">
                        <h3 className="subscriptionAdvantageHeader">PRIME TOURNAMENTS</h3>
                        <p className="subscriptionAdvantageText">
                            Prime allows you to participate in tournaments exclusively restricted to
                            our prime players!
                        </p>
                    </div>
                    <div className="subscriptionIconShadow"></div>
                    <SwordsIcon className="subscriptionAdvantageIcon" />
                </div>
                <div className="subscriptionAdvantageContainer">
                    <div className="subscriptionAdvantage">
                        <h3 className="subscriptionAdvantageHeader">DISCORD ROLE</h3>
                        <p className="subscriptionAdvantageText">
                            You will receive a special and distinguishable discord role by being a
                            UKN Prime player!
                        </p>
                    </div>
                    <div className="subscriptionIconShadow"></div>
                    <DiscordIcon className="subscriptionAdvantageIcon" />
                </div>
            </div>
            <div className="subscriptionConditionsContainer">
                <span className="subscriptionConditionsHeader">CONDITIONS</span>
                <div className="subscriptionConditionsMiniContainer">
                    <div className="subscriptionConditions">
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">01</span>
                            <div className="subscriptionCondition">
                                <DiscordIcon className="subscriptionConditionIcon" />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        DISCORD VERIFIED
                                    </span>
                                    <span className="subscriptionConditionContentText">
                                        (/link)
                                    </span>
                                </div>
                                <Link href={"/"} className="subscriptionConditionRightIcon">
                                    <SliderArrowIcon className="subscriptionConditionRightIcon" />
                                </Link>
                            </div>
                        </div>
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">02</span>
                            <div className="subscriptionCondition">
                                <DiscordIcon className="subscriptionConditionIcon" />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        DISCORD ACCOUNT OLDER THAN 6 MONTHS
                                    </span>
                                </div>
                                <Link href={"/"} className="subscriptionConditionRightIcon">
                                    <SliderArrowIcon className="subscriptionConditionRightIcon" />
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="subscriptionConditions">
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">03</span>
                            <div className="subscriptionCondition">
                                <RustIcon />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        OVER 300 HOURS ON RUST
                                    </span>
                                    <span className="subscriptionConditionContentText">
                                        (Public Steam Profile & Hours)
                                    </span>
                                </div>
                                <Link href={"/"} className="subscriptionConditionRightIcon">
                                    <SliderArrowIcon className="subscriptionConditionRightIcon" />
                                </Link>
                            </div>
                        </div>
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">04</span>
                            <div className="subscriptionCondition">
                                <LogoIcon className="subscriptionConditionIcon" />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        OVER 100 HOURS PLAYED ON RISE
                                    </span>
                                </div>
                                <Link href={"/"} className="subscriptionConditionRightIcon">
                                    <SliderArrowIcon className="subscriptionConditionRightIcon" />
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="subscriptionConditions">
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">05</span>
                            <div className="subscriptionCondition subscriptionConditionDone">
                                <SteamIcon className="subscriptionConditionIcon" />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        180 DAYS OLD ACCOUNT
                                    </span>
                                    <span className="subscriptionConditionContentText">
                                        (Public Steam Profile)
                                    </span>
                                </div>
                                <DoneIcon />
                            </div>
                        </div>
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">06</span>
                            <div className="subscriptionCondition subscriptionConditionDone">
                                <SteamIcon className="subscriptionConditionIcon" />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        ZERO GAME / VAC BANS WITHIN THE PAST 365 DAYS
                                    </span>
                                </div>
                                <DoneIcon />
                            </div>
                        </div>
                    </div>
                    <div className="subscriptionConditions subscriptionConditionOneItem">
                        <div className="subscriptionConditionContainer">
                            <span className="subscriptionConditionNumber">07</span>
                            <div className="subscriptionCondition subscriptionConditionDone">
                                <LockItem />
                                <div className="subscriptionConditionContent">
                                    <span className="subscriptionConditionContentHeader">
                                        NO VPN / NON-FRAUDULENT IP
                                    </span>
                                </div>
                                <DoneIcon />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
