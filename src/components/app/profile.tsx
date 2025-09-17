"use client";

import { useEffect, useRef, useState } from "react";

import Base from "./base";
import { Skeleton } from "./skeleton";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import AndroidIcon from "~/android";
import ArrowDownIcon from "~/arrowDown";
import BaseIcon from "~/base";
import CloseIcon from "~/close";
import DiscordIcon from "~/discord";
import DiscordGroupIcon from "~/discordGroup";
import DoneIcon from "~/done";
import GroupIcon from "~/group";
import LinkIcon from "~/link";
import LockItem from "~/lock";
import LogoIcon from "~/logo";
import LogoGradientIcon from "~/logoGradient";
import LogoutIcon from "~/logout";
import MacosIcon from "~/macos";
import NotificationIcon from "~/notification";
import PurchasesIcon from "~/purchases";
import RustIcon from "~/rust";
import SessionsIcon from "~/sessions";
import SliderArrowIcon from "~/slider-arrow";
import SteamIcon from "~/steam";
import SubmissionIcon from "~/submission";
import SubscriptionsIcon from "~/subscriptions";
import SwordsIcon from "~/swords";
import TerminateIcon from "~/terminate";
import TransactionIcon from "~/transaction";
import TrophyIcon from "~/trophy";
import VerifiedIcon from "~/verified";
import WindowsIcon from "~/windows";

export default function Profile() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const tab = searchParams.get("tab");

    const [activeTab, setActiveTab] = useState<string>((tab as string) || "trade");
    const [verifiedPopupOpen, setVerifiedPopupOpen] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [isMobile, setIsMobile] = useState(false);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

    useEffect(() => {
        if (tab && tab !== activeTab) {
            setActiveTab(tab as string);
        }
    }, [tab]);

    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="profile">
            <div className="profileNav">
                <div className="profileNavInfoContainer">
                    <div className="profileNavInfo">
                        <div className="profileImgContainer">
                            <Image
                                src={"/assets/img/base.png"}
                                width={200}
                                height={200}
                                className="profileImg"
                                alt="user"
                            />
                        </div>
                        <div className="profileNavContentContainer">
                            <div className="profileNavContent">
                                <span className="profileNavContentName">Hanks342</span>
                                <VerifiedIcon />
                                <SteamIcon className="baseIconSize" />
                                <div className="leaderboardResultsPrimeCard">
                                    <LogoIcon />
                                    <span>PRIME</span>
                                </div>
                            </div>
                            <span className="profileId">76561198336383471</span>
                        </div>
                    </div>
                    <div className="profileNavInfoBorder"></div>
                </div>

                <nav className="profileNavList">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                router.push(`/profile?tab=${tab.id}`);
                            }}
                            className={`profileNavListItem ${
                                activeTab === tab.id ? "profileNavListItemActive" : ""
                            }`}
                        >
                            {tab.icon}
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </nav>
                {isMobile ? (
                    ""
                ) : (
                    <div className="profileDownBtnsContainer">
                        <div className="profileNavInfoBorder profileDownBtnsBorder"></div>

                        <div className="profileDownBtns">
                            <button
                                className="profileDownVerificationBtn"
                                onClick={() => setVerifiedPopupOpen(true)}
                            >
                                <VerifiedIcon />
                                <span>Pass verification</span>
                            </button>
                            <button
                                className="profileDownVerificationBtn profileDownLogOutBtn"
                                onClick={() =>
                                    openPopup(`Are you sure you want to log out of your account?`)
                                }
                            >
                                <LogoutIcon />
                                <span>Log Out</span>
                            </button>
                        </div>
                    </div>
                )}
                <VerifiedPopup
                    popupOpen={verifiedPopupOpen}
                    onClose={() => setVerifiedPopupOpen(false)}
                />
                <Confirm
                    text={popupText}
                    popupOpen={popupOpen}
                    onClose={() => setPopupOpen(false)}
                />
            </div>
            {activeTab === "trade" ? <TradeLink /> : ""}
            {activeTab === "notification" ? <Notification /> : ""}
            {activeTab === "transaction" ? <Transaction /> : ""}
            {activeTab === "purchases" ? <Purchases isMobile={isMobile} /> : ""}
            {activeTab === "submission" ? <Submission isMobile={isMobile} /> : ""}
            {activeTab === "subscriptions" ? <Subscriptions /> : ""}
            {activeTab === "sessions" ? <Sessions isMobile={isMobile} /> : ""}
            {activeTab === "bases" ? <MyBases /> : ""}
        </div>
    );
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
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="8"
                            height="8"
                            viewBox="0 0 8 8"
                            fill="none"
                        >
                            <path
                                d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                                                            M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            />
                        </svg>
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
function Confirm({
    text,
    popupOpen,
    onClose,
}: {
    text: string;
    popupOpen: boolean;
    onClose: () => void;
}) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="confirmPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <p>{text}</p>
                <div className="confirmPopupBtns">
                    <button className="confirmPopupBtn">
                        <TerminateIcon className="confirmPopupBtnIcon" />
                        <span className="confirmPopupBtnText">Cancel</span>
                    </button>
                    <button className="confirmPopupBtn">Terminate</button>
                </div>
            </div>
        </div>
    );
}
function VerifiedPopup({ popupOpen, onClose }: { popupOpen: boolean; onClose: () => void }) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="verifiedPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <p>BECOME VERIFIED</p>
                <div className="verifiedPopupContainer">
                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">01</span>
                        <div className="subscriptionCondition subscriptionConditionDone">
                            <SteamIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Log in via Steam
                                </span>
                            </div>
                            <DoneIcon />
                        </div>
                    </div>

                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">02</span>
                        <div className="subscriptionCondition">
                            <GroupIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Join our Steam group
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>

                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">03</span>
                        <div className="subscriptionCondition">
                            <DiscordIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Link your Discord account
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>

                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">04</span>
                        <div className="subscriptionCondition">
                            <DiscordGroupIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Join our Discord server
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
function ApplicationPopup({ popupOpen, onClose }: { popupOpen: boolean; onClose: () => void }) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="applicationPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Application #1</span>
                    <span className="applicationPopupInfoText">Rejected</span>
                </div>
                {applicationData.map((item, index) => (
                    <div key={index} className="applicationPopupContent">
                        <span className="applicationPopupContentHeader">{item.question}</span>
                        <span className="applicationPopupContentText">{item.answer}</span>
                    </div>
                ))}
                <button className="applicationPopupBtn" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}

