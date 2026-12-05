/** Slots in the team stack builder. A slot draws tools from these category names only. */
export const stackSlots = [
  {
    id: "chat",
    label: "Team chat",
    categories: ["E2EE team chat", "Self-hosted / open-source chat", "Threaded discussion & forums"],
    defaultOn: true,
  },
  {
    id: "email",
    label: "Email",
    categories: ["Encrypted email for teams"],
    defaultOn: true,
  },
  {
    id: "files",
    label: "Files",
    categories: ["Secure file sharing"],
    defaultOn: true,
  },
  {
    id: "passwords",
    label: "Passwords",
    categories: ["Password managers"],
    defaultOn: true,
  },
  {
    id: "docs",
    label: "Docs and wiki",
    categories: ["Docs & wikis"],
    defaultOn: true,
  },
  {
    id: "projects",
    label: "Projects",
    categories: ["Project management"],
    defaultOn: true,
  },
  {
    id: "vpn",
    label: "VPN",
    categories: ["VPNs"],
    defaultOn: false,
  },
  {
    id: "meetings",
    label: "Video meetings",
    categories: ["Private video meetings"],
    defaultOn: false,
  },
  {
    id: "video",
    label: "Async video",
    categories: ["Async video messaging"],
    defaultOn: false,
  },
  {
    id: "notes",
    label: "Meeting notes",
    categories: ["Meeting notes & recording"],
    defaultOn: false,
  },
  {
    id: "scheduling",
    label: "Scheduling",
    categories: ["Scheduling"],
    defaultOn: false,
  },
  {
    id: "sign",
    label: "E-signature",
    categories: ["E-signature"],
    defaultOn: false,
  },
] as const;
