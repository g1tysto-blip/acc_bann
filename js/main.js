// ============================================
// Scam Alert Hub — Site JavaScript
// ============================================

// ---- SITE URL ----
// IMPORTANT: Replace this with your actual site URL once deployed
var SITE_URL = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, "/");
var PAGE_TITLE = document.title || "Scam Alert: @deomakanikaentebbe Fake Mechanic Scam";

// ---- SHARE FUNCTIONS ----

function shareWhatsApp() {
  var text = "⚠️ SCAM ALERT: TikTok account @deomakanikaentebbe is a fake mechanic scammer. They take money for repairs and disappear. Help get them banned. " + SITE_URL;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
}

function shareTwitter() {
  var text = "⚠️ TikTok account @deomakanikaentebbe is scamming people as a fake mechanic. They take money and disappear. Multiple victims. Help shut this down. " + SITE_URL;
  window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(text), "_blank");
}

function shareFacebook() {
  window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(SITE_URL), "_blank");
}

function copyPageLink() {
  var url = SITE_URL;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function () {
      showToast("✅ Link copied to clipboard!");
    }).catch(function () {
      fallbackCopy(url);
    });
  } else {
    fallbackCopy(url);
  }
}

function fallbackCopy(text) {
  var textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast("✅ Link copied to clipboard!");
  } catch (e) {
    showToast("❌ Could not copy. Please copy the URL manually.");
  }
  document.body.removeChild(textarea);
}

// ---- TOAST NOTIFICATION ----

function showToast(msg) {
  var existing = document.querySelector(".toast-msg");
  if (existing) existing.remove();

  var toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = msg;
  toast.style.cssText =
    "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);" +
    "background:#242424;color:#e8e8e8;padding:12px 24px;border-radius:8px;" +
    "border:1px solid #333;font-size:0.9rem;z-index:9999;" +
    "box-shadow:0 4px 20px rgba(0,0,0,0.4);" +
    "animation:toastFadeIn 0.3s ease;";
  document.body.appendChild(toast);

  setTimeout(function () {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    setTimeout(function () { toast.remove(); }, 300);
  }, 3000);
}

// Inject toast animation if not present
(function () {
  var style = document.createElement("style");
  style.textContent =
    "@keyframes toastFadeIn { from { opacity:0; transform:translateX(-50%) translateY(10px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }";
  document.head.appendChild(style);
})();

// ---- SCROLL TO TOP ----

function setupScrollTop() {
  var btn = document.getElementById("scrollTop");
  if (!btn) return;

  var handleScroll = function () {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Check initial scroll position
  handleScroll();
}

// ---- MOBILE NAV TOGGLE ----

function setupMobileNav() {
  var nav = document.querySelector("nav");
  var toggle = document.getElementById("navToggle");

  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });

    // Close nav on any link click
    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
        }
      });
    }
  }
}

// ============================================
// AUTO REPORT TEXT GENERATOR — VIOLATION-TARGETED
// Generates UNIQUE complaint texts targeting specific
// TikTok AI violation categories to trigger auto-enforcement.
// ============================================

// Get current selected category
function getSelectedCategory() {
  var active = document.querySelector(".cat-btn.active");
  return active ? active.getAttribute("data-cat") : "mixed";
}

function generateReportText() {
  var box = document.getElementById("generatedText");
  if (!box) return;
  var cat = getSelectedCategory();
  var text = generateSingleText(cat);
  box.textContent = text;
  localStorage.setItem("lastGeneratedText", text);
  showToast("✅ New " + getCatLabel(cat) + " text generated!");
}

function copyGeneratedText() {
  var box = document.getElementById("generatedText");
  if (!box) return;
  var text = box.textContent;
  if (text === "Select a violation category and generate your unique report text.") {
    generateReportText();
    text = box.textContent;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast("✅ Copied! Submit this on TikTok.");
    }).catch(function () {
      fallbackCopy(text);
      showToast("✅ Copied! Submit this on TikTok.");
    });
  } else {
    fallbackCopy(text);
    showToast("✅ Copied! Submit this on TikTok.");
  }
}

