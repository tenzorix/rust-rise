import { ToastContainer } from "react-toastify";

import Header from "@/components/app/header";
import Preloader from "@/components/app/preloader";

import "public/shared/styles/globals.scss";
import "public/shared/styles/shared.css";
import "react-toastify/dist/ReactToastify.css";

const title = "";
const description = "";
const url = "";
const siteName = "";

export const metadata = {
    title: title,
    description: description,
    icons: {
        icon: "/favicon.svg",
    },
    openGraph: {
        images: "/SEO.png",
        title: title,
        description: description,
        url: url,
        siteName: siteName,
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
        images: ["/SEO.png"],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Header />
                <ToastContainer />
                <Preloader />
                {children}
            </body>
        </html>
    );
}
