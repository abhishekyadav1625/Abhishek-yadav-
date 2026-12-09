// Individual article page: read the selected article from articles.json.
document.addEventListener("DOMContentLoaded", async () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const container = document.getElementById("article-content");
  if (!container) return;

  const showMessage = message => {
    container.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    container.appendChild(paragraph);
  };

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    showMessage("No article was selected. Please return to the articles page.");
    return;
  }

  try {
    const response = await fetch("articles.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load article data.");
    const articles = await response.json();
    const article = Array.isArray(articles)
      ? articles.find(item => item.id === id)
      : null;

    if (!article) {
      showMessage("This article could not be found. It may have been moved or removed.");
      return;
    }

    document.title = (article.title || "Article") + " | Abhishek Yadav";
    container.replaceChildren();

    const meta = document.createElement("p");
    meta.className = "article-date";
    meta.textContent = [article.language, article.date].filter(Boolean).join(" · ");

    const title = document.createElement("h1");
    title.textContent = article.title || "Untitled article";

    const excerpt = document.createElement("p");
    excerpt.className = "lead";
    excerpt.textContent = article.excerpt || "";

    const body = document.createElement("div");
    body.className = "article-body";

    const paragraphs = Array.isArray(article.content)
      ? article.content
      : String(article.content || "").split(/\n\s*\n/);

    paragraphs.forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      body.appendChild(paragraph);
    });

    container.append(meta, title, excerpt, body);
  } catch (error) {
    showMessage("The article could not be loaded. Please try again later.");
  }
});