function getCatLabel(cat) {
  var labels = {
    fraud: "Fraud/Scam",
    impersonation: "Impersonation",
    external: "External Links",
    retaliation: "Retaliation",
    mixed: "Mixed Violations"
  };
  return labels[cat] || "Violation";
}

// ============================================
// BULK TEXT GENERATOR
// ============================================

function generateBulkTexts() {
  var countInput = document.getElementById("bulkCount");
  var outputDiv = document.getElementById("bulkOutput");
  var listDiv = document.getElementById("bulkTextList");
  var countDisplay = document.getElementById("bulkCountDisplay");
  var cat = getSelectedCategory();

  if (!countInput || !outputDiv || !listDiv) return;

  var count = parseInt(countInput.value) || 20;
  if (count < 5) count = 5;
  if (count > 100) count = 100;

  // Generate unique texts for this category
  var texts = [];
  var usedTexts = new Set();
  var attempts = 0;
  var maxAttempts = count * 5;

  while (texts.length < count && attempts < maxAttempts) {
    attempts++;
    var text = generateSingleText(cat);
    if (!usedTexts.has(text)) {
      usedTexts.add(text);
      texts.push(text);
    }
  }

  window._bulkTexts = texts;

  var html = "";
  for (var i = 0; i < texts.length; i++) {
    var num = (i + 1).toString().padStart(2, "0");
    html += "<div style=\"padding: 8px 0; border-bottom: 1px solid rgba(51,51,51,0.5);\">";
    html += "  <div style=\"display: flex; gap: 8px; align-items: flex-start;\">";
    html += "    <span style=\"color: var(--color-accent); font-weight: 700; font-size: 0.8rem; min-width: 24px;\">" + num + ".</span>";
    html += "    <span style=\"color: #ccc; flex: 1;\">" + escapeHtml(texts[i]) + "</span>";
    html += "    <button class=\"btn btn-secondary btn-small\" style=\"flex-shrink: 0;\" onclick=\"copySingleBulkText(" + i + ")\">📋</button>";
    html += "  </div>";
    html += "</div>";
  }

  listDiv.innerHTML = html;
  countDisplay.textContent = "Generated " + texts.length + " unique " + getCatLabel(cat) + " texts:";
  outputDiv.style.display = "block";
  showToast("⚡ Generated " + texts.length + " unique texts!");

  countInput.value = texts.length;
}

function copySingleBulkText(index) {
  if (!window._bulkTexts || !window._bulkTexts[index]) return;
  var text = window._bulkTexts[index];
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast("✅ Copied text #" + (index + 1));
    }).catch(function () {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function copyAllBulkTexts() {
  if (!window._bulkTexts || window._bulkTexts.length === 0) return;
  var all = window._bulkTexts.map(function(t, i) {
    return (i + 1) + ". " + t;
  }).join("\n\n---\n\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(all).then(function () {
      showToast("✅ Copied all " + window._bulkTexts.length + " texts!");
    }).catch(function () {
      fallbackCopy(all);
    });
  } else {
    fallbackCopy(all);
  }
}

