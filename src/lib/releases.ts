import { changelogDetailed } from "@/lib/changelog";
import { GITHUB_REPO } from "@/lib/site";

export type ReleaseAsset = {
  id: string;
  label: string;
  name: string;
  size: string;
  url: string;
};

const asset = (
  version: string,
  suffix: string,
  label: string,
  size: string,
  id: string,
): ReleaseAsset => {
  const fileSuffix = suffix.startsWith(".") ? suffix : `-${suffix}`;
  const name = `nex-${version}-windows-x64${fileSuffix}`;
  return {
    id,
    label,
    name,
    size,
    url: `${GITHUB_REPO}/releases/download/v${version}/${name}`,
  };
};

export const latestAssets: ReleaseAsset[] = [
  asset("3.4.1", "setup.exe", "Installer", "9.6 MB", "installer"),
  asset("3.4.1", ".zip", "Portable zip", "11.8 MB", "portable-zip"),
  asset("3.4.1", "manifest.json", "Update manifest", "3.0 KB", "update-manifest"),
];

/** The four releases summarised on the homepage. */
export const homeReleases = changelogDetailed.slice(0, 4);
