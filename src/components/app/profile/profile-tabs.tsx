"use client";

import { useEffect, useRef, useState } from "react";

import Base from "../base/base";
import { Skeleton } from "../skeleton";
import { ApplicationPopup, Confirm } from "./profile-modals";
import Image from "next/image";
import Link from "next/link";

import {
    bases,
    jobApplicationData,
    oldMessages,
    purchasesData,
    sessionsData,
    staffApplicationData,
    transactionData,
    unreadMessages,
} from "@/constants/profile";

import ArrowDownIcon from "~/arrowDown";
import DiscordIcon from "~/discord";
import DoneIcon from "~/done";
import LinkIcon from "~/link";
// TODO: ошибка
import LockItem from "~/lock";
import LogoIcon from "~/logo";
import LogoGradientIcon from "~/logoGradient";
import RustIcon from "~/rust";
import SearchClearIcon from "~/searchClear";
import SliderArrowIcon from "~/slider-arrow";
import SteamIcon from "~/steam";
import SwordsIcon from "~/swords";
import TerminateIcon from "~/terminate";
import TrophyIcon from "~/trophy";

export type ProfileTabsProps = {
    activeTab: string;
    isMobile: boolean;
};

export default function ProfileTabs({ activeTab, isMobile }: ProfileTabsProps) {
    switch (activeTab) {
        case "trade":
            return <TradeLink />;
        case "notification":
            return <Notification />;
        case "transaction":
            return <Transaction />;
        case "purchases":
            return <Purchases isMobile={isMobile} />;
        case "submission":
            return <Submission isMobile={isMobile} />;
        case "subscriptions":
            return <Subscriptions />;
        case "sessions":
            return <Sessions isMobile={isMobile} />;
        case "bases":
            return <MyBases />;
        default:
            return <TradeLink />;
    }
}

