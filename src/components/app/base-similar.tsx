import Base from "./base";

export default function BaseSimilar() {
    return (
        <div className="baseSimilar">
            <h1 className="baseSimilarHeader">Similar Bases</h1>
            <div className="basesSimilarContainer">
                {bases.map((base, idx) => (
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
                    />
                ))}
            </div>
        </div>
    );
}

const bases = Array.from({ length: 5 }, () => ({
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
}));
