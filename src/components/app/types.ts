import type {
    Dispatch,
    HTMLAttributeAnchorTarget,
    ReactNode,
    RefObject,
    SetStateAction,
} from "react";

import type { ItemType } from "@/store/use-trade-store";

import type { SliderConfigId } from "@/constants/filter-browser";
import type { TradeMobileTab } from "@/constants/trade";

export type BaseMaterial = {
    src: string;
    amount: string;
};

export type BaseProps = {
    href: string;
    imageSrc: string;
    materials: BaseMaterial[];
    tags: string[];
    name: string;
    userPhoto: string;
    userName: string;
    timeAgo: string;
    isMy?: boolean;
    onDelete?: () => void;
    isFavorite?: boolean;
    onFavoriteToggle?: () => void;
};

export type BaseBrowserItem = BaseProps & {
    id: string;
};

export type BaseGridProps = {
    bases: BaseBrowserItem[];
    filteredBases: BaseBrowserItem[];
    loading: boolean;
    favoriteBaseIds: Set<string>;
    onFavoriteToggle: (id: string) => void;
};

export type SearchFiltersProps = {
    buttons: string[];
    activeButton: string;
    tagsOpen: boolean;
    onToggleTags: () => void;
    onSelectButton: (button: string) => void;
    onSelectFavorite: () => void;
    onSelectMyBuilds: () => void;
    onOpenPublish: () => void;
    searchTerm: string;
    onSearchTermChange: (value: string) => void;
};

export type PublishModalProps = {
    popupOpen: boolean;
    onClose: () => void;
};

export type ScheduleHeaderProps = {
    title: string;
};

export type ScheduleDataItem = {
    date: string;
    week: string;
};

export type ScheduleCalendarEvent = {
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    width: number;
    height: number;
};

export type ScheduleCalendarDay = {
    hasEvent?: boolean;
    event?: ScheduleCalendarEvent;
};

export type ScheduleCalendarRow = {
    time: string;
    days: ScheduleCalendarDay[];
};

export type ScheduleFiltersProps = {
    isOpen: boolean;
    onToggleDropdown: () => void;
    loading: boolean;
    scheduleData: ScheduleDataItem[];
    activeIndex: number;
    onSlideChange: (index: number) => void;
    prevElRef: RefObject<HTMLButtonElement>;
    nextElRef: RefObject<HTMLButtonElement>;
};

export type ScheduleTimeSliderProps = {
    loading: boolean;
    scheduleData: ScheduleDataItem[];
    activeIndex: number;
    onSlideChange: (index: number) => void;
};

export type ScheduleCalendarProps = {
    loading: boolean;
};

export type ScheduleTimeCardsProps = {
    loading: boolean;
    scheduleData: ScheduleDataItem[];
    activeIndex: number;
    onSlideChange: (index: number) => void;
    prevElRef: RefObject<HTMLButtonElement>;
    nextElRef: RefObject<HTMLButtonElement>;
};

export type BaseInfoMaterial = {
    name: string;
    imgSrc: string;
    quantity: string;
};

export type ReviewItem = {
    userName: string;
    userPhoto: string;
    rating: number;
    text: string;
};

export type ReviewsSectionProps = {
    reviews: ReviewItem[];
    loading: boolean;
    title?: string;
};

export type RatingStarButtonProps = {
    starIndex: number;
    isFilled: boolean;
    isSelected: boolean;
    onSelect: (value: number) => void;
    onHoverUpdate: (value: number) => void;
    onHoverReset: () => void;
    onNavigate: (value: number, direction: "next" | "prev") => number;
};

export type LandingReviewColumn = {
    key: string;
    className: string;
    reviewsCount: number;
    includeInteract?: boolean;
};

export type LandingServerBigCard = {
    containerClassName: string;
    cardClassName: string;
    name: string;
    description: string;
};

export type LandingServerSmallCard = {
    className: string;
    name: string;
};

export type LandingServerSmallCardGroup = {
    containerClassName: string;
    cards: LandingServerSmallCard[];
};

