"use client";

import { usePathname } from "next/navigation";

import Preloader from "@/components/app/landing/preloader";

export default function PreloaderGate() {
    const pathname = usePathname();
    return pathname === "/" ? <Preloader /> : null;
}
