function Skeleton({ className, ...props }: { className: string }) {
    return <div data-slot="skeleton" className={`skeleton animatePulse ${className}`} {...props} />;
}

export { Skeleton };