export type MainLinkConfig = {
    href: string;
    icon: ReactNode;
    className: string;
    label?: string;
    target?: HTMLAttributeAnchorTarget;
};

export type MainBackgroundImageConfig = {
    src: string;
    width: number;
    height: number;
    className: string;
    alt: string;
};

export type MainCardImageConfig = {
    key: string;
    wrapperClassName: string;
    src: string;
    width: number;
    height: number;
    alt: string;
    imageClassName?: string;
};

export type MainTradeChoiceConfig = {
    key: "my" | "rise";
    title: string;
    className: string;
};

export type MainTradeItems = {
    readonly my: readonly TradeItemProps[];
    readonly rise: readonly TradeItemProps[];
};

export type MainConstants = {
    readonly links: readonly MainLinkConfig[];
    readonly backgroundBirds: readonly MainBackgroundImageConfig[];
    readonly backgroundEffects: readonly MainBackgroundImageConfig[];
    readonly backgroundRockets: readonly MainBackgroundImageConfig[];
    readonly cardImages: readonly MainCardImageConfig[];
    readonly tradeChoices: readonly MainTradeChoiceConfig[];
    readonly tradeItems: MainTradeItems;
};

export type PlayToEarnImageConfig = {
    src: string;
    width: number;
    height: number;
    alt: string;
    className: string;
};

export type PlayToEarnResponsiveImageConfig = {
    desktopSrc: string;
    mobileSrc: string;
    width: number;
    height: number;
    alt: string;
    className: string;
};

export type FilterBrowserSliderFilterProps = {
    id: string;
    name: string;
    imgSrc: string;
    maxLimit?: number;
    minGap?: number;
    openIds: string[];
    setOpenIds: Dispatch<SetStateAction<string[]>>;
    minValue: number;
    maxValue: number;
    setValues: (min: number, max: number) => void;
};

export type FilterSliderRange = { min: number; max: number };
export type FilterSliderState = Record<SliderConfigId, FilterSliderRange>;

export type FilterTagsProps = {
    isOpen: boolean;
    onToggle: () => void;
    tags: string[];
    activeTags: string[];
    onToggleTag: (tag: string) => void;
    onResetTags: () => void;
};

export type FilterSlidersProps = {
    sliders: FilterSliderState;
    openIds: string[];
    setOpenIds: Dispatch<SetStateAction<string[]>>;
    onSliderChange: (id: SliderConfigId, min: number, max: number) => void;
    onReset: () => void;
};

export type HeaderLogoProps = {
    mobileMenuOpen: boolean;
    onToggleMobileMenu: () => void;
};

export type HeaderDropdownControls = {
    open: string | null;
    toggle: (name: string | null) => void;
    close: () => void;
};

export type HeaderMobileDropdownControls = {
    open: string | null;
    toggle: (name: string) => void;
    reset: () => void;
};

export type HeaderNavigationConfig = {
    device: {
        isMobile: boolean;
        menuOpen: boolean;
    };
    dropdown: {
        desktop: HeaderDropdownControls;
        mobile: HeaderMobileDropdownControls;
    };
    actions: {
        isActive: (href: string) => boolean;
        openJobApplication: () => void;
        openStaffApplication: () => void;
        closeMobileMenu: () => void;
    };
};

export type HeaderNavigationProps = {
    config: HeaderNavigationConfig;
};

export type HeaderProfileConfig = {
    isLogin: boolean;
    loading: boolean;
    onLogin: () => void;
    dropdown: HeaderDropdownControls;
    onOpenLogoutConfirm: (text: string) => void;
};

export type HeaderProfileProps = {
    config: HeaderProfileConfig;
};

export type ApplicationPopupState = {
    open: boolean;
    onClose: () => void;
};

export type ConfirmPopupState = ApplicationPopupState & {
    text: string;
};

export type HeaderApplicationPopupConfig = {
    job: ApplicationPopupState;
    staff: ApplicationPopupState;
    confirm: ConfirmPopupState;
};

export type HeaderApplicationPopupsProps = {
    popups: HeaderApplicationPopupConfig;
};

