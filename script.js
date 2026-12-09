// Homepage behaviour: load article cards from articles.json.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const grid = document.getElementById("article-grid");
  if (!grid) return;

  let articles = [];
  let activeLanguage = "all";

  const renderArticles = () => {
    grid.replaceChildren();
    const visible = articles.filter(article =>
      activeLanguage === "all" || article.language === activeLanguage
    );

    if (!visible.length) {
      const message = document.createElement("p");
      message.className = "body-copy";
      message.textContent = articles.length
        ? "No articles are available in this language yet."
        : "New articles will appear here soon. Please visit again.";
      grid.appendChild(message);
      return;
    }

    visible.forEach(article => {
      const card = document.createElement("a");
      card.className = "article-card";
      card.href = "article.html?id=" + encodeURIComponent(article.id);

      const meta = document.createElement("span");
      meta.className = "article-meta";
      meta.textContent = [article.language, article.date].filter(Boolean).join(" · ");

      const title = document.createElement("h3");
      title.textContent = article.title || "Untitled article";

      const excerpt = document.createElement("p");
      excerpt.textContent = article.excerpt || "";

      card.append(meta, title, excerpt);
      grid.appendChild(card);
    });
  };

  document.querySelectorAll(".filter[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      activeLanguage = button.dataset.lang || "all";
      document.querySelectorAll(".filter[data-lang]").forEach(item => {
        item.classList.toggle("active", item === button);
      });
      renderArticles();
    });
  });

  fetch("articles.json", { cache: "no-store" })
    .then(response => {
      if (!response.ok) throw new Error("Could not load articles.json");
      return response.json();
    })
    .then(data => {
      articles = Array.isArray(data) ? data : [];
      renderArticles();
    })
    .catch(() => {
      grid.textContent = "Articles could not be loaded right now. Please try again later.";
    });
});