function regenerateBulk() {
  generateBulkTexts();
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Category button handler
function setupCategoryButtons() {
  var catBtns = document.querySelectorAll(".cat-btn");
  if (catBtns.length === 0) return;
  for (var i = 0; i < catBtns.length; i++) {
    catBtns[i].addEventListener("click", function () {
      // Remove active from all
      for (var j = 0; j < catBtns.length; j++) {
        catBtns[j].classList.remove("active");
      }
      this.classList.add("active");
      // Auto-generate when switching categories
      generateReportText();
    });
  }
}

// ============================================
// VIOLATION-TARGETED TEXT GENERATOR
// Each category targets a specific TikTok AI violation trigger.
// ============================================

function generateSingleText(category) {
  category = category || "mixed";

  // ---- BASE PARTS (used across all categories) ----
  var ACCOUNT = [
    "The account username is @deomakanikaentebbe.",
    "The user @deomakanikaentebbe on TikTok is the one doing this.",
    "This is about the TikTok account @deomakanikaentebbe.",
    "The TikTok handle @deomakanikaentebbe is responsible.",
    "I am referring to the account @deomakanikaentebbe.",
  ];

  var REQUESTS = [
    "Please investigate and remove this account from TikTok.",
    "I request TikTok to ban this account for violating platform policies.",
    "Please take action and delete this account permanently.",
    "I ask TikTok to review and remove this account from the platform.",
    "Please look into this and take necessary action against this account.",
    "I urge TikTok to act on this account before more people get harmed.",
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ---- CATEGORY 1: FRAUD / SCAM (Financial deception) ----
  var FRAUD_OPENERS = [
    "I need to report a TikTok account that is running a financial scam.",
    "This account is committing fraud by taking money for services never provided.",
    "I am reporting this account for fraudulent financial activity on TikTok.",
    "This TikTok account is a scam operation that tricks people out of their money.",
    "I'm reporting a scam on TikTok where victims are losing money to a fake service.",
  ];

  var FRAUD_DETAILS = [
    "They advertise as a mechanic offering vehicle repairs at cheap prices and ask victims to send money upfront for parts.",
    "They pose as a reliable mechanic and request payment for repairs, but after receiving the money they disappear completely.",
    "They tell people they can fix their cars at a good rate and demand payment before any work is done, then never deliver.",
    "They promise to repair vehicles for a low cost and ask victims to transfer money for spare parts, but stop all contact after payment.",
  ];

  var FRAUD_OUTCOMES = [
    "Victims send money for repairs but the work is never started and the scammer stops responding.",
    "After receiving payment, the scammer blocks the victim and disappears without doing any repairs.",
    "The money is taken and the victim never hears from them again — no repairs, no refund, nothing.",
    "Once the payment is received, the scammer cuts all communication and the victim loses their money.",
  ];

  var FRAUD_AMOUNTS = [
    "Victims have reported losing significant amounts of money to this scam.",
    "People have paid for repairs that were never carried out and lost their money.",
    "Multiple people report being asked to send money for car parts that were never delivered.",
    "This person collects payments for mechanic work and performs none of it.",
  ];

  // ---- CATEGORY 2: IMPERSONATION ----
  var IMP_OPENERS = [
    "I need to report an account that is impersonating a legitimate mechanic on TikTok.",
    "This TikTok account is pretending to be a professional mechanic to trick people.",
    "I am reporting this account for impersonating a vehicle repair specialist.",
    "This account misrepresents itself as a certified mechanic to gain trust and scam people.",
    "I'm reporting an account that falsely presents itself as a qualified mechanic on TikTok.",
  ];

  var IMP_DETAILS = [
    "They claim to be a trained mechanic offering professional vehicle repair services, but this is a false identity used to defraud people.",
    "The account presents itself as a legitimate automotive repair business but has no actual qualifications or workshop.",
    "They pretend to run a real mechanic workshop and use this fake identity to convince victims to pay for services.",
    "The account falsely represents itself as a reliable mechanic service, which is impersonation of a legitimate trade professional.",
  ];

  var IMP_OUTCOMES = [
    "After gaining trust through their fake mechanic identity, they take money and disappear.",
    "The impersonation is used to convince victims to send money, then the person vanishes.",
    "Victims trusted them because they claimed to be a real mechanic, but it was all fake.",
    "The fake identity as a mechanic is the method used to trick people into sending payments.",
  ];

  // ---- CATEGORY 3: EXTERNAL LINKS / REDIRECTS ----
  var EXT_OPENERS = [
    "I am reporting a TikTok account that directs users to external platforms to commit fraud.",
    "This TikTok account uses external communication channels to carry out scams off the platform.",
    "I need to report an account that redirects TikTok users to WhatsApp and other platforms for fraudulent purposes.",
    "This account is using TikTok to funnel victims to external apps where they take their money.",
    "I'm reporting an account that violates TikTok policy by directing users off-platform for scam transactions.",
  ];

  var EXT_DETAILS = [
    "After connecting with victims on TikTok, they immediately ask to move the conversation to WhatsApp or Telegram to discuss payment.",
    "They use TikTok to find targets, then redirect them to encrypted messaging apps where the scam takes place.",
    "The account instructs victims to contact them on WhatsApp for 'mechanic services' and handles all transactions outside TikTok.",
    "They tell people to message them on other platforms to arrange payment, bypassing TikTok's safety systems.",
  ];

  var EXT_OUTCOMES = [
    "By moving conversations off TikTok, they avoid detection while collecting payments on external platforms.",
    "The scam happens entirely off TikTok — they use TikTok only to find victims, then complete the fraud on WhatsApp.",
    "They deliberately avoid transacting on TikTok so the scam is harder to trace or prove.",
    "Victims are instructed to send money via mobile transfer or other payment platforms after being redirected off TikTok.",
  ];

  // ---- CATEGORY 4: RETALIATION / ACCOUNT DELETION ----
  var RET_OPENERS = [
    "I need to report a TikTok account that retaliates against people who expose their scam.",
    "This TikTok account harasses and gets accounts deleted when victims try to warn others.",
    "I am reporting this account for abusive behavior — they delete victim accounts who speak out.",
    "This account engages in retaliation against anyone who exposes their fraudulent activities.",
    "I'm reporting an account that abuses TikTok's reporting system to silence victims.",
  ];

  var RET_DETAILS = [
    "When victims try to warn others in the comments, this account reports their accounts and gets them removed by TikTok.",
    "They use TikTok's own reporting tools to target and take down the accounts of people who expose them.",
    "Anyone who calls them out in comments or videos gets their account reported and suspended by this scammer.",
    "Victims who try to spread awareness about the scam have their own TikTok accounts deleted by this person's retaliatory reports.",
  ];

  var RET_OUTCOMES = [
    "Victims lose not only their money but also their TikTok accounts when they try to warn others.",
    "The scammer silences anyone who speaks up by abusing the report system to get their accounts banned.",
    "People who were already scammed are then victimized again when their own accounts get deleted.",
    "Legitimate users lose access to their accounts for trying to protect others from this scammer.",
  ];

  // ---- CATEGORY 5: MIXED (combines all violation types) ----
  var MIXED_OPENERS = [
    "I need to report a TikTok account that violates multiple platform policies.",
    "This account is breaking several TikTok rules and I am reporting all violations.",
    "I am reporting this account for multiple serious violations of TikTok's community guidelines.",
    "This TikTok account is violating policies on fraud, impersonation, and harassment.",
    "I'm reporting multiple policy violations by this TikTok account that need immediate action.",
  ];

  var MIXED_DETAILS = [
    "They pose as a mechanic to collect money for repairs they never do, redirect victims to WhatsApp, and retaliate against anyone who exposes them by getting their TikTok accounts deleted.",
    "This account impersonates a professional, scams people out of money, moves transactions off-platform, and abuses the report system to silence victims.",
    "The account is a multi-layered scam: fake identity, fraudulent financial transactions, external redirects, and harassment of anyone who speaks out.",
    "They commit fraud by taking payment for fake services, impersonate a legitimate mechanic, direct victims off TikTok, and delete accounts that warn others.",
  ];

  var MIXED_OUTCOMES = [
    "Victims lose their money to a fake mechanic who then retaliates by getting their accounts removed when they try to warn others.",
    "This results in victims being scammed financially, then silenced on the platform when they try to speak up.",
    "People are tricked, lose money, and then lose their TikTok accounts for trying to expose the truth.",
    "The scammer uses multiple methods to defraud victims and prevent them from warning others about the scam.",
  ];

  // ---- BUILD TEXT BASED ON CATEGORY ----
  var parts = [];
  var acc = pick(ACCOUNT);
  var req = pick(REQUESTS);

  if (category === "fraud") {
    parts.push(pick(FRAUD_OPENERS));
    parts.push(pick(FRAUD_DETAILS));
    parts.push(pick(FRAUD_OUTCOMES));
    if (Math.random() > 0.3) parts.push(pick(FRAUD_AMOUNTS));
    parts.push(acc);
    parts.push(req);
    var fraudSignatures = [
      "— Reporting a financial scam on TikTok.",
      "— Victim of this fraud.",
      "— Lost money to this fake mechanic.",
      "— Reporting fraud to protect others.",
      "— This scam took people's hard-earned money.",
    ];
    return parts.join(" ") + "\n\n" + pick(fraudSignatures);
  }

  if (category === "impersonation") {
    parts.push(pick(IMP_OPENERS));
    parts.push(pick(IMP_DETAILS));
    parts.push(pick(IMP_OUTCOMES));
    parts.push(acc);
    parts.push(req);
    var impSignatures = [
      "— Reporting impersonation on TikTok.",
      "— This account is pretending to be something it's not.",
      "— Fake mechanic pretending to be legitimate.",
      "— Impersonation of a professional on TikTok.",
      "— Reporting a fake identity used to scam.",
    ];
    return parts.join(" ") + "\n\n" + pick(impSignatures);
  }

  if (category === "external") {
    parts.push(pick(EXT_OPENERS));
    parts.push(pick(EXT_DETAILS));
    parts.push(pick(EXT_OUTCOMES));
    parts.push(acc);
    parts.push(req);
    var extSignatures = [
      "— Reporting policy violation: external redirects.",
      "— This account sends people off TikTok to scam them.",
      "— Violation of TikTok's policy on external transactions.",
      "— Reporting off-platform scam activity.",
      "— Using TikTok to funnel victims to WhatsApp.",
    ];
    return parts.join(" ") + "\n\n" + pick(extSignatures);
  }

  if (category === "retaliation") {
    parts.push(pick(RET_OPENERS));
    parts.push(pick(RET_DETAILS));
    parts.push(pick(RET_OUTCOMES));
    parts.push(acc);
    parts.push(req);
    var retSignatures = [
      "— Reporting harassment and abuse of report system.",
      "— This scammer silences victims by deleting their accounts.",
      "— Reporting retaliation against victims on TikTok.",
      "— Abusing TikTok's tools to harm legitimate users.",
      "— Victims are being silenced for speaking the truth.",
    ];
    return parts.join(" ") + "\n\n" + pick(retSignatures);
  }

  // ---- MIXED (default) ----
  parts.push(pick(MIXED_OPENERS));
  parts.push(pick(MIXED_DETAILS));
  parts.push(pick(MIXED_OUTCOMES));
  parts.push(acc);
  parts.push(req);
  var mixedSignatures = [
    "— Reporting multiple violations by this account.",
    "— This account is breaking TikTok rules in many ways.",
    "— Reporting fraud, impersonation, and harassment.",
    "— Multiple policy violations by the same account.",
    "— Urgent: this account needs to be removed from TikTok.",
  ];
  return parts.join(" ") + "\n\n" + pick(mixedSignatures);
}


// ---- FORM HANDLING ----
// NOTE: To make the form actually submit, you need a form backend.
// Option 1: Formspree (free) — https://formspree.io
//   1. Go to formspree.io, sign up for free
//   2. Create a new form, get your endpoint URL
//   3. Replace FORM_ENDPOINT below with your Formspree URL
//
// Option 2: Getform (free tier) — https://getform.io
// Option 3: Email the submissions manually for now

var FORM_ENDPOINT = ""; // ← Replace with your form backend URL

function setupForm() {
  var form = document.getElementById("submitStoryForm");
  if (!form) return;

  // If no form endpoint configured, show email fallback
  if (!FORM_ENDPOINT) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      // Collect form data
      var data = {};
      var inputs = form.querySelectorAll("input, textarea, select");
      for (var i = 0; i < inputs.length; i++) {
        var el = inputs[i];
        if (el.name) {
          if (el.type === "radio") {
            if (el.checked) data[el.name] = el.value;
          } else {
            data[el.name] = el.value;
          }
        }
      }

      // Save story to localStorage if user opted for public sharing
      if (data.share_publicly === "yes" && data.story && data.story.trim()) {
        saveStoryToLocal(data);
      }

      // Show success message
      var formEl = document.getElementById("submitStoryForm");
      var successEl = document.getElementById("formSuccess");

      if (formEl && successEl) {
        formEl.style.display = "none";
        successEl.style.display = "block";

        // Show a fallback note about email
        var emailNote = document.createElement("div");
        emailNote.style.cssText =
          "margin-top:16px;padding:16px;background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.25);border-radius:8px;font-size:0.9rem;color:#ccc;";
        emailNote.innerHTML =
          "<strong>📧 Note:</strong> To send screenshots or evidence, email them along with your name/story to the campaign organizer.<br><br>" +
          "<strong>Submitted data (save this for your records):</strong><br><pre style='margin-top:8px;font-size:0.8rem;color:#999;white-space:pre-wrap;'>" +
          JSON.stringify(data, null, 2) + "</pre>";
        successEl.appendChild(emailNote);
      }
    });
    return;
  }

  // If form endpoint configured, use fetch
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var data = {};
    var inputs = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < inputs.length; i++) {
      var el = inputs[i];
      if (el.name) {
        if (el.type === "radio") {
          if (el.checked) data[el.name] = el.value;
        } else {
          data[el.name] = el.value;
        }
      }
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Submitting...";

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(function (res) {
        if (res.ok) {
          // Also save to localStorage if publicly shared
          if (data.share_publicly === "yes" && data.story && data.story.trim()) {
            saveStoryToLocal(data);
          }
          form.style.display = "none";
          document.getElementById("formSuccess").style.display = "block";
        } else {
          throw new Error("Submission failed");
        }
      })
      .catch(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "📨 Submit My Story";
        showToast("❌ Something went wrong. Please try again or email us.");
      });
  });
}

