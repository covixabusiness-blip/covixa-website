import { NavigationMenu } from "@/types/navigation";

export const navigation: NavigationMenu[] = [
  {
    title: "Insurance",
    href: "/insurance",
    mega: true,
    items: [
      {
        title: "Motor Insurance",
        href: "/insurance/motor",
        description: "Car, Bike & Commercial Vehicle",
      },
      {
        title: "Health Insurance",
        href: "/insurance/health",
        description: "Individual & Family Floater",
      },
      {
        title: "Life Insurance",
        href: "/insurance/life",
        description: "Term & Investment Plans",
      },
      {
        title: "Travel Insurance",
        href: "/insurance/travel",
      },
      {
        title: "SME Insurance",
        href: "/insurance/sme",
      },
      {
        title: "Corporate Insurance",
        href: "/insurance/corporate",
      },
    ],
  },

  {
    title: "Loans",
    href: "/loans",
    mega: true,
    items: [
      {
        title: "Personal Loan",
        href: "/loans/personal",
      },
      {
        title: "Business Loan",
        href: "/loans/business",
      },
      {
        title: "Home Loan",
        href: "/loans/home",
      },
      {
        title: "Loan Against Property",
        href: "/loans/lap",
      },
      {
        title: "Vehicle Loan",
        href: "/loans/vehicle",
      },
    ],
  },

  {
    title: "Real Estate",
    href: "/real-estate",
    mega: true,
    items: [
      {
        title: "Buy Property",
        href: "/real-estate/buy",
      },
      {
        title: "Sell Property",
        href: "/real-estate/sell",
      },
      {
        title: "Rent Property",
        href: "/real-estate/rent",
      },
      {
        title: "Commercial",
        href: "/real-estate/commercial",
      },
    ],
  },

  {
    title: "Join Us",
    href: "/join-us",
  },

  {
    title: "About",
    href: "/about",
  },

  {
    title: "Contact",
    href: "/contact",
  },
];