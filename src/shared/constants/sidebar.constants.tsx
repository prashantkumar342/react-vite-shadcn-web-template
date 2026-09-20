import {
  BookOpenIcon,
  BotIcon,
  Settings2Icon,
  TerminalSquareIcon,
  BadgeCheckIcon,
  BellIcon,
  CreditCardIcon,
  LogOutIcon,
  SparklesIcon,
} from "lucide-react"

// This is sample data.
export const SIDEBAR_DATA = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  labels: {
    navMain: "Platform",
    projects: "Projects",
    teams: "Teams",
    addTeam: "Add team",
    more: "More",
  },
  userMenuItems: [
    {
      label: "Upgrade to Pro",
      icon: <SparklesIcon />,
      action: "upgrade",
    },
    {
      label: "Account",
      icon: <BadgeCheckIcon />,
      action: "account",
    },
    {
      label: "Billing",
      icon: <CreditCardIcon />,
      action: "billing",
    },
    {
      label: "Notifications",
      icon: <BellIcon />,
      action: "notifications",
    },
  ],
  userMenuLogout: {
    label: "Log out",
    icon: <LogOutIcon />,
    action: "logout",
  },

  navGroups: [
    {
      label: "Platform",
      items: [
        {
          title: "Playground",
          url: "#",
          icon: <TerminalSquareIcon />,
          isActive: true,
          subSections: [
            {
              title: "History",
              url: "#",
            },
            {
              title: "Starred",
              url: "#",
            },
            {
              title: "Settings",
              url: "#",
            },
          ],
        },
        {
          title: "Models",
          url: "#",
          icon: <BotIcon />,
          subSections: [
            {
              title: "Genesis",
              url: "#",
            },
            {
              title: "Explorer",
              url: "#",
            },
            {
              title: "Quantum",
              url: "#",
            },
          ],
        },
        {
          title: "Documentation",
          url: "#",
          icon: <BookOpenIcon />,
          subSections: [
            {
              title: "Introduction",
              url: "#",
            },
            {
              title: "Get Started",
              url: "#",
            },
            {
              title: "Tutorials",
              url: "#",
            },
            {
              title: "Changelog",
              url: "#",
            },
          ],
        },
        {
          title: "Settings",
          url: "#",
          icon: <Settings2Icon />,
          subSections: [
            {
              title: "General",
              url: "#",
            },
            {
              title: "Team",
              url: "#",
            },
            {
              title: "Billing",
              url: "#",
            },
            {
              title: "Limits",
              url: "#",
            },

          ],
        },
      ],
    },

  ],
}