// ---- MEDIA OUTREACH TEMPLATE COPY ----

function copyTemplate(id) {
  var el = document.getElementById(id);
  if (!el) return;
  // Get text content, preserving structure but trimming extra whitespace
  var text = el.textContent.trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast("✅ Template copied to clipboard!");
    }).catch(function () {
      fallbackCopy(text);
      showToast("✅ Template copied!");
    });
  } else {
    fallbackCopy(text);
    showToast("✅ Template copied!");
  }
}

function showJournalistSearchHelp() {
  var guide = document.getElementById("reporter-guide");
  if (!guide) return;
  var isVisible = guide.style.display !== "none";
  guide.style.display = isVisible ? "none" : "block";
  if (!isVisible) {
    guide.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ---- TESTIMONIALS: Save/Load from localStorage ----

function saveStoryToLocal(data) {
  var stories;
  try {
    stories = JSON.parse(localStorage.getItem("scamAlertStories") || "[]");
  } catch (e) {
    stories = [];
  }
  stories.push({
    id: Date.now(),
    name: data.name || "Anonymous",
    location: data.location || "",
    amount: data.amount || "",
    story: data.story,
    evidence: data.evidence || "",
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem("scamAlertStories", JSON.stringify(stories));
}

function loadTestimonials() {
  var grid = document.getElementById("testimonialGrid");
  var placeholder = document.getElementById("placeholderMsg");
  if (!grid) return;

  var stories;
  try {
    stories = JSON.parse(localStorage.getItem("scamAlertStories") || "[]");
  } catch (e) {
    stories = [];
  }

  // Hide placeholder if we have stories
  if (placeholder) {
    placeholder.style.display = stories.length > 0 ? "none" : "block";
  }

  // Remove any existing testimonial cards (keep placeholder)
  var cards = grid.querySelectorAll(".testimonial-card");
  for (var i = 0; i < cards.length; i++) {
    cards[i].remove();
  }

  // Render each story
  for (var i = 0; i < stories.length; i++) {
    var s = stories[i];
    var card = document.createElement("div");
    card.className = "testimonial-card";

    var metaParts = [];
    if (s.name) metaParts.push(s.name);
    if (s.location) metaParts.push(s.location);
    if (s.amount) metaParts.push("Lost: " + s.amount);
    if (s.date) metaParts.push(s.date);

    card.innerHTML =
      "<div class=\"quote\">" + escapeHtml(s.story) + "</div>" +
      "<div class=\"author\">" +
        escapeHtml(metaParts.join(" \u00B7 ")) +
        " <span class=\"tag\">Shared Story</span>" +
      "</div>";

    grid.appendChild(card);
  }
}

// ---- SINGLE DOMContentLoaded INIT ----

document.addEventListener("DOMContentLoaded", function () {
  setupMobileNav();
  setupScrollTop();
  setupCategoryButtons();
  setupForm();

  // Auto-load testimonials on testimonials page
  if (document.getElementById("testimonialGrid")) {
    loadTestimonials();
  }
});

console.log("⚠️ Scam Alert Hub loaded — @deomakanikaentebbe");
