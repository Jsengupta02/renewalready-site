// Free self-check. Questions come from js/rules.js (generated from data/rules.json).
// Answers are kept in this browser only.
(function () {
  var R = window.RR_RULES, C = window.RR || {};
  var KEY = "rr-check-v1";
  var stage = document.getElementById("stage"), form = document.getElementById("form");
  var results = document.getElementById("results"), bar = document.getElementById("bar");
  var back = document.getElementById("back"), next = document.getElementById("next");
  var error = document.getElementById("error"), title = document.getElementById("title"), intro = document.getElementById("intro");

  var PROFILE = [
    { id: "consumer", q: "Do you sell a subscription to consumers (people buying for themselves, not for a business)?", why: "The rules cover business-to-consumer contracts only.", opts: [["yes", "Yes"], ["no", "No, businesses only"]] },
    { id: "online", q: "Can customers sign up online (website or app)?", why: "Online sign-up brings extra duties, including an online way to leave.", opts: [["yes", "Yes"], ["no", "No"]] },
    { id: "trial", q: "Do you offer a free trial or an introductory price?", why: "A free or discounted period needs its own wording, reminder and cooling-off notice.", opts: [["yes", "Yes"], ["no", "No"]] },
    { id: "annual", q: "Do any plans renew for 12 months or longer at a time?", why: "Annual renewals need two reminders and a cooling-off notice.", opts: [["yes", "Yes"], ["no", "No"]] },
    { id: "digital", q: "Do you supply digital content (streaming, downloads, apps) straight after sign-up?", why: "There is a specific consent rule for digital content.", opts: [["yes", "Yes"], ["no", "No"]] }
  ];
  var ANSWERS = [["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"]];

  var state = { step: 0, profile: {}, answers: {}, done: false };

  function applies(c) {
    var p = state.profile, a = c.applies_if;
    if (!a) return true;
    if (a === "trial_or_annual") return p.trial === "yes" || p.annual === "yes";
    return p[a] === "yes";
  }
  function steps() {
    var s = [{ kind: "profile", title: "About your subscription" }];
    R.areas.forEach(function (a) {
      var cs = R.checks.filter(function (c) { return c.area === a.id && applies(c); });
      if (cs.length) s.push({ kind: "area", area: a, checks: cs, title: a.title });
    });
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }

  function question(name, text, why, opts, value) {
    var h = '<fieldset class="q"><legend>' + esc(text) + "</legend>";
    if (why) h += '<p class="why">' + why + "</p>";
    h += '<div class="opts">';
    opts.forEach(function (o) {
      h += '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (value === o[0] ? " checked" : "") + "> " + o[1] + "</label>";
    });
    return h + "</div></fieldset>";
  }

  function render(focus) {
    var all = steps();
    if (state.done) return renderResults(focus);
    if (state.step >= all.length) state.step = all.length - 1;
    var st = all[state.step], h = "";
    form.hidden = false; results.hidden = true; error.hidden = true;
    title.textContent = "Check your subscription against the 1 January rules";
    intro.hidden = state.step !== 0;
    h += '<p class="small" style="margin-bottom:1rem">Step ' + (state.step + 1) + " of " + all.length + ": " + esc(st.title) + "</p>";
    if (st.kind === "profile") {
      PROFILE.forEach(function (p) { h += question("p_" + p.id, p.q, esc(p.why), p.opts, state.profile[p.id]); });
    } else {
      st.checks.forEach(function (c) {
        h += question("c_" + c.id, c.question, 'Guidance, <span class="ref">' + esc(c.ref) + "</span>", ANSWERS, state.answers[c.id]);
      });
    }
    stage.innerHTML = h;
    back.hidden = state.step === 0;
    next.textContent = state.step === all.length - 1 ? "Show my results" : "Continue";
    bar.style.width = Math.round((state.step / all.length) * 100) + "%";
    if (focus) { title.focus(); window.scrollTo(0, 0); }
  }

  function collect() {
    var all = steps(), st = all[state.step], missing = 0;
    var names = st.kind === "profile" ? PROFILE.map(function (p) { return "p_" + p.id; }) : st.checks.map(function (c) { return "c_" + c.id; });
    names.forEach(function (n) {
      var el = form.querySelector('input[name="' + n + '"]:checked');
      if (!el) { missing++; return; }
      if (n.charAt(0) === "p") state.profile[n.slice(2)] = el.value; else state.answers[n.slice(2)] = el.value;
    });
    return missing;
  }

  form.addEventListener("change", function () { collect(); save(); snap(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var missing = collect();
    if (missing) {
      error.textContent = missing === 1 ? "One question on this step has no answer. Choose an answer to continue." : missing + " questions on this step have no answer. Choose an answer for each to continue.";
      error.hidden = false; return;
    }
    if (state.step === 0 && state.profile.consumer === "no") { state.done = true; save(); snap(); return render(true); }
    if (state.step >= steps().length - 1) state.done = true; else state.step++;
    save(); snap(); render(true);
  });
  back.addEventListener("click", function () { collect(); if (state.step > 0) state.step--; save(); snap(); render(true); });

  function renderResults(focus) {
    form.hidden = true; results.hidden = false; intro.hidden = true; bar.style.width = "100%";
    if (state.profile.consumer === "no") {
      title.textContent = "These rules do not apply to you";
      results.innerHTML = '<div class="panel"><p>Subscriptions sold only to other businesses are outside the subscription contract rules (guidance, question 3). If you also sell to consumers, run the check again for that plan.</p><div class="actions"><button class="btn quiet" id="again" type="button">Start again</button></div></div>';
      document.getElementById("again").addEventListener("click", restart);
      if (focus) title.focus();
      return;
    }
    var list = R.checks.filter(applies), gaps = [], unsure = [], ok = [];
    list.forEach(function (c) { var a = state.answers[c.id]; (a === "yes" ? ok : a === "no" ? gaps : unsure).push(c); });
    title.textContent = gaps.length ? "You have " + gaps.length + (gaps.length === 1 ? " gap" : " gaps") + " to close" : unsure.length ? "No clear gaps, but " + unsure.length + " to confirm" : "No gaps found from your answers";
    var h = '<div class="panel"><div class="score">' +
      '<div class="gap"><b>' + gaps.length + "</b>Gaps</div>" +
      '<div class="unsure"><b>' + unsure.length + "</b>Not sure</div>" +
      '<div class="ok"><b>' + ok.length + "</b>In place</div></div>";
    var serious = gaps.filter(function (c) { return c.implied_term; }).length;
    if (serious) h += '<p style="margin-top:1.1rem">' + serious + " of your gaps " + (serious === 1 ? "is in a duty" : "are in duties") + " where a breach gives the customer a right to cancel for up to 12 months and possibly a refund (guidance, sections 5.1 and 5.3).</p>";
    h += '<p class="small" style="margin-top:0.8rem">This is based only on your own answers. It does not confirm that the items you marked as in place meet the rules.</p>';
    h += '<div class="actions"><button class="btn quiet" id="copy" type="button">Copy results</button><button class="btn quiet" id="again" type="button">Start again</button></div><p class="small" id="copied" role="status" style="margin-top:0.6rem"></p></div>';

    function block(c, tag, label) {
      var s = '<div class="finding"><h3><span class="tag ' + tag + '">' + label + "</span>" + esc(c.title) + ' <span class="ref">' + esc(c.ref) + "</span></h3>";
      s += "<p>" + esc(c.requirement) + "</p>";
      if (tag !== "ok") s += '<p class="fix"><strong>What to change:</strong> ' + esc(c.fix) + "</p>";
      return s + "</div>";
    }
    R.areas.forEach(function (a) {
      var g = gaps.concat(unsure).filter(function (c) { return c.area === a.id; });
      if (!g.length) return;
      h += '<h2 class="area-title">' + esc(a.title) + "</h2>";
      g.forEach(function (c) { h += block(c, state.answers[c.id] === "no" ? "gap" : "unsure", state.answers[c.id] === "no" ? "Gap" : "Not sure"); });
    });
    if (ok.length) {
      h += '<h2 class="area-title">In place, by your answers</h2><ul class="plain">';
      ok.forEach(function (c) { h += "<li>" + esc(c.title) + ' <span class="ref">' + esc(c.ref) + "</span></li>"; });
      h += "</ul>";
    }
    h += '<div class="panel" style="margin-top:2.2rem"><h2 style="font-size:var(--step-2)">Want it checked against your real screens and emails?</h2>' +
      '<p style="margin-top:0.7rem">A flow check reviews your actual sign-up, reminders and cancellation route, marks every point with what we saw, and gives you the wording to use. £' + esc(C.priceCheck) + ", delivered within " + esc(C.turnaround) + ".</p>" +
      '<div class="actions"><a class="btn" href="index.html#prices">See prices and order</a><a class="btn quiet" href="sample-report.html">See a sample report</a></div></div>';
    results.innerHTML = h;
    document.getElementById("again").addEventListener("click", restart);
    document.getElementById("copy").addEventListener("click", function () {
      var t = "Subscription rules self-check (" + new Date().toLocaleDateString("en-GB") + ")\n" + gaps.length + " gaps, " + unsure.length + " not sure, " + ok.length + " in place\n";
      gaps.concat(unsure).forEach(function (c) { t += "\n[" + (state.answers[c.id] === "no" ? "Gap" : "Not sure") + "] " + c.title + " (guidance " + c.ref + ")\n  Rule: " + c.requirement + "\n  Change: " + c.fix + "\n"; });
      var out = document.getElementById("copied");
      try { navigator.clipboard.writeText(t).then(function () { out.textContent = "Results copied."; }, function () { out.textContent = "Copying was blocked by the browser. Select the text on this page instead."; }); }
      catch (e) { out.textContent = "Copying was blocked by the browser. Select the text on this page instead."; }
    });
    if (focus) { title.focus(); window.scrollTo(0, 0); }
  }
  function restart() { state = { step: 0, profile: {}, answers: {}, done: false }; save(); snap(); render(true); }

  var hot = window.claude && window.claude.hot;
  function snap() { try { if (hot && hot.snapshot) hot.snapshot(function () { return state; }); } catch (e) {} }
  function start(d) {
    var s = d && d.profile ? d : null;
    if (!s) { try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; } }
    if (s && s.profile && s.answers) state = { step: s.step | 0, profile: s.profile, answers: s.answers, done: !!s.done };
    snap(); render(false);
  }
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
