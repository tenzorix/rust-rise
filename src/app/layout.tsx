import { ToastContainer } from "react-toastify";

import Header from "@/components/app/header/header";
import PreloaderGate from "@/components/app/landing/preloader-gate";
import AnimationWrapper from "@/components/app/transition-wrapper";

import "public/shared/styles/globals.scss";
import "public/shared/styles/shared.css";
import "react-toastify/dist/ReactToastify.css";

const title = "RUST RISE";
const description = "";
const url = "";
const siteName = "";

export const metadata = {
    title: title,
    description: description,
    icons: {
        icon: "/assets/img/favicon.png",
    },
    openGraph: {
        images: "/assets/img/seo.png",
        title: title,
        description: description,
        url: url,
        siteName: siteName,
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
        images: ["/assets/img/seo.png"],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Header />
                <ToastContainer toastClassName="toast" />
                <PreloaderGate />
                <AnimationWrapper>{children}</AnimationWrapper>
                <ToastContainer />
            </body>
        </html>
    );
}