export type JobApplicationPopupProps = {
    popupOpen: boolean;
    onClose: () => void;
};

export type StaffApplicationPopupProps = {
    popupOpen: boolean;
    onClose: () => void;
};

export type ConfirmPopupProps = {
    text: string;
    popupOpen: boolean;
    onClose: () => void;
};

export type JobApplicationField = {
    label: string;
    placeholder: string;
};

export type StaffApplicationField = {
    label: string;
    placeholder: string;
};

export type ProfileTabsProps = {
    activeTab: string;
    isMobile: boolean;
};

export type HeaderPrimaryLink = {
    href: string;
    label: string;
    icon: ReactNode;
};

export type HeaderApplicationItem = {
    label: string;
    href: string;
    key: string;
};

export type HeaderLeaderboardItem = {
    label: string;
    tab: string;
};

export type HeaderNavigationConstants = {
    primaryLinks: HeaderPrimaryLink[];
    applicationItems: HeaderApplicationItem[];
    leaderboardItems: HeaderLeaderboardItem[];
};

export type FooterLinkItem = {
    label: string;
    href: string;
    key?: string;
};

export type FooterLeaderboardItem = {
    label: string;
    tab: string;
};

export type MainDownBackgroundImage = {
    src: string;
    className: string;
};

export type MainDownLink = {
    href: string;
    icon: ReactNode;
    className: string;
    label?: string;
    target?: HTMLAttributeAnchorTarget;
};

export type TradeFilterBlockProps = {
    className?: string;
    title: string;
    options: readonly string[];
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    selectedCategory: string | null;
    setSelectedCategory: (cat: string) => void;
};

export type TradeInventoryProps = {
    title: string;
    rise: boolean;
    isMobile?: boolean;
};

export type TradePickContainerMobileProps = {
    activeTab: TradeMobileTab;
    onSelectTab: (tab: TradeMobileTab) => void;
    selectedMy: ItemType[];
    selectedRise: ItemType[];
};

export type TradeItemProps = {
    id: string;
    imageSrc: string;
    price: string | number;
    name: string;
    color?: string;
    imgSize?: string;
};

export type TradeItemWithSide = TradeItemProps & {
    side: "my" | "rise";
};

export type SelectServerCardProps = {
    id: string;
    header: string;
    text: string;
    link: string;
};

export type ServerJoinProps = {
    id: string;
    currentPlayers: number;
    maxPlayers: number;
    flag: string;
    name: string;
};

export type ServerCardProps = {
    name: string;
    description: string;
    playersOnline: number;
    discordUrl: string;
    storeUrl: string;
    image: string;
    joins: ServerJoinProps[];
};

export type ProfileNotification = {
    id: number;
    title: string;
    date: string;
    text: string;
    isUnread: boolean;
};

export type Purchase = {
    id: number | string;
    item: { img: string; name: string };
    gamemode: string;
    price: number | string;
    recipient: { img: string; name: string };
    buyer: { img: string; name: string };
    time: string;
};

export type PurchasesTabProps = { isMobile: boolean };

export type SubmissionTabProps = {
    isMobile: boolean;
};

export type ServerStoreFilterSelection = {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    selectedCategory: string | null;
    setSelectedCategory: (cat: string) => void;
};

export type ServerStoreFilterBlockProps = {
    className?: string;
    title: string;
    options: string[];
    selection: ServerStoreFilterSelection;
};

export type ServerStoreItemProps = {
    id: string;
    imageSrc: string;
    price: string | number;
    name: string;
    color?: string;
    onClick?: () => void;
};

export type CreditsProduct = {
    id: string;
    img: string;
    how: number;
    price: number;
    more?: number;
};

export type LeaderboardPlayer = {
    id: number;
    img: string;
    name: string;
    stats: (string | number)[];
    isPrime: boolean;
};

export type LeaderboardTableProps = {
    headers: string[];
    currentPlayers: LeaderboardPlayer[];
    isMobile: boolean;
    loading: boolean;
};
