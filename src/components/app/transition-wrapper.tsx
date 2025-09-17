"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function AnimationWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1] || "root";

    const variants = {
        hidden: { opacity: 0 },
        enter: { opacity: 1 },
        exit: { opacity: 0 },
    };

    return (
        <motion.div
            key={lastSegment}
            variants={variants}
            initial="hidden"
            animate="enter"
            exit="exit"
            transition={{ type: "linear", duration: 0.5 }}
            style={{ width: "100%", height: "100%" }}
        >
            {children}
        </motion.div>
    );
}
