// Version, size and checksum come from the public releases page, read once per build.
export interface Release {
  version: string;
  date: string;
  url: string;
  file: string;
  bytes: number;
  sha256: string;
}

let cache: Promise<Release[]> | undefined;

export function releases(): Promise<Release[]> {
  return (cache ??= load());
}

async function load(): Promise<Release[]> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch('https://api.github.com/repos/Logeshkumar-10/roamtrail-releases/releases', {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`Releases could not be read: ${res.status}`);
  const list = (await res.json()) as any[];
  const out = list
    .filter((r) => !r.draft && !r.prerelease)
    .flatMap((r) => {
      const apk = r.assets.find((a: any) => a.name.endsWith('.apk'));
      if (!apk) return [];
      return [
        {
          version: r.tag_name.replace(/^v/, ''),
          date: new Date(r.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
          url: apk.browser_download_url,
          file: apk.name,
          bytes: apk.size,
          sha256: String(apk.digest ?? '').replace('sha256:', ''),
        },
      ];
    });
  if (!out.length) throw new Error('No release with an APK was found.');
  return out;
}
