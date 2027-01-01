// The ideas of the roadmap: the open issues of GitHub with the label "roadmap", with the most 👍
// first. Without them (no JavaScript, GitHub not available), the page keeps its link to GitHub.
(() => {
  const api = "https://api.github.com/repos/bealerted/bealerted/issues?state=open&labels=roadmap&per_page=100";
  const key = "roadmap";
  const minutes = 60 * 1000;
  const list = document.getElementById("ideas");
  const state = document.getElementById("ideas-state");

  async function read() {
    const ideas = [];
    for (let page = 1; ; page++) {
      const answer = await fetch(`${api}&page=${page}`, { signal: AbortSignal.timeout(10000) });
      if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
      const some = await answer.json();
      // For GitHub, a pull request is also an issue.
      ideas.push(...some.filter((issue) => !issue.pull_request).map(idea));
      if (some.length < 100) break;
    }
    ideas.sort((a, b) => b.votes - a.votes || a.number - b.number);
    return { at: Date.now(), ideas };
  }

  function idea(issue) {
    const programs = issue.labels.map((l) => l.name).filter((name) => name.startsWith("program: ")).map((name) => name.slice("program: ".length));
    // "ba-tool: export the rules" has its program in another column.
    const [, prefix, rest] = issue.title.match(/^([a-z-]+): (.+)$/) ?? [];
    const known = programs.includes(prefix === "ba-ui" ? "bealerted" : prefix) || programs.includes(prefix);
    const title = known ? rest[0].toUpperCase() + rest.slice(1) : issue.title;
    return { number: issue.number, title, programs, votes: issue.reactions["+1"] };
  }

  function row({ number, title, programs, votes }) {
    const line = document.createElement("tr");
    const count = document.createElement("td");
    count.textContent = votes.toLocaleString("en");
    const name = document.createElement("td");
    const link = document.createElement("a");
    link.href = `https://github.com/bealerted/bealerted/issues/${number}`;
    link.textContent = title;
    name.append(link);
    const where = document.createElement("td");
    where.textContent = programs.join(", ") || "New or general";
    line.append(count, name, where);
    return line;
  }

  function show({ at, ideas }) {
    list.tBodies[0].replaceChildren(...ideas.map(row));
    list.parentElement.hidden = ideas.length === 0;
    const time = new Date(at).toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit", hour12: false });
    state.textContent = ideas.length === 0 ? "No idea is open to votes now." : `Votes read on GitHub at ${time}. With the same number of votes, the oldest idea is first.`;
  }

  // GitHub accepts 60 requests an hour from an address: the votes are kept for ten minutes.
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
  if (age >= 0 && age < 10 * minutes) return;
  if (!last) state.textContent = "Reading the votes on GitHub…";
  read().then((answer) => {
    show(answer);
    try {
      localStorage.setItem(key, JSON.stringify(answer));
    } catch {
      // Storage refused by the browser: read again next time.
    }
  }, () => {
    state.textContent = last ? "GitHub does not answer: these votes may be old." : "GitHub does not answer: use the link below.";
  });
})();
