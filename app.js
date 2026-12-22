/* Madar salon demo — booking grid with staff columns, conflict checks, customer records. */
(function () {
  "use strict";

  var KEY = "madar_salon_v1";
  var LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";

  var T = {
    ar: {
      demoBar: "نسخة تجريبية — الحجوزات والعملاء بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "نظام حجز صالون",
      nav_schedule: "الحجوزات", nav_book: "حجز جديد", nav_customers: "العملاء", nav_team: "الفريق",
      s_schedule: "الحجوزات", s_book: "حجز", s_customers: "العملاء", s_team: "الفريق",
      scheduleTitle: "جدول اليوم", scheduleSub: "عمود لكل واحدة في الفريق، والوقت من فوق لتحت",
      bookTitle: "حجز جديد", bookSub: "اختار الخدمة والفريق والوقت، والنظام يكشف التعارض قبل الحفظ",
      customersTitle: "العملاء", customersSub: "كل عميل وزياراته واللي دفعه",
      teamTitle: "الفريق", teamSub: "مواعيد الشغل والحجوزات النهاردة",
      today: "النهاردة", tomorrow: "بكرة", yesterday: "امبارح",
      walkin: "عميل حالًا", newBooking: "حجز جديد",
      st_booked: "محجوز", st_arrived: "وصل", st_done: "خلص", st_canceled: "ملغي",
      service: "الخدمة", staff: "الفريق", date: "التاريخ", time: "الوقت", status: "الحالة",
      duration: "المدة", price: "السعر", minute: "دقيقة",
      customer: "العميل", phone: "التليفون", existing: "عميل موجود", newCustomer: "عميل جديد",
      chooseCustomer: "اختار العميل", name: "الاسم", notes: "ملاحظات",
      save: "احفظ الحجز", cancel: "إلغاء", close: "تمام",
      arrived: "العميل وصل", done: "خلصت", cancelBooking: "إلغاء الحجز",
      conflict: "متعارض مع حجز {who} الساعة {time}", outsideHours: "بره مواعيد شغل {who} ({from} - {to})",
      past: "الوقت ده فات النهاردة", freeAt: "أقرب وقت فاضي: {time}",
      saved: "الحجز اتسجل", updated: "اتحدث", canceledMsg: "الحجز اتلغى",
      visits: "زيارات", spent: "إجمالي المدفوع", lastVisit: "آخر زيارة", history: "سجل الزيارات",
      noHistory: "أول زيارة لسه.", noBookings: "مفيش حجوزات في اليوم ده.",
      utilization: "نسبة الامتلاء", bookedMin: "دقايق محجوزة", shift: "الشيفت",
      reset: "رجّع البيانات التجريبية", confirmReset: "هترجع كل البيانات التجريبية من الأول؟",
      foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس، مفيش سيرفر.",
      required: "اختار العميل والخدمة والفريق والوقت",
      todayStats: "حجوزات النهاردة", todayRevenue: "إيراد متوقع", freeSlots: "أقرب فاضي",
      at: "الساعة", of: "من", closed: "مقفول"
    },
    en: {
      demoBar: "Demo — bookings and customers are sample data, stored in your browser only",
      brandSub: "Salon booking",
      nav_schedule: "Schedule", nav_book: "New booking", nav_customers: "Customers", nav_team: "Team",
      s_schedule: "Schedule", s_book: "Book", s_customers: "Customers", s_team: "Team",
      scheduleTitle: "Today's schedule", scheduleSub: "One column per staff member, time runs down the page",
      bookTitle: "New booking", bookSub: "Pick the service, the staff member and the time; conflicts are caught before saving",
      customersTitle: "Customers", customersSub: "Every customer with their visits and what they spent",
      teamTitle: "Team", teamSub: "Shift hours and today's bookings",
      today: "Today", tomorrow: "Tomorrow", yesterday: "Yesterday",
      walkin: "Walk-in now", newBooking: "New booking",
      st_booked: "Booked", st_arrived: "Arrived", st_done: "Done", st_canceled: "Canceled",
      service: "Service", staff: "Staff", date: "Date", time: "Time", status: "Status",
      duration: "Duration", price: "Price", minute: "min",
      customer: "Customer", phone: "Phone", existing: "Existing customer", newCustomer: "New customer",
      chooseCustomer: "Pick the customer", name: "Name", notes: "Notes",
      save: "Save booking", cancel: "Cancel", close: "Done",
      arrived: "Customer arrived", done: "Mark done", cancelBooking: "Cancel booking",
      conflict: "Conflicts with {who}'s booking at {time}", outsideHours: "Outside {who}'s shift ({from} - {to})",
      past: "That time has passed today", freeAt: "Next free slot: {time}",
      saved: "Booking saved", updated: "Updated", canceledMsg: "Booking canceled",
      visits: "Visits", spent: "Total paid", lastVisit: "Last visit", history: "Visit history",
      noHistory: "First visit yet.", noBookings: "No bookings that day.",
      utilization: "Utilisation", bookedMin: "Booked minutes", shift: "Shift",
      reset: "Reset demo data", confirmReset: "Reset all demo data back to the start?",
      foot: "A Madar demo. Data stays in this browser; there is no server.",
      required: "Pick the customer, service, staff member and time",
      todayStats: "Bookings today", todayRevenue: "Expected revenue", freeSlots: "Next free",
      at: "at", of: "of", closed: "Closed"
    }
  };
  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function money(n) {
    var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0));
    return lang === "en" ? "EGP " + s : s + " ج.م";
  }
  function toMin(hhmm) { var p = String(hhmm).split(":"); return (+p[0]) * 60 + (+p[1]); }
  function fromMin(m) { var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? "0" + h : h) + ":" + (mm < 10 ? "0" + mm : mm); }
  function todayISO() { var d = new Date(); return d.toISOString().slice(0, 10); }
  function shiftISO(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function fmtDate(iso) {
    var p = String(iso).split("-"), y = +p[0], m = +p[1], d = +p[2];
    var dt = new Date(y, m - 1, d);
    var day = lang === "en" ? DAY_EN[dt.getDay()] : DAY_AR[dt.getDay()];
    return day + " " + d + " " + (lang === "en" ? MON_EN[m - 1] : MON_AR[m - 1]);
  }

  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();

  function service(id) { return state.services.filter(function (s) { return s.id === id; })[0]; }
  function staffOf(id) { return state.staff.filter(function (s) { return s.id === id; })[0]; }
  function customer(id) { return state.customers.filter(function (c) { return c.id === id; })[0]; }
  function endMin(b) { return toMin(b.start) + (service(b.serviceId) ? service(b.serviceId).dur : 30); }
  function active(b) { return b.status !== "canceled"; }
  function dayBookings(iso) {
    return state.bookings.filter(function (b) { return b.date === iso && active(b); })
      .sort(function (a, b) { return toMin(a.start) - toMin(b.start); });
  }
  function conflicts(b) {
    return dayBookings(b.date).filter(function (x) {
      if (x.id === b.id || x.staffId !== b.staffId) return false;
      return toMin(b.start) < endMin(x) && toMin(x.start) < toMin(b.start) + (service(b.serviceId) ? service(b.serviceId).dur : 30);
    });
  }
  function nextFree(staffId, iso, fromMinute, dur) {
    var s = staffOf(staffId);
    if (!s) return null;
    var start = Math.max(fromMinute, toMin(s.from));
    start = Math.ceil(start / 15) * 15;
    for (var m = start; m + dur <= toMin(s.to); m += 15) {
      var probe = { id: "__probe", staffId: staffId, date: iso, start: fromMin(m), serviceId: "sv1" };
      var clash = dayBookings(iso).some(function (x) {
        if (x.staffId !== staffId) return false;
        return m < endMin(x) && toMin(x.start) < m + dur;
      });
      if (!clash) return fromMin(m);
    }
    return null;
  }

  var PILL = { booked: "p-blue", arrived: "p-amber", done: "p-green", canceled: "p-gray" };
  function pill(st) { return '<span class="pill ' + (PILL[st] || "p-gray") + '">' + t("st_" + st) + "</span>"; }

  var IC = {
    schedule: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18M7.5 13.5h3M13.5 13.5h3M7.5 17.5h3"/></svg>',
    book: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/></svg>',
    customers: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c-.2-2-.7-3.6-1.6-4.8 2.6-.3 4.3 1.4 4.6 4.8"/></svg>',
    team: '<svg viewBox="0 0 24 24"><circle cx="7.5" cy="8" r="2.8"/><circle cx="16.5" cy="8" r="2.8"/><path d="M2.5 19c.4-3 2.2-4.6 5-4.6s4.6 1.6 5 4.6M13 19c.3-2.6 1.6-4.1 3.5-4.4 2.4.3 4 1.9 4.4 4.4"/></svg>'
  };
  var NAV = [{ k: "schedule", icon: "schedule" }, { k: "book", icon: "book" }, { k: "customers", icon: "customers" }, { k: "team", icon: "team" }];

  function paintChrome(route) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.salon_en : state.salon_ar;
    document.getElementById("side").innerHTML = NAV.map(function (n) {
      var cur = n.k === route ? ' aria-current="page"' : "";
      return '<a href="#/' + n.k + '"' + cur + ">" + IC[n.icon] + "<span>" + t("nav_" + n.k) + "</span></a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (n) {
      var cur = n.k === route ? ' aria-current="page"' : "";
      return '<a href="#/' + n.k + '"' + cur + ">" + IC[n.icon] + "<span>" + t("s_" + n.k) + "</span></a>";
    }).join("");
  }
  function head(title, sub, actions) {
    return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div>" + (actions ? '<div class="btn-row">' + actions + "</div>" : "") + "</div>";
  }

  /* ---------------- schedule grid ---------------- */
  var viewDate = todayISO();
  var SLOT = 32; // px per 30 minutes
  function viewSchedule() {
    var openM = toMin(state.open), closeM = toMin(state.close);
    var rows = (closeM - openM) / 30;
    var bs = dayBookings(viewDate);
    var revenue = bs.filter(function (b) { return b.status !== "canceled"; }).reduce(function (s, b) { return s + (service(b.serviceId) ? service(b.serviceId).price : 0); }, 0);

    var label = viewDate === todayISO() ? t("today") : viewDate === shiftISO(1) ? t("tomorrow") : viewDate === shiftISO(-1) ? t("yesterday") : fmtDate(viewDate);
    var html = head(t("scheduleTitle"), t("scheduleSub"),
      '<button class="btn btn-primary btn-sm" data-action="walkin">' + t("walkin") + '</button><a class="btn btn-ghost btn-sm" href="#/book">' + t("newBooking") + "</a>");

    html += '<div class="datebar"><div class="dwrap"><button data-action="day" data-d="-1" aria-label="prev">‹</button>' +
      '<div class="d">' + label + " · " + fmtDate(viewDate) + '</div>' +
      '<button data-action="day" data-d="1" aria-label="next">›</button></div>' +
      '<div class="dmeta"><span>' + bs.length + " " + t("todayStats") + " · " + money(revenue) + '</span><button class="today-btn" data-action="today">' + t("today") + "</button></div></div>";

    /* header */
    html += '<div class="gridwrap"><div class="gridscroll"><div class="gridhead"><div class="gut"></div>' +
      state.staff.map(function (s) {
        var n = bs.filter(function (b) { return b.staffId === s.id; }).length;
        return '<div class="gcol"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(s, "role")) + " · " + n + "</span></div>";
      }).join("") + "</div>";

    html += '<div class="gridbody"><div class="times">' + Array.from({ length: rows }, function (_, i) {
      var m = openM + i * 30;
      return '<div>' + (i % 2 === 0 ? fromMin(m) : "") + "</div>";
    }).join("") + "</div>";

    var nowM = new Date().getHours() * 60 + new Date().getMinutes();
    html += '<div class="cols">' + state.staff.map(function (s) {
      var from = toMin(s.from), to = toMin(s.to);
      var slots = Array.from({ length: rows }, function (_, i) {
        var m = openM + i * 30;
        var closed = m < from || m >= to;
        return '<div class="slot' + (i % 2 === 1 ? " hour" : "") + (closed ? " closed" : "") + '"></div>';
      }).join("");
      var blocks = bs.filter(function (b) { return b.staffId === s.id; }).map(function (b) {
        var sv = service(b.serviceId), cu = customer(b.customerId);
        var top = (toMin(b.start) - openM) / 30 * SLOT;
        var h = Math.max(SLOT * 0.9, sv.dur / 30 * SLOT - 2);
        return '<div class="blk ' + b.status + '" style="top:' + top + "px;height:" + h + "px;background:" + s.color + '" data-action="open-booking" data-id="' + b.id + '">' +
          "<b>" + esc(cu ? pick(cu, "name") : "") + "</b><span>" + b.start + " · " + esc(pick(sv, "name")) + "</span></div>";
      }).join("");
      var nowLine = viewDate === todayISO() && nowM >= openM && nowM <= closeM
        ? '<div class="nowline" style="top:' + ((nowM - openM) / 30 * SLOT) + 'px"></div>' : "";
      return '<div class="col" data-staff="' + s.id + '">' + slots + blocks + nowLine + "</div>";
    }).join("") + "</div></div></div></div>";

    /* below grid: today's list */
    html += '<div class="section"><h2>' + t("todayStats") + "</h2>";
    if (!bs.length) html += '<div class="empty">' + t("noBookings") + "</div>";
    else html += '<div class="rows">' + bs.map(function (b) {
      var cu = customer(b.customerId), sv = service(b.serviceId), st = staffOf(b.staffId);
      return '<div class="row-card" data-action="open-booking" data-id="' + b.id + '" style="cursor:pointer"><div class="who"><b>' + b.start + " · " + esc(cu ? pick(cu, "name") : "") + "</b><span>" + esc(pick(sv, "name")) + " · " + esc(st ? pick(st, "name") : "") + " · " + money(sv.price) + "</span></div>" +
        '<div class="end">' + pill(b.status) + "</div></div>";
    }).join("") + "</div>";
    html += "</div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  /* ---------------- booking form ---------------- */
  var draft = { customerId: "", newName: "", newPhone: "", serviceId: "sv1", staffId: "st1", date: todayISO(), time: "10:00", note: "", mode: "existing" };

  function timeOptions(sel) {
    var out = [];
    for (var m = toMin(state.open); m < toMin(state.close); m += 15) out.push(fromMin(m));
    return out.map(function (x) { return '<option value="' + x + '"' + (x === sel ? " selected" : "") + ">" + x + "</option>"; }).join("");
  }

  function viewBook() {
    var html = head(t("bookTitle"), t("bookSub"));
    html += '<form id="fb"><div class="card">';
    html += '<div class="chips" style="display:flex;gap:7px;margin-bottom:12px">' +
      '<button type="button" class="btn btn-sm ' + (draft.mode === "existing" ? "btn-primary" : "btn-ghost") + '" data-action="mode" data-m="existing">' + t("existing") + "</button>" +
      '<button type="button" class="btn btn-sm ' + (draft.mode === "new" ? "btn-primary" : "btn-ghost") + '" data-action="mode" data-m="new">' + t("newCustomer") + "</button></div>";
    if (draft.mode === "existing") {
      html += '<label class="field"><span>' + t("customer") + '</span><select name="customerId" required>' +
        '<option value="">— ' + t("chooseCustomer") + " —</option>" +
        state.customers.map(function (c) { return '<option value="' + c.id + '"' + (c.id === draft.customerId ? " selected" : "") + ">" + esc(pick(c, "name")) + " · " + esc(c.phone) + "</option>"; }).join("") + "</select></label>";
    } else {
      html += '<div class="f2"><label class="field"><span>' + t("name") + '</span><input name="newName" value="' + esc(draft.newName) + '" required></label>' +
        '<label class="field"><span>' + t("phone") + '</span><input name="newPhone" inputmode="tel" value="' + esc(draft.newPhone) + '" placeholder="01xxxxxxxxx"></label></div>';
    }
    html += '<label class="field"><span>' + t("service") + '</span><select name="serviceId" required>' +
      state.services.map(function (s) { return '<option value="' + s.id + '"' + (s.id === draft.serviceId ? " selected" : "") + ">" + esc(pick(s, "name")) + " · " + s.dur + " " + t("minute") + " · " + money(s.price) + "</option>"; }).join("") + "</select></label>";
    html += '<div class="f2"><label class="field"><span>' + t("staff") + '</span><select name="staffId" required>' +
      state.staff.map(function (s) { return '<option value="' + s.id + '"' + (s.id === draft.staffId ? " selected" : "") + ">" + esc(pick(s, "name")) + " (" + s.from + "-" + s.to + ")</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>' + t("date") + '</span><input name="date" type="date" value="' + draft.date + '" required></label></div>';
    html += '<label class="field"><span>' + t("time") + '</span><select name="time" required>' + timeOptions(draft.time) + "</select></label>";
    html += '<label class="field"><span>' + t("notes") + '</span><textarea name="note">' + esc(draft.note) + "</textarea></label>";
    html += '<div id="check"></div>';
    html += '<button class="btn btn-primary btn-block" type="submit">' + t("save") + "</button>";
    html += "</div></form>";
    return html;
  }

  function checkDraft(f) {
    var svc = service(f.serviceId), st = staffOf(f.staffId);
    var box = document.getElementById("check");
    if (!box) return;
    var start = toMin(f.time), end = start + (svc ? svc.dur : 30);
    var probe = { id: "__draft", staffId: f.staffId, date: f.date, start: f.time, serviceId: f.serviceId };
    var clash = conflicts(probe)[0];
    var outside = st && (start < toMin(st.from) || end > toMin(st.to));
    if (outside) {
      box.innerHTML = '<div class="warn">' + t("outsideHours", { who: pick(st, "name"), from: st.from, to: st.to }) + "</div>";
    } else if (clash) {
      var free = nextFree(f.staffId, f.date, start, svc.dur);
      box.innerHTML = '<div class="warn">' + t("conflict", { who: pick(customer(clash.customerId), "name"), time: clash.start }) +
        (free ? " · " + t("freeAt", { time: free }) : "") + "</div>";
    } else if (f.date === todayISO() && end < new Date().getHours() * 60 + new Date().getMinutes()) {
      box.innerHTML = '<div class="warn">' + t("past") + "</div>";
    } else {
      box.innerHTML = '<div class="okbox">' + t("duration") + ": " + svc.dur + " " + t("minute") + " · " + t("price") + ": " + money(svc.price) + "</div>";
    }
  }

  /* ---------------- customers ---------------- */
  function customerStats(id) {
    var all = state.bookings.filter(function (b) { return b.customerId === id && b.status === "done"; });
    var spent = all.reduce(function (s, b) { return s + (service(b.serviceId) ? service(b.serviceId).price : 0); }, 0);
    var last = all.slice().sort(function (a, b) { return (a.date + a.start) < (b.date + b.start) ? 1 : -1; })[0];
    return { visits: all.length, spent: spent, last: last };
  }
  function viewCustomers() {
    var html = head(t("customersTitle"), t("customersSub"), '<a class="btn btn-primary btn-sm" href="#/book">' + t("newBooking") + "</a>");
    html += '<div class="rows">' + state.customers.map(function (c) {
      var s = customerStats(c.id);
      return '<div class="row-card" data-action="open-customer" data-id="' + c.id + '" style="cursor:pointer"><div class="who"><b>' + esc(pick(c, "name")) + "</b><span>" + esc(c.phone) + (pick(c, "notes") ? " · " + esc(pick(c, "notes")) : "") + "</span></div>" +
        '<div class="end"><span class="small muted">' + s.visits + " " + t("visits") + "</span><span class=\"amt\">" + money(s.spent) + "</span></div></div>";
    }).join("") + "</div>";
    return html;
  }

  function customerModal(id) {
    var c = customer(id), s = customerStats(id);
    var hist = state.bookings.filter(function (b) { return b.customerId === id; }).sort(function (a, b) { return (a.date + a.start) < (b.date + b.start) ? 1 : -1; });
    var body = '<div class="stat"><span>' + t("phone") + "</span><b>" + esc(c.phone) + "</b></div>" +
      '<div class="stat"><span>' + t("visits") + "</span><b>" + s.visits + "</b></div>" +
      '<div class="stat"><span>' + t("spent") + "</span><b>" + money(s.spent) + "</b></div>" +
      (pick(c, "notes") ? '<div class="stat"><span>' + t("notes") + "</span><b>" + esc(pick(c, "notes")) + "</b></div>" : "");
    body += '<h3 style="margin-top:14px">' + t("history") + "</h3>";
    body += hist.length ? '<div class="rows">' + hist.map(function (b) {
      var sv = service(b.serviceId), st = staffOf(b.staffId);
      return '<div class="row-card"><div class="who"><b>' + fmtDate(b.date) + " · " + b.start + "</b><span>" + esc(pick(sv, "name")) + " · " + esc(st ? pick(st, "name") : "") + "</span></div><div class=\"end\">" + pill(b.status) + "</div></div>";
    }).join("") + "</div>" : '<p class="small muted">' + t("noHistory") + "</p>";
    openModal(t("customersTitle") + " · " + pick(c, "name"), body, '<div class="modal-foot"><button class="btn btn-primary" data-action="close">' + t("close") + "</button></div>");
  }

  /* ---------------- team ---------------- */
  function viewTeam() {
    var html = head(t("teamTitle"), t("teamSub"));
    var bs = dayBookings(todayISO());
    html += '<div class="rows">' + state.staff.map(function (s) {
      var mine = bs.filter(function (b) { return b.staffId === s.id; });
      var mins = mine.reduce(function (a, b) { return a + (service(b.serviceId) ? service(b.serviceId).dur : 30); }, 0);
      var shift = toMin(s.to) - toMin(s.from);
      var pct = shift ? Math.round(mins / shift * 100) : 0;
      var next = nextFree(s.id, todayISO(), new Date().getHours() * 60 + new Date().getMinutes(), 30);
      return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><b>' + esc(pick(s, "name")) + '</b><div class="small muted">' + esc(pick(s, "role")) + " · " + t("shift") + " " + s.from + "-" + s.to + "</div></div>" +
        '<span class="pill p-plum">' + mine.length + "</span></div>" +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="small muted" style="margin-top:6px">' + t("bookedMin") + ": " + mins + " · " + t("utilization") + " " + pct + "%" + (next ? " · " + t("freeSlots") + ": " + next : "") + "</div></div>";
    }).join("") + "</div>";
    return html;
  }

  /* ---------------- booking modal ---------------- */
  function bookingModal(id) {
    var b = state.bookings.filter(function (x) { return x.id === id; })[0];
    if (!b) return;
    var cu = customer(b.customerId), sv = service(b.serviceId), st = staffOf(b.staffId);
    var body = '<div class="stat"><span>' + t("customer") + "</span><b>" + esc(cu ? pick(cu, "name") : "") + "</b></div>" +
      '<div class="stat"><span>' + t("phone") + "</span><b>" + esc(cu ? cu.phone : "") + "</b></div>" +
      '<div class="stat"><span>' + t("service") + "</span><b>" + esc(pick(sv, "name")) + " · " + sv.dur + " " + t("minute") + "</b></div>" +
      '<div class="stat"><span>' + t("staff") + "</span><b>" + esc(st ? pick(st, "name") : "") + "</b></div>" +
      '<div class="stat"><span>' + t("date") + "</span><b>" + fmtDate(b.date) + " · " + b.start + "</b></div>" +
      '<div class="stat"><span>' + t("price") + "</span><b>" + money(sv.price) + "</b></div>" +
      '<div class="stat"><span>' + t("status") + "</span><b>" + pill(b.status) + "</b></div>" +
      (pick(b, "note") ? '<div class="stat"><span>' + t("notes") + "</span><b>" + esc(pick(b, "note")) + "</b></div>" : "");
    var foot = '<div class="modal-foot">';
    if (b.status === "booked") foot += '<button class="btn btn-ghost" data-action="bstatus" data-id="' + b.id + '" data-st="arrived">' + t("arrived") + "</button>";
    if (b.status === "booked" || b.status === "arrived") foot += '<button class="btn btn-primary" data-action="bstatus" data-id="' + b.id + '" data-st="done">' + t("done") + "</button>";
    if (b.status !== "canceled" && b.status !== "done") foot += '<button class="btn btn-ghost" data-action="bstatus" data-id="' + b.id + '" data-st="canceled" style="color:#b42318">' + t("cancelBooking") + "</button>";
    if (b.status === "done" || b.status === "canceled") foot += '<button class="btn btn-primary" data-action="close">' + t("close") + "</button>";
    foot += "</div>";
    openModal(b.start + " · " + (cu ? pick(cu, "name") : ""), body, foot);
  }

  /* ---------------- walk-in modal ---------------- */
  function walkinModal() {
    var nowM = new Date().getHours() * 60 + new Date().getMinutes();
    var body = '<form id="fw">' +
      '<div class="f2"><label class="field"><span>' + t("name") + '</span><input name="name" required></label>' +
      '<label class="field"><span>' + t("phone") + '</span><input name="phone" inputmode="tel"></label></div>' +
      '<label class="field"><span>' + t("service") + '</span><select name="serviceId">' +
      state.services.map(function (s) { return '<option value="' + s.id + '">' + esc(pick(s, "name")) + " · " + s.dur + " " + t("minute") + "</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>' + t("staff") + '</span><select name="staffId">' +
      state.staff.map(function (s) {
        var f = nextFree(s.id, todayISO(), nowM, 45);
        return '<option value="' + s.id + '">' + esc(pick(s, "name")) + (f ? " · " + t("freeSlots") + " " + f : " · " + t("closed")) + "</option>";
      }).join("") + "</select></label>" +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("save") + "</button></div></form>";
    openModal(t("walkin"), body);
  }

  /* ---------------- modal plumbing ---------------- */
  function openModal(title, body, foot) {
    document.getElementById("modalCard").innerHTML = '<div class="modal-head"><h2>' + title + '</h2><button class="x" type="button" data-action="close">✕</button></div>' + body + (foot || "");
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.getElementById("modalCard").innerHTML = "";
    document.body.style.overflow = "";
  }
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  /* ---------------- routing ---------------- */
  var routes = { schedule: viewSchedule, book: viewBook, customers: viewCustomers, team: viewTeam };
  function currentRoute() {
    var h = (location.hash || "#/schedule").replace(/^#\/?/, "").split("/")[0];
    return routes[h] ? h : "schedule";
  }
  function render() {
    var r = currentRoute();
    paintChrome(r);
    document.getElementById("app").innerHTML = routes[r]();
    if (r === "book") {
      var f = document.getElementById("fb");
      if (f) checkDraft({ customerId: f.customerId ? f.customerId.value : "", newName: "", staffId: f.staffId.value, serviceId: f.serviceId.value, date: f.date.value, time: f.time.value });
    }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");

    if (a === "close") { closeModal(); return; }
    if (a === "reset") {
      if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); save(); render(); toast(t("saved")); }
      return;
    }
    if (a === "day") {
      var d = new Date(viewDate + "T12:00:00"); d.setDate(d.getDate() + (+el.getAttribute("data-d")));
      viewDate = d.toISOString().slice(0, 10); render(); return;
    }
    if (a === "today") { viewDate = todayISO(); render(); return; }
    if (a === "open-booking") { bookingModal(id); return; }
    if (a === "open-customer") { customerModal(id); return; }
    if (a === "walkin") { walkinModal(); return; }
    if (a === "mode") {
      var f0 = document.getElementById("fb");
      if (f0) { draft.customerId = f0.customerId ? f0.customerId.value : ""; draft.newName = f0.newName ? f0.newName.value : ""; draft.newPhone = f0.newPhone ? f0.newPhone.value : ""; draft.serviceId = f0.serviceId.value; draft.staffId = f0.staffId.value; draft.date = f0.date.value; draft.time = f0.time.value; }
      draft.mode = el.getAttribute("data-m"); render(); return;
    }
    if (a === "bstatus") {
      var b = state.bookings.filter(function (x) { return x.id === id; })[0];
      var st = el.getAttribute("data-st");
      if (b) { b.status = st; save(); closeModal(); render(); toast(st === "canceled" ? t("canceledMsg") : t("updated")); }
      return;
    }
  });

  document.addEventListener("input", function (e) {
    var f = e.target.closest("#fb");
    if (!f) return;
    checkDraft({ customerId: f.customerId ? f.customerId.value : "", staffId: f.staffId.value, serviceId: f.serviceId.value, date: f.date.value, time: f.time.value });
  });
  document.addEventListener("change", function (e) {
    var f = e.target.closest("#fb");
    if (!f) return;
    checkDraft({ customerId: f.customerId ? f.customerId.value : "", staffId: f.staffId.value, serviceId: f.serviceId.value, date: f.date.value, time: f.time.value });
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "fb") {
      e.preventDefault();
      var fd = new FormData(e.target);
      var customerId = fd.get("customerId");
      var name = (fd.get("newName") || "").toString().trim();
      if (draft.mode === "new" && name) {
        var nc = { id: uid("cu"), name_ar: name, name_en: name, phone: (fd.get("newPhone") || "").toString(), notes_ar: "", notes_en: "" };
        state.customers.push(nc);
        customerId = nc.id;
      }
      var svc = service(fd.get("serviceId"));
      var probe = { id: "__new", customerId: customerId, staffId: fd.get("staffId"), serviceId: fd.get("serviceId"), date: fd.get("date"), start: fd.get("time"), status: "booked", note_ar: "", note_en: "" };
      if (!customerId || !svc) { toast(t("required")); return; }
      var clash = conflicts(probe)[0];
      var stf = staffOf(probe.staffId);
      var start = toMin(probe.start), end = start + svc.dur;
      if (stf && (start < toMin(stf.from) || end > toMin(stf.to))) { toast(t("outsideHours", { who: pick(stf, "name"), from: stf.from, to: stf.to })); return; }
      if (clash) { toast(t("conflict", { who: pick(customer(clash.customerId), "name"), time: clash.start })); return; }
      probe.id = uid("b");
      probe.note_ar = (fd.get("note") || "").toString(); probe.note_en = probe.note_ar;
      probe.created = Date.now();
      state.bookings.push(probe);
      save();
      viewDate = probe.date;
      draft = { customerId: "", newName: "", newPhone: "", serviceId: "sv1", staffId: "st1", date: todayISO(), time: "10:00", note: "", mode: "existing" };
      location.hash = "#/schedule";
      render(); toast(t("saved"));
      return;
    }
    if (e.target.id === "fw") {
      e.preventDefault();
      var fd2 = new FormData(e.target);
      var nm = (fd2.get("name") || "").toString().trim();
      if (!nm) { toast(t("required")); return; }
      var sv = service(fd2.get("serviceId"));
      var staffId = fd2.get("staffId");
      var nowM = new Date().getHours() * 60 + new Date().getMinutes();
      var free = nextFree(staffId, todayISO(), nowM, sv.dur);
      if (!free) { toast(t("outsideHours", { who: pick(staffOf(staffId), "name"), from: staffOf(staffId).from, to: staffOf(staffId).to })); return; }
      var cu = { id: uid("cu"), name_ar: nm, name_en: nm, phone: (fd2.get("phone") || "").toString(), notes_ar: "", notes_en: "" };
      state.customers.push(cu);
      state.bookings.push({ id: uid("b"), customerId: cu.id, staffId: staffId, serviceId: sv.id, date: todayISO(), start: free, status: "arrived", note_ar: "", note_en: "", created: Date.now() });
      save(); closeModal(); viewDate = todayISO(); render(); toast(t("saved"));
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !document.getElementById("modal").hidden) closeModal();
  });

  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });

  window.addEventListener("hashchange", render);
  render();
})();
