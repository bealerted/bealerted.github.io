// The numbers of the project on GitHub, in the home page. Without them (no JavaScript, GitHub not
// available), the widget keeps its four links.
(() => {
  const api = "https://api.github.com/repos/bealerted/bealerted";
  const key = "github";
  const hour = 60 * 60 * 1000;

  async function get(address) {
    const answer = await fetch(address, { signal: AbortSignal.timeout(10000) });
    if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
    return answer.json();
  }

  async function releases() {
    const all = [];
    for (let page = 1; ; page++) {
      const some = await get(`${api}/releases?per_page=100&page=${page}`);
      all.push(...some);
      if (some.length < 100) return all;
    }
  }

  async function read() {
    const [project, published] = await Promise.all([get(api), releases()]);
    // The checksums are not a program.
    const files = published.flatMap((r) => r.assets).filter((a) => a.name !== "sha256sums.txt");
    return {
      at: Date.now(),
      version: published.find((r) => !r.prerelease)?.tag_name,
      stars: project.stargazers_count,
      forks: project.forks_count,
      downloads: files.reduce((sum, a) => sum + a.download_count, 0),
    };
  }

  function show(numbers) {
    for (const element of document.querySelectorAll("[data-github]")) {
      const value = numbers[element.dataset.github];
      if (value !== undefined) element.textContent = value.toLocaleString("en");
    }
  }

  // GitHub accepts 60 requests an hour from an address: the numbers are kept for one hour.
  function kept() {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }

  const last = kept();
  if (last) show(last);
  const age = Date.now() - last?.at;
  if (age >= 0 && age < hour) return;
  read().then((numbers) => {
    show(numbers);
    try {
      localStorage.setItem(key, JSON.stringify(numbers));
    } catch {
      // Storage refused by the browser: read again next time.
    }
  }, () => {});
})();
