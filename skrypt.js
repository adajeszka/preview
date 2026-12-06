(function () {
  document.documentElement.lang = "pl";

  var przyciski = document.querySelectorAll(".prototyp button");
  function ustaw(v) {
    if (v !== "nie") v = "tak";
    document.documentElement.setAttribute("data-bebas", v);
    przyciski.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.bebas === v)); });
    try { localStorage.setItem("admedia-bebas", v); } catch (e) {}
  }
  var start = "tak";
  try { start = localStorage.getItem("admedia-bebas") || "tak"; } catch (e) {}
  ustaw(start);
  przyciski.forEach(function (b) { b.addEventListener("click", function () { ustaw(b.dataset.bebas); }); });

  document.querySelectorAll("[data-pakiet]").forEach(function (a) {
    a.addEventListener("click", function () {
      var s = document.getElementById("pakiet");
      if (s) s.value = a.dataset.pakiet;
    });
  });

  var formularz = document.getElementById("formularz");
  if (formularz) formularz.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = document.getElementById("status");
    status.textContent = "To prototyp, więc nic nie zostało wysłane. Na stronie w WordPressie ten formularz trafi na skrzynkę AdMedia.";
    status.hidden = false;
  });

  // Polski skład: jednoliterowe słowa nie zostają na końcu wiersza. Sklejamy je z następnym
  // słowem przez white-space: nowrap zamiast twardej spacji.
  var chodzik = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      return (p === "SCRIPT" || p === "STYLE" || p === "OPTION" || p === "TEXTAREA") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  var wezly = [], wezel;
  while ((wezel = chodzik.nextNode())) wezly.push(wezel);
  wezly.forEach(function (n) {
    var t = n.nodeValue, wzor = /(^|[\s("])([aiouwzAIOUWZ](?:\s+[aiouwzAIOUWZ](?=\s))*)\s+(\S+)/g;
    var m, ostatni = 0, kawalki = document.createDocumentFragment(), zmiana = false;
    while ((m = wzor.exec(t))) {
      var poczatek = m.index + m[1].length;
      kawalki.appendChild(document.createTextNode(t.slice(ostatni, poczatek)));
      var s = document.createElement("span");
      s.className = "nw";
      s.textContent = m[2].replace(/\s+/g, " ") + " " + m[3];
      kawalki.appendChild(s);
      ostatni = m.index + m[0].length;
      zmiana = true;
    }
    if (!zmiana) return;
    kawalki.appendChild(document.createTextNode(t.slice(ostatni)));
    n.parentNode.replaceChild(kawalki, n);
  });
})();
