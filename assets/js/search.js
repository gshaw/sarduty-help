// Search over /index.json, the list Hugo builds of every page (layouts/home.json). Every
// word typed must start a word in the page; a match in the title or the page's
// `keywords` counts most. No library and no build step: at help-site size the whole
// index is a few kilobytes. Each page has one box: the top bar's, or the home page's own.
(() => {
  const { index: indexUrl, email } = document.currentScript.dataset;
  let pages;

  const words = (text) => text.toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g) || [];

  async function load() {
    if (pages) return;
    const response = await fetch(indexUrl);
    pages = (await response.json()).map((page) => ({
      ...page,
      fields: [
        [words(page.title + " " + page.keywords), 4],
        [words(page.description), 2],
        [words(page.text), 1],
      ],
    }));
  }

  function score(page, terms) {
    let total = 0;
    for (const term of terms) {
      const best = Math.max(...page.fields.map(([list, weight]) => (list.some((word) => word.startsWith(term)) ? weight : 0)));
      if (best === 0) return 0;
      total += best;
    }
    return total;
  }

  function found(terms) {
    const scored = pages.map((page) => [score(page, terms), page]).sort((a, b) => b[0] - a[0]);
    // A page that only mentions the words in passing is noise beside one that is about them.
    return scored.filter(([points]) => points > 0 && points >= scored[0][0] / 2).slice(0, 8);
  }

  function start(form) {
    const input = form.querySelector("input");
    const results = form.querySelector(".search-results");

    function show() {
      const terms = words(input.value);
      if (!pages || terms.length === 0) {
        results.hidden = true;
        return;
      }
      const matches = found(terms);
      results.replaceChildren(
        ...(matches.length
          ? matches.map(([, page]) => {
              const link = document.createElement("a");
              link.href = page.url;
              link.append(Object.assign(document.createElement("b"), { textContent: page.title }));
              link.append(Object.assign(document.createElement("span"), { textContent: `${page.section} · ${page.description}` }));
              return link;
            })
          : [Object.assign(document.createElement("p"), { textContent: `No help page has those words. Email ${email} with your question.` })]),
      );
      results.hidden = false;
    }

    form.hidden = false;
    input.addEventListener("focus", () => load().then(show));
    input.addEventListener("input", () => load().then(show));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      results.querySelector("a")?.click();
    });
    form.addEventListener("keydown", (event) => {
      const links = [...results.querySelectorAll("a")];
      const at = links.indexOf(document.activeElement);
      if (event.key === "Escape") {
        input.value = "";
        results.hidden = true;
        input.focus();
      } else if (event.key === "ArrowDown" && links.length) {
        event.preventDefault();
        links[Math.min(at + 1, links.length - 1)].focus();
      } else if (event.key === "ArrowUp" && links.length) {
        event.preventDefault();
        (at <= 0 ? input : links[at - 1]).focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!form.contains(event.target)) results.hidden = true;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "/" && !/^(input|textarea|select)$/i.test(document.activeElement.tagName)) {
        event.preventDefault();
        input.focus();
      }
    });
  }

  document.querySelectorAll("form.search").forEach(start);
})();
