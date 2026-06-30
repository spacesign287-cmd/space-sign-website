export interface EcosystemLink {
  name: string;
  url: string;
  isExternal: boolean;
}

export const ecosystemLinks: EcosystemLink[] = [
  { name: "pmspaceai", url: "https://pmspace.ai/", isExternal: true },
  { name: "space-capture", url: "https://spacecapture.ai/", isExternal: true },
  { name: "space-lizit", url: "https://spacelizit.com/", isExternal: true },
  { name: "spacehr", url: "https://spacehr.net/", isExternal: true },
  { name: "spacelean", url: "https://spacelean.ai/", isExternal: true },
  { name: "spacenexus", url: "https://spacenexus.net/", isExternal: true },
  { name: "spacecrm", url: "https://spacecrm.net/", isExternal: true },
];
