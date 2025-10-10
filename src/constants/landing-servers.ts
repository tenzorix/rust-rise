import type {
    LandingServerBigCard,
    LandingServerSmallCard,
    LandingServerSmallCardGroup,
} from "../components/app/types";

const CARD_DESCRIPTION =
    "visualizations will be created at the request of the client, based on the concepts of the servers.";

const SMALL_CARDS: readonly LandingServerSmallCard[] = [
    { className: "landingServersSmallCard landingServersSmallCard1", name: "Training Grounds" },
    { className: "landingServersSmallCard landingServersSmallCard2", name: "Training Grounds" },
    { className: "landingServersSmallCard landingServersSmallCard3", name: "Training Grounds" },
    { className: "landingServersSmallCard landingServersSmallCard4", name: "Training Grounds" },
];

export const LANDING_SERVER_BIG_CARDS: readonly LandingServerBigCard[] = [
    {
        containerClassName: "landingServersBigCardContainer",
        cardClassName: "landingServersBigCard",
        name: "Training Grounds",
        description: CARD_DESCRIPTION,
    },
    {
        containerClassName: "landingServersBigCardContainer",
        cardClassName: "landingServersBigCard2",
        name: "Training Grounds",
        description: CARD_DESCRIPTION,
    },
];

export const LANDING_SERVER_SMALL_CARD_GROUPS: readonly LandingServerSmallCardGroup[] = [
    {
        containerClassName: "landingServersSmallCardContainer",
        cards: SMALL_CARDS.slice(0, 2),
    },
    {
        containerClassName: "landingServersSmallCardContainer2",
        cards: SMALL_CARDS.slice(2),
    },
];
