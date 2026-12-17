(function () {
    const topNav = document.getElementById("top-nav");
    window.addEventListener("scroll", () => {
      if (topNav) topNav.classList.toggle("scrolled", window.scrollY > 60);
    }, { passive: true });
  
    const sl = String.fromCharCode(47);
    const tgUrl = "https:" + sl + sl + "t.me" + sl + "+79518169305";
    const vkUrl = "https:" + sl + sl + "vk.com";
    document.querySelectorAll(".js-tg-link").forEach(a => a.href = tgUrl);
    document.querySelectorAll(".js-vk-link").forEach(a => a.href = vkUrl);
  
    const g12 = ["4.jpg", "5.jpg", "6.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "1.jpg", "2.jpg", "3.jpg"];
  
    const apartments = [
      {
        title: "Просторные 3-комнатные на Доватора",
        area: "Центр",
        addr: "г. Челябинск, ул. Доватора, 24а • 2+2+2+1 мест",
        price: 3600,
        size: 65,
        imgs: ["1.jpg", ...g12.slice(0, 11)],
        desc: "Большая светлая трёхкомнатная квартира в центре для семьи или компании."
      },
      {
        title: "Студия с дизайнерской кухней",
        area: "Северо-Запад",
        addr: "г. Челябинск, ул. Комарова, 133а • 2+1 мест",
        price: 2166,
        size: 36,
        imgs: ["2.jpg", ...g12.slice(0, 11)],
        desc: "Уютная квартира с современной кухней, кондиционером и полным комплектом техники."
      },
      {
        title: "Уютная двухкомнатная на Омской",
        area: "Центр",
        addr: "г. Челябинск, ул. Омская, 26 • 2+2 мест",
        price: 2700,
        size: 32,
        imgs: ["3.jpg", ...g12.slice(0, 11)],
        desc: "Светлая двухкомнатная квартира в спокойном районе недалеко от центра."
      },
      {
        title: "Светлая студия на Телевизионной",
        area: "Центр",
        addr: "г. Челябинск, ул. Телевизионная, 12б • 2+2 мест",
        price: 2900,
        size: 40,
        imgs: ["4.jpg", ...g12.slice(0, 11)],
        desc: "Просторная квартира-студия с большим окном и полноценной кухней."
      },
      {
        title: "Апартаменты Комфорт на Телевизионной",
        area: "Центр",
        addr: "г. Челябинск, ул. Телевизионная, 12б-234 • 2+2 мест",
        price: 2900,
        size: 40,
        imgs: ["5.jpg", ...g12.slice(0, 11)],
        desc: "Аккуратные апартаменты с изолированной спальной зоной и быстрым интернетом."
      },
      {
        title: "Двухкомнатная у парка на Доватора",
        area: "Парк Гагарина",
        addr: "г. Челябинск, ул. Доватора, 1 • 2+2 мест",
        price: 2900,
        size: 40,
        imgs: ["6.jpg", ...g12.slice(0, 11)],
        desc: "Удобная двухкомнатная квартира рядом с парком и деловым центром города."
      }
    ];
    let activeArea = "Все", activeSort = "default", currentApt = apartments[0], currentImgIdx = 0;
    const grid = document.getElementById("catalog-grid");
    const modal = document.getElementById("qv-modal");
  
    modal.innerHTML =
      '<div class="lb-top-bar">' +
        '<div class="lb-counter" id="lb-counter">1 / 12</div>' +
        '<div class="lb-info-pill" id="lb-title">Квартира</div>' +
        '<button type="button" class="lb-close-btn" id="lb-close" title="Закрыть (Esc)">×</button>' +
      '</div>' +
      '<div class="lb-stage" id="lb-stage">' +
        '<button type="button" class="lb-nav prev" id="lb-prev">‹</button>' +
        '<img id="lb-img" src="" alt="" />' +
        '<button type="button" class="lb-nav next" id="lb-next">›</button>' +
      '</div>' +
      '<div class="lb-bottom-bar">' +
        '<div class="lb-thumbs" id="lb-thumbs"></div>' +
        '<button type="button" class="btn-solid" id="lb-book-btn">Забронировать эту квартиру</button>' +
      '</div>';
  
    function renderLightboxSlide(idx, dir) {
      const imgs = currentApt.imgs;
      currentImgIdx = (idx + imgs.length) % imgs.length;
      const imgEl = document.getElementById("lb-img");
      const counterEl = document.getElementById("lb-counter");
      const thumbsEl = document.getElementById("lb-thumbs");
  
      const shift = dir ? dir * 18 : 0;
      imgEl.style.opacity = "0";
      imgEl.style.transform = "translateX(" + shift + "px) scale(0.98)";
      setTimeout(() => {
        imgEl.src = imgs[currentImgIdx];
        imgEl.style.opacity = "1";
        imgEl.style.transform = "translateX(0) scale(1)";
      }, 120);
  
      counterEl.textContent = (currentImgIdx + 1) + " / " + imgs.length;
      thumbsEl.innerHTML = imgs.map((s, i) =>
        '<img src="' + s + '" class="' + (i === currentImgIdx ? "active" : "") + '" data-i="' + i + '" />'
      ).join("");
      thumbsEl.querySelectorAll("img").forEach(t => {
        t.onclick = (e) => { e.stopPropagation(); renderLightboxSlide(+t.dataset.i, +t.dataset.i > currentImgIdx ? 1 : -1); };
      });
      const activeThumb = thumbsEl.querySelector("img.active");
      if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  
    function openAptModal(apt) {
      currentApt = apt;
      document.getElementById("lb-title").textContent = apt.title + " • от " + apt.price.toLocaleString("ru-RU") + " ₽/сут.";
      renderLightboxSlide(0, 0);
      modal.classList.add("open");
      document.body.classList.add("modal-open");
    }
  
    function closeLightbox() {
      modal.classList.remove("open");
      document.body.classList.remove("modal-open");
    }
  
    document.getElementById("lb-close").onclick = closeLightbox;
    document.getElementById("lb-prev").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx - 1, -1); };
    document.getElementById("lb-next").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx + 1, 1); };
    document.getElementById("lb-stage").onclick = (e) => { if (e.target.id === "lb-stage") closeLightbox(); };
  
    let touchStartX = 0;
    const stageEl = document.getElementById("lb-stage");
    stageEl.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    stageEl.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) renderLightboxSlide(currentImgIdx + (diff > 0 ? 1 : -1), diff > 0 ? 1 : -1);
    }, { passive: true });
  
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") renderLightboxSlide(currentImgIdx + 1, 1);
      if (e.key === "ArrowLeft") renderLightboxSlide(currentImgIdx - 1, -1);
    });
    let baseRate = 2800, aptName = "Студия Комфорт", guestExtra = 0, guestName = "1–2 гостя";
    let animCurrent = 3, animTarget = 3, isUserSliding = false;
  
    const rng120 = document.getElementById("days-range");
    const dInEl = document.getElementById("b-in");
    const dOutEl = document.getElementById("b-out");
    const hInEl = document.getElementById("h-in");
    const hOutEl = document.getElementById("h-out");
    const priceEl = document.getElementById("total-price");
    const oldPriceEl = document.getElementById("old-price");
    const adSelect = document.getElementById("b-adults");
  
    function fmtDate(d) {
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
  
    const today = new Date();
    const out3 = new Date(today); out3.setDate(today.getDate() + 3);
    dInEl.value = fmtDate(today);
    dOutEl.value = fmtDate(out3);
    hInEl.value = fmtDate(today);
    hOutEl.value = fmtDate(out3);
  
    function pulsePrice() {
      priceEl.style.transform = "scale(1.04)";
      setTimeout(() => { priceEl.style.transform = "scale(1)"; }, 180);
    }
  
    function updateCalc(daysVal) {
      const days = Math.max(1, Math.min(30, Math.round(daysVal)));
      document.getElementById("days-val").textContent = days + (days === 1 ? " сутки" : " суток");
  
      let perDayOpts = 0;
      document.querySelectorAll(".calc-opt").forEach(c => {
        const lbl = c.closest("label");
        if (lbl) lbl.classList.toggle("checked-card", c.checked);
        if (c.checked && c.dataset.perday) perDayOpts += +c.dataset.perday;
      });
  
      const rawTotal = (baseRate + guestExtra + perDayOpts) * days;
      const discEl = document.getElementById("discount-info");
  
      if (days >= 7) {
        const total = Math.round(rawTotal * 0.9);
        priceEl.textContent = total.toLocaleString("ru-RU") + " ₽";
        oldPriceEl.textContent = rawTotal.toLocaleString("ru-RU") + " ₽";
        discEl.textContent = "Применена скидка 10% за проживание от 7 суток!";
      } else {
        priceEl.textContent = rawTotal.toLocaleString("ru-RU") + " ₽";
        oldPriceEl.textContent = "";
        discEl.textContent = "При бронировании от 7 суток действует скидка 10%";
      }
      document.getElementById("sum-desc").textContent = aptName + " • " + days + " сут. • " + guestName;
    }
    let smoothPos = 3, smoothVel = 0;

    function syncCheckoutFromDays(d) {
      if (!dInEl.value) return;
      const [y, m, day] = dInEl.value.split("-").map(Number);
      const baseD = new Date(y, m - 1, day);
      baseD.setDate(baseD.getDate() + Math.max(1, Math.round(d)));
      dOutEl.value = fmtDate(baseD);
    }
  
    function syncDaysFromDates() {
      if (!dInEl.value || !dOutEl.value) return;
      const [y1, m1, d1] = dInEl.value.split("-").map(Number);
      const [y2, m2, d2] = dOutEl.value.split("-").map(Number);
      let diff = Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
      if (diff < 1) { diff = 1; syncCheckoutFromDays(1); }
      animTarget = Math.min(30, diff);
      updateCalc(animTarget);
      pulsePrice();
    }
  
    dInEl.addEventListener("change", syncDaysFromDates);
    dOutEl.addEventListener("change", syncDaysFromDates);
  
    if (rng120) {
      rng120.style.display = "none";
      const wrap = document.createElement("div");
      wrap.style.cssText = "position:relative;height:36px;display:flex;align-items:center;cursor:pointer;user-select:none;touch-action:none;";
      const rail = document.createElement("div");
      rail.style.cssText = "position:relative;width:100%;height:7px;border-radius:99px;background:#e4e4e7;overflow:hidden;";
      const barFill = document.createElement("div");
      barFill.style.cssText = "width:100%;height:100%;background:var(--accent);transform-origin:left center;will-change:transform;";
      const knob = document.createElement("div");
      knob.style.cssText = "position:absolute;top:50%;left:0;width:24px;height:24px;border-radius:50%;background:var(--accent);border:3px solid #fff;box-shadow:0 4px 12px rgba(15,118,110,0.42);will-change:transform;pointer-events:none;";
      rail.appendChild(barFill);
      wrap.appendChild(rail);
      wrap.appendChild(knob);
      rng120.parentNode.insertBefore(wrap, rng120);
  
      let drag = false, lastUiDay = 3;
      const moveToX = (clientX) => {
        const rect = rail.getBoundingClientRect();
        const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
        animTarget = 1 + ratio * 29;
        const rnd = Math.round(animTarget);
        if (rnd !== lastUiDay) {
          lastUiDay = rnd;
          syncCheckoutFromDays(rnd);
          updateCalc(rnd);
        }
      };
  
      wrap.addEventListener("pointerdown", (e) => { drag = true; wrap.setPointerCapture(e.pointerId); moveToX(e.clientX); });
      wrap.addEventListener("pointermove", (e) => { if (drag) moveToX(e.clientX); });
      wrap.addEventListener("pointerup", () => { drag = false; });
  
      (function butter120() {
        const force = (animTarget - smoothPos) * 0.14;
        smoothVel = (smoothVel + force) * 0.72;
        smoothPos += smoothVel;
        const ratio = Math.min(Math.max((smoothPos - 1) / 29, 0), 1);
        const w = rail.offsetWidth || 300;
        barFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
        knob.style.transform = "translate3d(" + (ratio * w - 12).toFixed(2) + "px, -50%, 0)" + (drag ? " scale(1.18)" : "");
        requestAnimationFrame(butter120);
      })();
    }
  
    function goToBooking(apt) {
      if (apt) {
        baseRate = apt.price;
        aptName = apt.title;
        document.querySelectorAll("#apt-pills .pill").forEach(p => p.classList.remove("active"));
        updateCalc(Math.round(animTarget));
        pulsePrice();
      }
      closeLightbox();
      if (hInEl.value) dInEl.value = hInEl.value;
      if (hOutEl.value) dOutEl.value = hOutEl.value;
      if (document.getElementById("h-adults").value) {
        adSelect.value = document.getElementById("h-adults").value;
        adSelect.dispatchEvent(new Event("change"));
      }
      if (document.getElementById("h-kids").value) {
        document.getElementById("b-kids").value = document.getElementById("h-kids").value;
      }
      syncDaysFromDates();
      document.getElementById("calc").scrollIntoView({ behavior: "smooth" });
    }
  
    document.getElementById("lb-book-btn").onclick = () => goToBooking(currentApt);
    document.getElementById("hero-search-btn").onclick = () => goToBooking(null);
  
    function renderCatalog() {
      let list = apartments.filter(a => activeArea === "Все" || a.area === activeArea);
      if (activeSort === "asc") list.sort((a, b) => a.price - b.price);
      if (activeSort === "desc") list.sort((a, b) => b.size - a.size);
  
      grid.innerHTML = list.map(a =>
        '<div class="card" data-idx="' + apartments.indexOf(a) + '">' +
          '<div class="card-img-box"><span class="area-badge">' + a.area + ' • ' + a.imgs.length + ' фото</span><img src="' + a.imgs[0] + '" alt="' + a.title + '" /></div>' +
          '<div class="card-body"><div><h3>' + a.title + '</h3><div class="card-addr">📍 ' + a.addr + '</div>' +
          '<div class="card-tags"><span>' + a.size + ' м²</span><span>Можно с детьми</span><span>Wi-Fi</span></div></div>' +
          '<div class="card-foot"><span class="card-price">от ' + a.price.toLocaleString("ru-RU") + ' ₽/сут.</span>' +
          '<button type="button" class="btn-nav js-pick-apt">Даты</button></div></div></div>'
      ).join("");
  
      grid.querySelectorAll(".card").forEach(card => {
        const apt = apartments[+card.dataset.idx];
        card.querySelector(".card-img-box").onclick = () => openAptModal(apt);
        card.querySelector("h3").onclick = () => openAptModal(apt);
        card.querySelector(".js-pick-apt").onclick = (e) => { e.stopPropagation(); goToBooking(apt); };
      });
    }
  
    document.querySelectorAll("#area-tabs .pill").forEach(btn => btn.onclick = () => {
      document.querySelectorAll("#area-tabs .pill").forEach(x => x.classList.remove("active"));
      btn.classList.add("active"); activeArea = btn.dataset.area; renderCatalog();
    });
    document.getElementById("cat-sort").onchange = (e) => { activeSort = e.target.value; renderCatalog(); };
    renderCatalog();
  
    document.querySelectorAll("#apt-pills .pill").forEach(b => b.onclick = () => {
      document.querySelectorAll("#apt-pills .pill").forEach(x => x.classList.remove("active"));
      b.classList.add("active"); baseRate = +b.dataset.rate; aptName = b.dataset.name; updateCalc(Math.round(animTarget)); pulsePrice();
    });
  
    document.querySelectorAll("#guests-pills .pill").forEach(b => b.onclick = () => {
      document.querySelectorAll("#guests-pills .pill").forEach(x => x.classList.remove("active"));
      b.classList.add("active"); guestExtra = +b.dataset.extra; guestName = b.dataset.gname;
      adSelect.value = guestName.includes("3") ? "3 взрослых" : (guestName.includes("4") ? "4 взрослых" : "2 взрослых");
      updateCalc(Math.round(animTarget)); pulsePrice();
    });
  
    adSelect.onchange = () => {
      const v = adSelect.value;
      document.querySelectorAll("#guests-pills .pill").forEach(p => {
        const ok = (v.startsWith("3") && p.dataset.gname.includes("3")) ||
                   (v.startsWith("4") && p.dataset.gname.includes("4")) ||
                   ((v.startsWith("1") || v.startsWith("2")) && p.dataset.gname.includes("1–2"));
        if (ok) {
          document.querySelectorAll("#guests-pills .pill").forEach(x => x.classList.remove("active"));
          p.classList.add("active"); guestExtra = +p.dataset.extra; guestName = p.dataset.gname;
        }
      });
      updateCalc(Math.round(animTarget)); pulsePrice();
    };
  
    document.querySelectorAll(".calc-opt").forEach(c => c.onchange = () => { updateCalc(Math.round(animTarget)); pulsePrice(); });
    document.querySelectorAll("img").forEach(im => { im.onerror = function () { if (!this.dataset.f) { this.dataset.f = "1"; this.src = "4.jpg"; } }; });
    updateCalc(3);
  
    document.getElementById("book-form").onsubmit = (e) => {
      e.preventDefault();
      document.getElementById("book-msg").textContent = "Заявка (" + dInEl.value + " — " + dOutEl.value + ", " + adSelect.value + ", " + document.getElementById("b-kids").value + ") принята! Менеджер свяжется за 5 минут.";
    };
  })();
  window.addEventListener("scroll", () => {
    if (!topNav) return;
    topNav.classList.toggle("scrolled", window.scrollY > 60);
    topNav.classList.toggle("mob-compact", window.innerWidth <= 768 && window.scrollY > 40);
  }, { passive: true });
  