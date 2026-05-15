export type PageStatus = "Current" | "Test" | "Draft" | "Archived";

export type PageVersion = {
  title: string;
  slug: string;
  status: PageStatus;
  description: string;
};

export type EmptyPageGroup = {
  title: string;
  description: string;
};

export type PageGroup = {
  title: string;
  pages: PageVersion[];
  emptyState?: EmptyPageGroup;
};

/**
 * Admin Directory source of truth.
 *
 * Future page variants should only be added here when explicitly requested,
 * for example "Create Grow 1 and add it to the Grow section."
 */
export const pageDirectory: PageGroup[] = [
  {
    title: "Homepage",
    pages: [
      {
        title: "Homepage",
        slug: "/",
        status: "Current",
        description: "Current live homepage",
      },
      {
        title: "Home 1",
        slug: "/home1",
        status: "Test",
        description: "Homepage variation 1",
      },
      {
        title: "Home 2",
        slug: "/home2",
        status: "Test",
        description: "Homepage variation 2 with high-end GSAP atmosphere movement",
      },
      {
        title: "Home 3",
        slug: "/home3",
        status: "Test",
        description: "Homepage variation 3",
      },
    ],
  },
  {
    title: "Build Pages",
    pages: [],
    emptyState: {
      title: "No Build page variants yet",
      description:
        "Build page variations will appear here when explicitly created and saved to the Build admin directory.",
    },
  },
  {
    title: "Grow Pages",
    pages: [],
    emptyState: {
      title: "No Grow page variants yet",
      description:
        "Grow page variations will appear here when explicitly created and saved to the Grow admin directory.",
    },
  },
];
