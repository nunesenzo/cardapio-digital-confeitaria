(function () {
  const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // Links gerais de WhatsApp / Instagram
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.wa || "Olá! Vim pelo cardápio digital da Doce Carolla e gostaria de fazer um pedido.");
  });
  document.querySelectorAll("[data-ig]").forEach((a) => { a.href = `https://instagram.com/${SITE.instagram}`; a.textContent = "@" + SITE.instagram; });
  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));

  // Filtros
  const filters = document.getElementById("filters");
  const grid = document.getElementById("grid");
  const cats = [{ id: "all", label: "Todos" }, ...CATEGORIES];
  filters.innerHTML = cats.map((c, i) =>
    `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${i === 0}">${c.label}</button>`).join("");

  function render(cat) {
    const list = PRODUCTS.filter((p) => cat === "all" || p.category === cat);
    grid.innerHTML = list.map((p, i) => {
      const msg = `Olá! Tenho interesse no produto ${p.name}, anunciado no cardápio digital. Gostaria de saber mais informações.`;
      return `<article class="card">
        <div class="card__img"><img src="${p.image}" alt="${p.alt}" width="600" height="750" ${i < 2 ? "" : 'loading="lazy"'}></div>
        <div class="card__body">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="card__foot">
            <span class="price${p.price == null ? " price--ask" : ""}">${p.price == null ? "Consultar tamanho e valor" : brl(p.price)}</span>
            <a class="btn btn--sm" href="${wa(msg)}" target="_blank" rel="noopener noreferrer" aria-label="Pedir ${p.name} pelo WhatsApp">Fazer Pedido</a>
          </div>
        </div></article>`;
    }).join("");
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    render(b.dataset.cat);
  });
  render("all");

  // Menu mobile
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const setMenu = (open) => { nav.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", open); toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
})();
