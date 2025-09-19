import type { HeaderLogoProps } from "./../types";
import Image from "next/image";
import Link from "next/link";

import LogoIcon from "~/logo";
import MenuIcon from "~/menu";

export function HeaderLogo({ mobileMenuOpen, onToggleMobileMenu }: HeaderLogoProps) {
    return (
        <>
            <Link href="/" className="logo">
                <Image
                    width={200}
                    height={200}
                    src="/assets/img/logo.png"
                    alt="logo"
                    className="logoRustRiseSize"
                />
            </Link>

            <div className="headerContentLeftMobile">
                <button
                    className="headerContentMobileMenu"
                    onClick={onToggleMobileMenu}
                    aria-expanded={mobileMenuOpen}
                >
                    <MenuIcon />
                </button>
                <Link href="/">
                    <LogoIcon className="logoMobileIcon" />
                </Link>
            </div>
        </>
    );
}
