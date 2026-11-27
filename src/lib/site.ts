export const GITHUB_REPO = "https://github.com/haxllo/nex";
export const GITHUB_ISSUES = `${GITHUB_REPO}/issues`;
export const GITHUB_RELEASES = `${GITHUB_REPO}/releases`;
export const GITHUB_LATEST = `${GITHUB_REPO}/releases/latest`;
export const LICENSE_URL = `${GITHUB_REPO}/blob/master/LICENSE`;

export const CONFIG_PATH = "%APPDATA%\\Nex\\config.toml";

export const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Docs", href: "/docs" },
  { label: "Changelog", href: "/changelog" },
  { label: "Plugin SDK", href: "/plugin-sdk" },
] as const;

export const LATEST = {
  version: "3.4.1",
  tag: "v3.4.1",
  date: "2026-11-27",
  title: "A frosted panel to choose",
  headline: "Acrylic joins the panel",
  installerSize: "9.6 MB",
} as const;
