import type {
    Dispatch,
    HTMLAttributeAnchorTarget,
    ReactNode,
    RefObject,
    SetStateAction,
} from "react";

import type { SliderConfigId } from "@/constants/filter-browser";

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
    isMobile: boolean;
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

export type HeaderNavigationProps = {
    isMobile: boolean;
    mobileMenuOpen: boolean;
    isActive: (href: string) => boolean;
    openDropdown: string | null;
    onToggleDropdown: (name: string | null) => void;
    openMobileDropdown: string | null;
    setOpenMobileDropdown: Dispatch<SetStateAction<string | null>>;
    onOpenJobApplication: () => void;
    onOpenStaffApplication: () => void;
    onCloseMobileMenu: () => void;
};

export type HeaderProfileProps = {
    isLogin: boolean;
    loading: boolean;
    openDropdown: string | null;
    onToggleDropdown: (name: string | null) => void;
    onLogin: () => void;
    onCloseDropdown: () => void;
    onOpenLogoutConfirm: (text: string) => void;
};

export type HeaderApplicationPopupsProps = {
    jobApplicationOpen: boolean;
    onCloseJobApplication: () => void;
    staffApplicationOpen: boolean;
    onCloseStaffApplication: () => void;
    confirmOpen: boolean;
    confirmText: string;
    onCloseConfirm: () => void;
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

export type ServerStoreFilterBlockProps = {
    className?: string;
    title: string;
    options: string[];
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    selectedCategory: string | null;
    setSelectedCategory: (cat: string) => void;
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