function TradeLink() {
    const searchInputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="tradeLinkContainer">
            <h2 className="profileHeader">TRADE LINK</h2>
            <div className="tradeLinkInfo">
                <div
                    className={`resultsSearch reviewInput ${isFocused ? "focused focusedTrade" : ""}`}
                    onClick={() => searchInputRef.current?.focus()}
                >
                    <LinkIcon />
                    <input
                        ref={searchInputRef}
                        className="resultsSearchInput"
                        placeholder="Your trade link"
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <button
                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (searchInputRef.current) {
                                searchInputRef.current.value = "";
                                searchInputRef.current.blur();
                                setIsFocused(false);
                            }
                        }}
                    >
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>
                <button className="tradeShowLinkBtn">Show link</button>
            </div>
            <div className="tradeLinkImgContainer">
                <Image
                    src={"/assets/img/tradeLink.png"}
                    width={1000}
                    height={1000}
                    alt="trade link"
                    className="tradeLinkImg"
                />
            </div>
        </div>
    );
}
function Notification() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="notificationContainer">
            <h2 className="profileHeader">NOTIFICATIONS</h2>
            {loading ? (
                Array.from({ length: 2 }).map((_, i) => (
                    <Skeleton key={i} className="notificationsSkeleton" />
                ))
            ) : (
                <>
                    <div className="notifications">
                        <div className="notificationsType">
                            <span>Unread</span>
                            <div className="notificationsTypeUnreadLine"></div>
                        </div>
                        {unreadMessages.map((n) => (
                            <div key={n.id} className="notificationMessageUnreadContainer">
                                <div className="notificationMessageContainer">
                                    <div className="notificationMessageMiniContainer">
                                        <h4 className="notificationMessageHeader">{n.title}</h4>
                                        <span>{n.date}</span>
                                    </div>
                                    <p className="notificationMessageText">{n.text}</p>
                                </div>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="12"
                                    height="13"
                                    viewBox="0 0 12 13"
                                    fill="none"
                                >
                                    <circle cx="6" cy="6.5" r="6" fill="#ED335C" />
                                </svg>
                            </div>
                        ))}
                    </div>
                    <div className="notifications">
                        <div className="notificationsType">
                            <span>Old</span>
                            <div className="notificationsTypeUnreadLine typeOldLine"></div>
                        </div>
                        {oldMessages.map((n) => (
                            <div
                                key={n.id}
                                className="notificationMessageUnreadContainer notificationMessageOldContainer"
                            >
                                <div className="notificationMessageContainer">
                                    <div className="notificationMessageMiniContainer">
                                        <h4 className="notificationMessageHeader">{n.title}</h4>
                                        <span>{n.date}</span>
                                    </div>
                                    <p className="notificationMessageText">{n.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
function Transaction() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="transactionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">TRANSACTION</h2>
                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <span>Month</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="leaderboardResults">
                <div className="leaderboardResultsStatsContainer transactionsMobileContainer">
                    <div className="leaderboardResultsNum">#</div>
                    <div className="leaderboardResultsStatsNames transactionsMobileMiniContainer">
                        <div className="leaderboardResultsStat transactionStatMobile">
                            ITEM NAME
                        </div>
                        <div className="leaderboardResultsStat transactionStatMobile transactionItemContainerMobile1">
                            PRICE
                        </div>
                        <div className="leaderboardResultsStat transactionStatMobile transactionItemContainerMobile2">
                            TIME
                        </div>
                    </div>
                </div>

                {loading
                    ? Array.from({ length: 12 }).map((_, i) => (
                          <Skeleton key={i} className="transactionSkeleton" />
                      ))
                    : transactionData.map((transaction) => (
                          <div
                              className="leaderboardResultsStatsContainer transactionMobile"
                              key={transaction.id}
                          >
                              <div className="leaderboardResultsNum">{transaction.id}</div>
                              <div className="leaderboardResultsStats transactionItem transactionMobile transactionsMobileMiniContainer">
                                  <div className="transactionItemContainer">
                                      <div className="transactionItemImgContainer">
                                          <Image
                                              src={"/assets/img/gems/gem-1.png"}
                                              width={100}
                                              height={100}
                                              alt="gem"
                                              className="transactionItemImg"
                                          />
                                          <Image
                                              src={"/assets/img/gems/gemBack.png"}
                                              width={100}
                                              height={100}
                                              alt="gem"
                                              className="transactionItemImgBack"
                                          />
                                      </div>
                                      <span className="transactionItemText">
                                          {transaction.itemPrice} Rises
                                      </span>
                                  </div>
                                  <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerMobile1">
                                      $ {transaction.price}
                                  </div>
                                  <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerMobile2">
                                      {transaction.time}
                                  </div>
                              </div>
                          </div>
                      ))}
            </div>
        </div>
    );
}
function Purchases({ isMobile }: { isMobile: boolean }) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="transactionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">Purchases</h2>
                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <span>Month</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
            {isMobile ? (
                loading ? (
                    Array.from({ length: 12 }).map((_, i) => (
                        <Skeleton key={i} className="transactionMobileSkeleton" />
                    ))
                ) : (
                    purchasesData.map((purchase) => (
                        <div className="purchaseContainerMobile" key={purchase.id}>
                            <div className="purchaseMobileItem">
                                <div className="transactionItemImgContainer purchaseItemImgContainer">
                                    <Image
                                        src={purchase.item.img}
                                        width={100}
                                        height={100}
                                        alt="item"
                                        className="transactionItemImg purchaseItemImg"
                                    />
                                </div>
                                <span className="transactionItemText">{purchase.item.name}</span>
                            </div>
                            <div className="purchaseMobileItemInfoContainer">
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Gamemode</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {purchase.gamemode}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Price</span>
                                    <div className="purchaseMobileItemInfoText">
                                        <div className="transactionItemImgContainer purchaseGemImgContainer purchaseGemImgContainerMobile">
                                            <Image
                                                src={"/assets/img/gems/gem-1.png"}
                                                width={100}
                                                height={100}
                                                alt="gem"
                                                className="transactionItemImg"
                                            />
                                            <Image
                                                src={"/assets/img/gems/gemBack.png"}
                                                width={100}
                                                height={100}
                                                alt="gem"
                                                className="transactionItemImgBack"
                                            />
                                        </div>
                                        <span>{purchase.price} </span>
                                    </div>
                                </div>
                            </div>
                            <div className="purchaseMobileItemInfoContainer">
                                <div className="transactionItemContainer transactionItemContainer2">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Recipient
                                        </span>
                                        <div className="baseUser purchaseUserMobile">
                                            <div className="baseUserPhoto">
                                                <Image
                                                    src={purchase.recipient.img}
                                                    width={32}
                                                    height={32}
                                                    alt={purchase.recipient.name}
                                                />
                                            </div>
                                            <span>{purchase.recipient.name}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">Buyer</span>
                                        <div className="baseUser purchaseUserMobile">
                                            <div className="baseUserPhoto">
                                                <Image
                                                    src={purchase.buyer.img}
                                                    width={32}
                                                    height={32}
                                                    alt={purchase.buyer.name}
                                                />
                                            </div>
                                            <span>{purchase.buyer.name}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="purchaseMobileItemInfoContainer">
                                <div className="transactionItemContainer transactionItemContainer2">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">Time</span>
                                        <span className="purchaseMobileItemInfoText">
                                            {purchase.time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )
            ) : (
                <>
                    <div className="leaderboardResults">
                        <div className="leaderboardResultsStatsContainer">
                            <div className="leaderboardResultsNum">#</div>
                            <div className="leaderboardResultsStatsNames">
                                <div className="leaderboardResultsStat purchaseResultsStat">
                                    PRODUCT
                                </div>
                                <div className="leaderboardResultsStat">GAMEMODE</div>
                                <div className="leaderboardResultsStat">PRICE</div>
                                <div className="leaderboardResultsStat">RECIPIENT</div>
                                <div className="leaderboardResultsStat">BUYER</div>
                                <div className="leaderboardResultsStat">TIME</div>
                            </div>
                        </div>
                        {loading
                            ? Array.from({ length: 12 }).map((_, i) => (
                                  <Skeleton key={i} className="transactionSkeleton" />
                              ))
                            : purchasesData.map((purchase) => (
                                  <div
                                      className="leaderboardResultsStatsContainer"
                                      key={purchase.id}
                                  >
                                      <div className="leaderboardResultsNum">{purchase.id}</div>
                                      <div className="leaderboardResultsStats purchaseItem">
                                          <div className="transactionItemContainer purchaseResultsStat">
                                              <div className="transactionItemImgContainer purchaseItemImgContainer">
                                                  <Image
                                                      src={purchase.item.img}
                                                      width={100}
                                                      height={100}
                                                      alt="item"
                                                      className="transactionItemImg purchaseItemImg"
                                                  />
                                              </div>
                                              <span className="transactionItemText">
                                                  {purchase.item.name}
                                              </span>
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {purchase.gamemode}
                                          </div>
                                          <div className="transactionItemContainer purchaseItemContainer">
                                              <div className="transactionItemImgContainer purchaseGemImgContainer">
                                                  <Image
                                                      src={"/assets/img/gems/gem-1.png"}
                                                      width={100}
                                                      height={100}
                                                      alt="gem"
                                                      className="transactionItemImg"
                                                  />
                                                  <Image
                                                      src={"/assets/img/gems/gemBack.png"}
                                                      width={100}
                                                      height={100}
                                                      alt="gem"
                                                      className="transactionItemImgBack"
                                                  />
                                              </div>
                                              <span className="transactionItemText">
                                                  {purchase.price}
                                              </span>
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              <div className="baseUser">
                                                  <div className="baseUserPhoto">
                                                      <Image
                                                          src={purchase.recipient.img}
                                                          width={32}
                                                          height={32}
                                                          alt={purchase.recipient.name}
                                                      />
                                                  </div>
                                                  <span>{purchase.recipient.name}</span>
                                              </div>
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              <div className="baseUser">
                                                  <div className="baseUserPhoto">
                                                      <Image
                                                          src={purchase.buyer.img}
                                                          width={32}
                                                          height={32}
                                                          alt={purchase.buyer.name}
                                                      />
                                                  </div>
                                                  <span>{purchase.buyer.name}</span>
                                              </div>
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {purchase.time}
                                          </div>
                                      </div>
                                  </div>
                              ))}
                    </div>
                </>
            )}
        </div>
    );
}
function Submission({ isMobile }: { isMobile: boolean }) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeBtn, setActiveBtn] = useState<string>("Job Application");
    const [applicationPopupOpen, setApplicationPopupOpen] = useState(false);
    const buttons = ["Job Application", "Staff Application"];
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="transactionContainer submissionContainer">
            <div className="transactionInfo transactionInfo2">
                <h2 className="profileHeader profileHeaderTransaction">APPLICATION SUBMISSIONS</h2>
                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <span>Month</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="submissionBtns">
                <div className="resultsSettingsType">
                    {buttons.map((btn) => (
                        <button
                            key={btn}
                            className={`resultsSettingsTypeBtn submissionBtnMobile ${activeBtn === btn ? "active" : ""}`}
                            onClick={() => setActiveBtn(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
            </div>
            {activeBtn === "Job Application" ? (
                isMobile ? (
                    loading ? (
                        Array.from({ length: 12 }).map((_, i) => (
                            <Skeleton key={i} className="transactionMobileSkeleton" />
                        ))
                    ) : (
                        jobApplicationData.map((application) => (
                            <div
                                className="purchaseContainerMobile submissionContainerMobile"
                                key={application.id}
                            >
                                <div className="purchaseMobileItemInfoContainer">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Job position
                                        </span>
                                        <span className="purchaseMobileItemInfoText">
                                            {application.jobPosition}
                                        </span>
                                    </div>
                                </div>
                                <div className="purchaseMobileItemInfoContainer">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Steam Account
                                        </span>
                                        <span className="purchaseMobileItemInfoText">
                                            {application.steamAccount}
                                        </span>
                                    </div>
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Discord Name/ID
                                        </span>
                                        <span className="purchaseMobileItemInfoText">
                                            {application.discordName}
                                        </span>
                                    </div>
                                </div>
                                <div className="purchaseMobileItemInfoContainer">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Experience/Portfolio
                                        </span>
                                        <span className="purchaseMobileItemInfoText purchaseMobileItemInfoTextSlice">
                                            {application.experience}
                                        </span>
                                    </div>
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">
                                            Availability
                                        </span>
                                        <span className="purchaseMobileItemInfoText">
                                            {application.availability}
                                        </span>
                                    </div>
                                </div>
                                <div className="purchaseMobileItemInfoContainer">
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">Status</span>
                                        <span className="purchaseMobileItemInfoText submissionStatusRejected">
                                            {application.status}
                                        </span>
                                    </div>
                                    <div className="purchaseMobileItemInfo">
                                        <span className="purchaseMobileItemInfoHeader">Time</span>
                                        <span className="purchaseMobileItemInfoText">
                                            {application.time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )
                ) : (
                    <div className="leaderboardResults">
                        <div className="leaderboardResultsStatsContainer">
                            <div className="leaderboardResultsNum">#</div>
                            <div className="leaderboardResultsStatsNames">
                                <div className="leaderboardResultsStat">JOB POSITION</div>
                                <div className="leaderboardResultsStat">STEAM ACCOUNT</div>
                                <div className="leaderboardResultsStat">DISCORD NAME/ID</div>
                                <div className="leaderboardResultsStat">EXPERIENCE</div>
                                <div className="leaderboardResultsStat">AVAILABILITY</div>
                                <div className="leaderboardResultsStat">STATUS</div>
                                <div className="leaderboardResultsStat">TIME</div>
                            </div>
                        </div>

                        {loading
                            ? Array.from({ length: 12 }).map((_, i) => (
                                  <Skeleton key={i} className="transactionSkeleton" />
                              ))
                            : jobApplicationData.map((application) => (
                                  <div
                                      className="leaderboardResultsStatsContainer"
                                      key={application.id}
                                  >
                                      <div className="leaderboardResultsNum">{application.id}</div>
                                      <div className="leaderboardResultsStats">
                                          <div className="transactionItemContainer">
                                              {application.jobPosition}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {application.steamAccount}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {application.discordName}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerSlice">
                                              {application.experience}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {application.availability}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2 submissionStatusRejected">
                                              {application.status}
                                          </div>
                                          <div className="transactionItemContainer transactionItemContainer2">
                                              {application.time}
                                          </div>
                                      </div>
                                  </div>
                              ))}
                    </div>
                )
            ) : isMobile ? (
                loading ? (
                    Array.from({ length: 12 }).map((_, i) => (
                        <Skeleton key={i} className="transactionMobileSkeleton" />
                    ))
                ) : (
                    jobApplicationData.map((application) => (
                        <div
                            className="purchaseContainerMobile submissionContainerMobile"
                            key={application.id}
                        >
                            <div className="purchaseMobileItemInfoContainer">
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">
                                        Job position
                                    </span>
                                    <span className="purchaseMobileItemInfoText">
                                        {application.jobPosition}
                                    </span>
                                </div>
                            </div>
                            <div className="purchaseMobileItemInfoContainer">
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Status</span>
                                    <span className="purchaseMobileItemInfoText submissionStatusRejected">
                                        {application.status}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Time</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {application.time}
                                    </span>
                                </div>
                            </div>
                            <button
                                className="submissionLink submissionLinkMobile"
                                onClick={() => setApplicationPopupOpen(true)}
                            >
                                <SliderArrowIcon className="baseIconSize" />
                            </button>
                        </div>
                    ))
                )
            ) : (
                <div className="leaderboardResults">
                    <div className="leaderboardResultsStatsContainer">
                        <div className="leaderboardResultsNum">#</div>
                        <div className="leaderboardResultsStatsNames">
                            <div className="leaderboardResultsStat">APPLICATION</div>
                            <div className="leaderboardResultsStat">STATUS</div>
                            <div className="leaderboardResultsStat">TIME</div>
                            <button
                                className="submissionLink submissionLinkHide"
                                onClick={() => setApplicationPopupOpen(true)}
                            >
                                <SliderArrowIcon className="baseIconSize" />
                            </button>
                        </div>
                    </div>

                    {loading
                        ? Array.from({ length: 12 }).map((_, i) => (
                              <Skeleton key={i} className="transactionSkeleton" />
                          ))
                        : staffApplicationData.map((application) => (
                              <div
                                  className="leaderboardResultsStatsContainer"
                                  key={application.id}
                              >
                                  <div className="leaderboardResultsNum">{application.id}</div>
                                  <div className="leaderboardResultsStats">
                                      <div className="transactionItemContainer">
                                          Application #{application.number}
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2 submissionStatusRejected">
                                          {application.status}
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2">
                                          {application.time}
                                      </div>
                                      <button
                                          className="submissionLink"
                                          onClick={() => setApplicationPopupOpen(true)}
                                      >
                                          <SliderArrowIcon className="baseIconSize" />
                                      </button>
                                  </div>
                              </div>
                          ))}
                </div>
            )}

            <ApplicationPopup
                popupOpen={applicationPopupOpen}
                onClose={() => setApplicationPopupOpen(false)}
            />
        </div>
    );
}
function Subscriptions() {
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
function Sessions({ isMobile }: { isMobile: boolean }) {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

    return (
        <div className="sessionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">SESSIONS</h2>
            </div>
            <div className="leaderboardResults">
                <div className="leaderboardResultsStatsContainer sessionMobile">
                    <div className="leaderboardResultsNum">#</div>
                    <div className="leaderboardResultsStatsNames sessionsResultsStatsNames">
                        <div className="leaderboardResultsStat">DEVICE</div>
                        <div className="leaderboardResultsStat">BROWSER:</div>
                        <div className="leaderboardResultsStat">LOCATION:</div>
                        <div className="leaderboardResultsStat">LAST ACTIVE:</div>
                    </div>
                </div>
                <div className="currentSession">Current session</div>
                {sessionsData.map((session) =>
                    isMobile ? (
                        loading ? (
                            Array.from({ length: 12 }).map((_, i) => (
                                <Skeleton key={i} className="transactionMobileSkeleton" />
                            ))
                        ) : (
                            <div
                                key={session.id}
                                className={`leaderboardResultsStats sessionItem ${session.current === true ? "sessionItemCurrent" : ""}`}
                            >
                                <div className="transactionItemContainer">
                                    <div className="sessionItemImg">{session.device.img}</div>
                                    <div className="sessionItemContentDevice">
                                        <span className="sessionItemDevice">
                                            {session.device.os}
                                        </span>
                                        <span className="sessionItemIp">{session.device.ip}</span>
                                    </div>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Browser</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.browser}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Location:</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.location}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">
                                        Last active:
                                    </span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.lastActive}
                                    </span>
                                </div>
                                {session.current === true ? (
                                    ""
                                ) : (
                                    <button
                                        className="sessionTerminateBtn"
                                        onClick={() =>
                                            openPopup(`Are you sure you want to end this sessions?`)
                                        }
                                    >
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                )}
                            </div>
                        )
                    ) : loading ? (
                        Array.from({ length: 1 }).map((_, i) => (
                            <Skeleton key={i} className="transactionSkeleton" />
                        ))
                    ) : (
                        <div className="leaderboardResultsStatsContainer" key={session.id}>
                            <div className="leaderboardResultsNum sessionMobile">{session.id}</div>

                            <div
                                className={`leaderboardResultsStats sessionItem ${session.current === true ? "sessionItemCurrent" : ""}`}
                            >
                                <div className="transactionItemContainer">
                                    <div className="sessionItemImg">{session.device.img}</div>
                                    <div className="sessionItemContentDevice">
                                        <span className="sessionItemDevice">
                                            {session.device.os}
                                        </span>
                                        <span className="sessionItemIp">{session.device.ip}</span>
                                    </div>
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.browser}
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.location}
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.lastActive}
                                </div>
                                {session.current === true ? (
                                    <button className="sessionTerminateBtnEmpty">
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                ) : (
                                    <button
                                        className="sessionTerminateBtn"
                                        onClick={() =>
                                            openPopup(`Are you sure you want to end this sessions?`)
                                        }
                                    >
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ),
                )}
                <button
                    className="sessionTerminateAllBtn"
                    onClick={() => openPopup(`Are you sure you want to end all sessions?`)}
                >
                    <TerminateIcon className="baseIconSize" />
                    <span>Terminate all sessions</span>
                </button>
            </div>
            <Confirm text={popupText} popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </div>
    );
}
function MyBases() {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };
    return (
        <div className="myBasesContainer">
            <h2 className="profileHeader profileHeaderPd">MY BASES</h2>
            <div className="resultsBaseContainer myBases">
                {loading
                    ? Array.from({ length: 6 }).map((_, i) => (
                          <Skeleton key={i} className="baseSimilarSkeleton" />
                      ))
                    : bases.map((base, idx) => (
                          <Base
                              key={idx}
                              href={base.href}
                              imageSrc={base.imageSrc}
                              materials={base.materials}
                              tags={base.tags}
                              name={base.name}
                              userPhoto={base.userPhoto}
                              userName={base.userName}
                              timeAgo={base.timeAgo}
                              isMy={base.isMy}
                              onDelete={() =>
                                  openPopup(`Are you sure you want to Delete this base?`)
                              }
                          />
                      ))}
            </div>

            <Confirm text={popupText} popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </div>
    );
}

// TODO: очень много строк кода, нужно оптимизировать