interface NotificationType {
    id: number;
    title: string;
    date: string;
    text: string;
    isUnread: boolean;
}

const unreadMessages: NotificationType[] = [
    {
        id: 1,
        title: "Trainings Grounds",
        date: "12.11.2025 23:54",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: true,
    },
    {
        id: 2,
        title: "Arena Event",
        date: "13.11.2025 15:21",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each seasonIncluding many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: true,
    },
];
const oldMessages: NotificationType[] = [
    {
        id: 3,
        title: "Weekly Update",
        date: "01.11.2025 20:00",
        text: "This server has everything to improve your PvP gameplay.",
        isUnread: false,
    },
    {
        id: 4,
        title: "Monthly Update",
        date: "01.11.2025 20:00",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: false,
    },
];
const tabs = [
    { id: "trade", label: "Trade link", icon: <LinkIcon /> },
    { id: "notification", label: "Notification", icon: <NotificationIcon /> },
    { id: "transaction", label: "Transaction", icon: <TransactionIcon /> },
    { id: "purchases", label: "Purchases", icon: <PurchasesIcon /> },
    { id: "submission", label: "Application Submissions", icon: <SubmissionIcon /> },
    { id: "subscriptions", label: "Subscriptions", icon: <SubscriptionsIcon /> },
    { id: "sessions", label: "Sessions", icon: <SessionsIcon /> },
    { id: "bases", label: "My bases", icon: <BaseIcon /> },
];
const transactionData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    itemPrice: 25,
    price: 35,
    time: "12.11.2025 23:54",
}));
const purchasesData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    item: {
        img: "/assets/img/items/item-2.png",
        name: "Lovesmith Pants",
    },
    gamemode: "Trainings Grounds",
    price: 25,
    recipient: {
        img: "/assets/img/base.png",
        name: "Hanks342",
    },
    buyer: {
        img: "/assets/img/base.png",
        name: "Tom365",
    },
    time: "12.11.2025 23:54",
}));
const jobApplicationData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    jobPosition: "Support",
    steamAccount: "Hanks342",
    discordName: "Hanks342",
    experience: `https://www.example.com/`,
    availability: "5/2",
    status: "Rejected",
    time: "12.11.2025 23:54",
}));
const staffApplicationData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    number: 1,
    status: "Rejected",
    time: "12.11.2025 23:54",
}));
const sessionsData = [
    {
        id: 1,
        device: {
            img: <WindowsIcon />,
            os: "Windows",
            ip: "34.255.222.333",
        },
        browser: "Chrome Browser 120.0.0",
        location: "France, Paris",
        lastActive: "2025-01-22 09:14:01",
        current: true,
    },
    {
        id: 2,
        device: {
            img: <MacosIcon />,
            os: "macOS",
            ip: "77.123.45.67",
        },
        browser: "Safari 17.2",
        location: "USA, New York",
        lastActive: "2025-02-10 15:42:33",
        current: false,
    },
    {
        id: 3,
        device: {
            img: <AndroidIcon />,
            os: "Android",
            ip: "192.168.1.45",
        },
        browser: "Chrome Mobile 119.0",
        location: "Thailand, Bangkok",
        lastActive: "2025-03-05 07:55:12",
        current: false,
    },
];
const bases = Array.from({ length: 32 }, () => ({
    href: "/base-browser/base",
    imageSrc: "/assets/img/base.png",
    materials: [
        { src: "/assets/img/materials/metal.png", amount: "120K" },
        { src: "/assets/img/materials/high-metal.png", amount: "120K" },
        { src: "/assets/img/materials/stones.png", amount: "120K" },
    ],
    tags: ["Duo", "Solo", "Farm"],
    name: "Metal Fragments",
    userPhoto: "/assets/img/base.png",
    userName: "Hanks342",
    timeAgo: "2 days ago",
    isMy: true,
}));
const applicationData = [
    {
        question: "What's your Steam Account?",
        answer: "https://www.example.com/",
    },
    {
        question: "Do you have any alt accounts? If so link them bellow",
        answer: "----",
    },
    {
        question: "What's your Discord Name/ID",
        answer: "Hanks342",
    },
    {
        question: "What's your Age?",
        answer: "25 years, 20.10.1999",
    },
    {
        question: "What's your Email?",
        answer: "dakacrigeuvu-8105@yopmail.com",
    },
    {
        question: "Where are you from? (Country and Time Zone)",
        answer: "UTC -4",
    },
    {
        question: "What can you bring to the team at RUSTRISE.GG?",
        answer: "It was a scrape that he hardly noticed. Sure, there was a bit of blood but it was minor compared to most of the other cuts and bruises he acquired on his adventures. There was no way he could know that the rock that produced the cut had alien genetic material on it that was now racing through his bloodstream. He felt perfectly normal and continued his adventure with no knowledge of what was about to happen to him.",
    },
    {
        question: "What server would you like to be staff on?",
        answer: "Trainings Grounds",
    },
    {
        question:
            "Do you currently have a position at another rust server/organisation? If yes, please state them below with your role title.",
        answer: "It was a scrape that he hardly noticed.",
    },
    {
        question:
            "Do you have previous experience with moderating or administrating? If yes, explain...",
        answer: "No",
    },
    {
        question: "Why do you want to join the team at RUSTRISE.GG?",
        answer: "It was a scrape that he hardly noticed. Sure, there was a bit of blood but it was minor compared to most of the other cuts and bruises he acquired on his adventures. There was no way he could know that the rock that produced the cut had alien genetic material on it that was now racing through his bloodstream. He felt perfectly normal and continued his adventure with no knowledge of what was about to happen to him.",
    },
];
