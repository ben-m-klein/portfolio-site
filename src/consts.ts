import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
    NAME: "Benjamin Klein",
    EMAIL: "benmklein@gmail.com",
    NUM_POSTS_ON_HOMEPAGE: 3,
    NUM_WORKS_ON_HOMEPAGE: 2,
    NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
    TITLE: "Home",
    DESCRIPTION:
        "Benjamin Klein — software engineer specializing in AI-integrated accessibility tools and full-stack development.",
};

export const ABOUT: Metadata = {
    TITLE: "About",
    DESCRIPTION: "About Benjamin Klein.",
};

export const BLOG: Metadata = {
    TITLE: "Papers",
    DESCRIPTION: "Research papers and technical writing.",
};

export const WORK: Metadata = {
    TITLE: "Work",
    DESCRIPTION: "Where I have worked and what I have done.",
};

export const SOCIALS: Socials = [
    {
        NAME: "linkedin",
        HREF: "https://linkedin.com/in/benmklein",
    },
];
