(function () {
  "use strict";

  const STORAGE_KEY = "madrasati-unit-two-lesson-two-v1";
  const activities = window.SOURCE_ACTIVITIES || [];
  const metadata = window.SOURCE_METADATA || {};
  const root = document.getElementById("app");

  const defaultState = () => ({
    version: 1,
    view: "home",
    started: false,
    submitted: false,
    current: 0,
    student: { name: "", school: "" },
    answers: {},
    matches: {},
    ui: { theme: "light", activeInputId: "", activeLeftId: "" },
    submittedAt: ""
  });

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.version === 1) {
        return {
          ...defaultState(),
          ...saved,
          student: { ...defaultState().student, ...(saved.student || {}) },
          answers: saved.answers || {},
          matches: saved.matches || {},
          ui: { ...defaultState().ui, ...(saved.ui || {}) }
        };
      }
    } catch (error) {
      console.warn("Could not restore local attempt.", error);
    }
    return defaultState();
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function resetAttempt() {
    const theme = state.ui.theme;
    state = defaultState();
    state.ui.theme = theme;
    saveState();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[.,;:!?]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function fixed(value, decimals = 0) {
    return Number(value || 0).toFixed(decimals);
  }

  function currentActivity() {
    return activities[state.current] || activities[0];
  }

  function activityComponents(activity) {
    if (!activity) return [];
    if (activity.type === "matching") {
      return activity.left.map((left) => ({
        id: left.id,
        kind: "matching",
        answer: left.answer,
        maxMarks: left.maxMarks || 0,
        text: left.text
      }));
    }
    if (activity.type === "verb-table") {
      const list = [];
      activity.rows.forEach((row) => {
        if (!row.sample) {
          list.push({ id: row.pastId, kind: "fill", answer: row.past, maxMarks: row.pastMarks || 1, text: `${row.base} — Past Simple` });
          list.push({ id: row.partId, kind: "fill", answer: row.participle, maxMarks: row.partMarks || 1, text: `${row.base} — Past Participle` });
        }
      });
      return list;
    }
    return activity.items || [];
  }

  function allComponents() {
    return activities.flatMap(activityComponents);
  }

  function answerCount() {
    return allComponents().length;
  }

  function gradedComponents() {
    return allComponents().filter((component) => Number(component.maxMarks || 0) > 0);
  }

  function answeredComponents() {
    return activities.reduce((total, activity) => {
      if (activity.type === "matching") return total + Object.keys(state.matches[activity.id] || {}).length;
      return total + activityComponents(activity).filter((component) => normalize(state.answers[component.id])).length;
    }, 0);
  }

  function progressPercent() {
    return answerCount() ? Math.round((answeredComponents() / answerCount()) * 100) : 0;
  }

  function isActivityComplete(activity) {
    if (activity.type === "matching") {
      return Object.keys(state.matches[activity.id] || {}).length === activity.left.length;
    }
    return activityComponents(activity).every((component) => normalize(state.answers[component.id]));
  }

  function isCorrect(activity, component) {
    if (component.kind === "manual" || component.maxMarks === 0) return null;
    if (component.kind === "matching") {
      return (state.matches[activity.id] || {})[component.id] === component.answer;
    }
    if (component.kind === "accepted-answer") {
      return (component.answers || []).some((answer) => normalize(state.answers[component.id]) === normalize(answer));
    }
    return normalize(state.answers[component.id]) === normalize(component.answer);
  }

  function calculateResults() {
    let score = 0;
    let max = 0;
    const activitiesResult = activities.map((activity) => {
      const components = activityComponents(activity).map((component) => {
        const correct = isCorrect(activity, component);
        const marks = Number(component.maxMarks || 0);
        max += marks;
        const earned = correct === true ? marks : 0;
        score += earned;
        return { component, correct, earned };
      });
      return { activity, components };
    });
    return {
      score: Number(score.toFixed(2)),
      maximum: Number(max.toFixed(2)),
      percentage: max ? Number(((score / max) * 100).toFixed(2)) : 0,
      activitiesResult
    };
  }

  function renderLogo(className = "") {
    return `<img class="madrasati-logo ${className}" src="./assets/images/madrasati-logo.png" alt="شعار منصة مدرسي">`;
  }

  function renderTopbar() {
    return `
      <header class="topbar">
        <button class="brand" type="button" data-action="home" aria-label="العودة إلى الصفحة الرئيسية">
          ${renderLogo("top-logo")}
          <span class="brand-text">
            <b>منصة مدرسي</b>
            <small dir="ltr">Interactive English Practice</small>
          </span>
        </button>
        <div class="top-actions">
          ${state.started && !state.submitted ? `<button type="button" class="plain-button" data-action="home">الرئيسية</button>` : ""}
          <button type="button" class="theme-button" data-action="theme" aria-label="تبديل المظهر">
            <span aria-hidden="true">${state.ui.theme === "dark" ? "☀" : "◐"}</span>
            <span>${state.ui.theme === "dark" ? "فاتح" : "داكن"}</span>
          </button>
        </div>
      </header>
    `;
  }

  function renderHome() {
    root.innerHTML = `
      ${renderTopbar()}
      <main class="home-page">
        <section class="hero-panel">
          <div class="hero-content">
            <span class="eyebrow" dir="ltr">${escapeHtml(metadata.unit || "UNIT TWO")} · ${escapeHtml(metadata.lesson || "LESSON 2")}</span>
            <h1>تدريب تفاعلي</h1>
            <p>أكمل أنشطة الدرس بالترتيب نفسه، ثم راجع نتيجتك وإجاباتك.</p>
            <div class="hero-stats" dir="ltr">
              <div><span>Activities</span><strong>${fixed(metadata.totalActivities || activities.length)}</strong></div>
              <div><span>Answers</span><strong>${fixed(metadata.totalComponents || answerCount())}</strong></div>
              <div><span>Total</span><strong>${fixed(metadata.totalMarks || 100, 2)}</strong></div>
            </div>
          </div>
          <div class="hero-logo-card">${renderLogo("hero-logo")}</div>
        </section>

        <section class="start-card">
          <div class="section-heading">
            <div>
              <span class="eyebrow">بدء التدريب</span>
              <h2>بيانات الطالب اختيارية</h2>
              <p>يمكنك البدء مباشرة بدون كتابة الاسم أو المدرسة.</p>
            </div>
            <span class="optional-pill">اختياري</span>
          </div>
          <div class="optional-fields">
            <label>
              <span>اسم الطالب <em>(اختياري)</em></span>
              <input id="student-name" type="text" autocomplete="name" value="${escapeHtml(state.student.name)}">
            </label>
            <label>
              <span>اسم المدرسة <em>(اختياري)</em></span>
              <input id="school-name" type="text" value="${escapeHtml(state.student.school)}">
            </label>
          </div>
          <div class="home-actions">
            ${state.started && !state.submitted
              ? `<button class="secondary-button" type="button" data-action="reset">بدء محاولة جديدة</button><button class="primary-button" type="button" data-action="continue">استئناف التدريب</button>`
              : `<button class="primary-button" type="button" data-action="start">ابدأ التدريب</button>`}
          </div>
        </section>
      </main>
    `;
  }

  function sourceLabel(activity) {
    if (!activity.sourceExerciseLabel) return "";
    return `<span class="source-label">${escapeHtml(activity.sourceExerciseLabel)}</span>`;
  }

  function renderInstruction(activity) {
    const english = activity.instruction ? `<div class="instruction-english" dir="ltr" lang="en">${escapeHtml(activity.instruction)}</div>` : "";
    const arabic = activity.arabicInstruction ? `<div class="instruction-arabic">${escapeHtml(activity.arabicInstruction)}</div>` : "";
    if (!english && !arabic) return "";
    return `<div class="instruction-box">${english}${arabic}</div>`;
  }

  function renderWordBox(activity) {
    return `
      <section class="word-box" dir="ltr" lang="en">
        <div class="word-box-title"><span>Word Box</span><small>Choose a field, then select a word or phrase.</small></div>
        <div class="word-bank">
          ${activity.wordBank.map((word) => `<button class="word-chip" type="button" data-action="word" data-word="${escapeHtml(word)}" ${state.submitted ? "disabled" : ""}>${escapeHtml(word)}</button>`).join("")}
        </div>
      </section>
    `;
  }

  function answerInput(item, className = "inline-input") {
    const value = state.answers[item.id] || "";
    const width = Math.max(102, Math.min(300, String(item.answer || "").length * 9 + 52));
    return `<input class="${className}" style="--input-width:${width}px" data-answer-id="${escapeHtml(item.id)}" value="${escapeHtml(value)}" ${state.submitted ? "disabled" : ""} aria-label="Answer ${escapeHtml(item.number || "")}">`;
  }

  function renderFillList(activity, includeWordBox = false) {
    return `
      ${includeWordBox ? renderWordBox(activity) : ""}
      <div class="question-list" dir="ltr" lang="en">
        ${activity.items.map((item) => `
          <article class="question-row">
            <span class="question-number">${fixed(item.number)}</span>
            <div class="question-content">
              <p class="english-line">${escapeHtml(item.before)}${answerInput(item)}${escapeHtml(item.after)}</p>
              ${item.arabicBefore !== undefined ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabicBefore)}<span class="arabic-blank">&nbsp;</span>${escapeHtml(item.arabicAfter)}</p>` : ""}
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderShortAnswerList(activity) {
    return `
      <div class="question-list qa-list" dir="ltr" lang="en">
        ${activity.items.map((item) => `
          <article class="question-row qa-row">
            <span class="question-number">${fixed(item.number)}</span>
            <div class="question-content">
              <p class="english-line question-prompt">${escapeHtml(item.question)}</p>
              ${item.arabic ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabic)}</p>` : ""}
              <input class="wide-input" data-answer-id="${escapeHtml(item.id)}" value="${escapeHtml(state.answers[item.id] || "")}" ${state.submitted ? "disabled" : ""} aria-label="Answer ${fixed(item.number)}">
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderChoiceList(activity) {
    return `
      <div class="question-list" dir="ltr" lang="en">
        ${activity.items.map((item) => {
          const selected = state.answers[item.id] || "";
          return `
            <article class="question-row choice-row">
              <span class="question-number">${fixed(item.number)}</span>
              <div class="question-content">
                <p class="english-line">${escapeHtml(item.before)}<span class="choice-group">${item.options.map((option) => `<button type="button" class="choice-button ${selected === option ? "is-selected" : ""}" data-action="choice" data-answer-id="${escapeHtml(item.id)}" data-choice="${escapeHtml(option)}" ${state.submitted ? "disabled" : ""}>${escapeHtml(option)}</button>`).join('<span class="choice-divider">/</span>')}</span>${escapeHtml(item.after)}</p>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderMatching(activity) {
    const selectedLeft = state.ui.activeLeftId;
    const matched = state.matches[activity.id] || {};
    const usedRightIds = Object.values(matched);
    return `
      <div class="matching-note">اضغط بداية الجملة أو العبارة من العمود الأول، ثم اختر المطابقة من العمود الثاني.</div>
      <section class="matching-grid" dir="ltr" lang="en">
        <div class="matching-column">
          <h3>${escapeHtml(activity.leftHeading || "List A")}</h3>
          <div class="matching-items">
            ${activity.left.map((left) => {
              const current = matched[left.id];
              const right = current ? activity.right.find((item) => item.id === current) : null;
              return `<button type="button" class="match-left ${selectedLeft === left.id ? "is-selected" : ""}" data-action="select-left" data-left-id="${escapeHtml(left.id)}" ${state.submitted ? "disabled" : ""}><span class="match-id">${fixed(left.number)}</span><span>${escapeHtml(left.text)}</span><span class="match-status">${right ? escapeHtml(right.label) : "?"}</span></button>`;
            }).join("")}
          </div>
        </div>
        <div class="matching-column">
          <h3>${escapeHtml(activity.rightHeading || "List B")}</h3>
          <div class="matching-items">
            ${activity.right.map((right) => `<button type="button" class="match-right ${usedRightIds.includes(right.id) ? "is-used" : ""}" data-action="select-right" data-right-id="${escapeHtml(right.id)}" ${state.submitted ? "disabled" : ""}><span class="match-letter">${escapeHtml(right.label)}</span><span>${escapeHtml(right.text)}</span></button>`).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderMixed(activity) {
    return `
      <div class="mixed-list" dir="ltr" lang="en">
        ${activity.items.map((item) => {
          const base = `<span class="question-number">${fixed(item.number)}</span>`;
          if (item.kind === "fill") {
            return `<article class="question-row mixed-row">${base}<div class="question-content">${item.question ? `<p class="english-line question-prompt">${escapeHtml(item.question)}</p>` : ""}${item.arabicQuestion ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabicQuestion)}</p>` : ""}<p class="english-line">${escapeHtml(item.before)}${answerInput(item)}${escapeHtml(item.after)}</p>${item.arabicBefore !== undefined ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabicBefore)}<span class="arabic-blank">&nbsp;</span>${escapeHtml(item.arabicAfter)}</p>` : ""}</div></article>`;
          }
          if (item.kind === "choice") {
            const selected = state.answers[item.id] || "";
            return `<article class="question-row mixed-row">${base}<div class="question-content"><p class="english-line question-prompt">${escapeHtml(item.prompt)}</p>${item.arabicPrompt ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabicPrompt)}</p>` : ""}<div class="choice-row-buttons">${item.options.map((option) => `<button type="button" class="choice-card ${selected === option ? "is-selected" : ""}" data-action="choice" data-answer-id="${escapeHtml(item.id)}" data-choice="${escapeHtml(option)}" ${state.submitted ? "disabled" : ""}>${escapeHtml(option)}</button>`).join("")}</div></div></article>`;
          }
          if (item.kind === "accepted-answer") {
            return `<article class="question-row mixed-row">${base}<div class="question-content"><p class="english-line question-prompt">${escapeHtml(item.question)}</p><p class="arabic-line" dir="rtl">${escapeHtml(item.arabicQuestion)}</p><textarea class="wide-input answer-area" data-answer-id="${escapeHtml(item.id)}" ${state.submitted ? "disabled" : ""}></textarea></div></article>`;
          }
          return `<article class="question-row mixed-row">${base}<div class="question-content"><p class="english-line question-prompt">${escapeHtml(item.question)}</p>${item.arabicQuestion ? `<p class="arabic-line" dir="rtl">${escapeHtml(item.arabicQuestion)}</p>` : ""}<input class="wide-input" data-answer-id="${escapeHtml(item.id)}" value="${escapeHtml(state.answers[item.id] || "")}" ${state.submitted ? "disabled" : ""}></div></article>`;
        }).join("")}
      </div>
    `;
  }

  function renderVerbTable(activity) {
    return `
      <div class="table-note">أكمل الخانات الفارغة. تُصحَّح الإجابات وفق مفتاح الإجابة المرفق لهذا النشاط.</div>
      <div class="verb-table-wrap" dir="ltr" lang="en">
        <table class="verb-table">
          <thead><tr><th>Base Form</th><th>Past Simple</th><th>Past Participle</th></tr></thead>
          <tbody>
            ${activity.rows.map((row) => `
              <tr>
                <td>${escapeHtml(row.base)}</td>
                <td>${row.sample ? escapeHtml(row.past) : `<input data-answer-id="${escapeHtml(row.pastId)}" value="${escapeHtml(state.answers[row.pastId] || "")}" ${state.submitted ? "disabled" : ""} aria-label="${escapeHtml(row.base)} past simple">`}</td>
                <td>${row.sample ? escapeHtml(row.participle) : `<input data-answer-id="${escapeHtml(row.partId)}" value="${escapeHtml(state.answers[row.partId] || "")}" ${state.submitted ? "disabled" : ""} aria-label="${escapeHtml(row.base)} past participle">`}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderActivityBody(activity) {
    if (activity.type === "matching") return renderMatching(activity);
    if (activity.type === "wordbox-fill") return renderFillList(activity, true);
    if (activity.type === "short-answer") return renderShortAnswerList(activity);
    if (activity.type === "fill") return renderFillList(activity, false);
    if (activity.type === "mixed") return renderMixed(activity);
    if (activity.type === "choice") return renderChoiceList(activity);
    if (activity.type === "verb-table") return renderVerbTable(activity);
    return "";
  }

  function renderExam() {
    const activity = currentActivity();
    const complete = isActivityComplete(activity);
    root.innerHTML = `
      ${renderTopbar()}
      <main class="exam-layout">
        <section class="activity-card ${complete ? "is-complete" : ""}">
          <div class="activity-head">
            <div>
              ${sourceLabel(activity)}
              <div class="activity-meta"><span>النشاط ${fixed(state.current + 1)} من ${fixed(activities.length)}</span><span dir="ltr">Source page ${fixed(activity.sourcePage)}</span></div>
            </div>
            <span class="activity-status">${complete ? "مكتمل" : "قيد الحل"}</span>
          </div>
          ${renderInstruction(activity)}
          <div class="activity-body">${renderActivityBody(activity)}</div>
          <div class="exam-controls">
            <button class="secondary-button" type="button" data-action="prev" ${state.current === 0 ? "disabled" : ""}>السابق</button>
            ${state.current === activities.length - 1 ? `<button class="primary-button" type="button" data-action="review">مراجعة الإجابات</button>` : `<button class="primary-button" type="button" data-action="next">التالي</button>`}
          </div>
        </section>
        <aside class="exam-sidebar">
          <section class="progress-card">
            <span>التقدم الكلي</span>
            <strong dir="ltr">${fixed(progressPercent())}%</strong>
            <div class="progress-line"><span style="width:${progressPercent()}%"></span></div>
            <small><bdi dir="ltr">${fixed(answeredComponents())} / ${fixed(answerCount())}</bdi> إجابة</small>
          </section>
          <section class="navigator-card">
            <div class="navigator-title"><span>الأنشطة</span><bdi dir="ltr">${fixed(activities.length)}</bdi></div>
            <div class="activity-nav">
              ${activities.map((item, index) => `<button class="activity-nav-item ${index === state.current ? "is-active" : ""} ${isActivityComplete(item) ? "is-complete" : ""}" type="button" data-action="goto" data-index="${index}">${fixed(index + 1)}</button>`).join("")}
            </div>
          </section>
          <button class="outline-button" type="button" data-action="review">مراجعة الإجابات</button>
          <button class="text-button" type="button" data-action="home">العودة للرئيسية</button>
        </aside>
      </main>
    `;
    hydrateTextareas();
  }

  function hydrateTextareas() {
    document.querySelectorAll("textarea[data-answer-id]").forEach((element) => {
      element.value = state.answers[element.dataset.answerId] || "";
    });
  }

  function renderReview() {
    root.innerHTML = `
      ${renderTopbar()}
      <main class="review-page">
        <section class="review-card">
          <div class="section-heading">
            <div><span class="eyebrow">قبل الإنهاء</span><h1>مراجعة الإجابات</h1><p>يمكنك العودة لأي نشاط قبل عرض النتيجة.</p></div>
            <span class="review-total" dir="ltr">${fixed(answeredComponents())} / ${fixed(answerCount())}</span>
          </div>
          <div class="review-list">
            ${activities.map((activity, index) => `<article class="review-row"><div><span class="review-index">${fixed(index + 1)}</span><div><strong>${activity.sourceExerciseLabel ? escapeHtml(activity.sourceExerciseLabel) : `Activity ${fixed(index + 1)}`}</strong><small dir="ltr">Source page ${fixed(activity.sourcePage)}</small></div></div><div class="review-actions"><span class="completion-pill ${isActivityComplete(activity) ? "is-done" : ""}">${isActivityComplete(activity) ? "مكتمل" : "غير مكتمل"}</span><button type="button" class="mini-button" data-action="goto-review" data-index="${index}">فتح</button></div></article>`).join("")}
          </div>
          <div class="review-footer">
            <p>الدرجة النهائية تُحسب من جميع مكوّنات الإجابة في هذا التدريب.</p>
            <div><button class="secondary-button" type="button" data-action="back-exam">العودة للتدريب</button><button class="primary-button" type="button" data-action="submit">عرض النتيجة</button></div>
          </div>
        </section>
      </main>
    `;
  }

  function componentLabel(activity, component) {
    if (component.kind === "matching") {
      const left = activity.left.find((entry) => entry.id === component.id);
      return left ? left.text : component.text;
    }
    return component.question || component.prompt || component.text || component.before || "";
  }

  function componentCorrectAnswer(activity, component) {
    if (component.kind === "matching") {
      const right = activity.right.find((entry) => entry.id === component.answer);
      return right ? `${right.label} — ${right.text}` : component.answer;
    }
    if (component.kind === "accepted-answer") return (component.answers || []).join(" / ");
    if (component.kind === "manual") return "لا يوجد مفتاح إجابة ظاهر في الملف.";
    return component.answer || "";
  }

  function studentAnswer(activity, component) {
    if (component.kind === "matching") {
      const selected = (state.matches[activity.id] || {})[component.id];
      const right = activity.right.find((entry) => entry.id === selected);
      return right ? `${right.label} — ${right.text}` : "—";
    }
    return state.answers[component.id] || "—";
  }

  function renderResults() {
    const result = calculateResults();
    root.innerHTML = `
      ${renderTopbar()}
      <main class="results-page">
        <section class="result-summary">
          <div><span class="eyebrow">نتيجة التدريب</span><h1>${result.percentage >= 50 ? "أحسنت، أكملت التدريب" : "تم عرض نتيجة التدريب"}</h1><p>يمكنك مراجعة الإجابات الصحيحة المستخرجة من المصدر أدناه.</p></div>
          <div class="score-orb" dir="ltr"><span>Score</span><strong>${fixed(result.score, 2)}</strong><small>/ ${fixed(result.maximum, 2)}</small></div>
        </section>
        <section class="metrics"><div><span>النسبة</span><bdi dir="ltr">${fixed(result.percentage, 2)}%</bdi></div><div><span>إجابات صحيحة</span><bdi dir="ltr">${fixed(result.activitiesResult.flatMap((entry) => entry.components).filter((item) => item.correct === true).length)} / ${fixed(gradedComponents().length)}</bdi></div><div><span>نشاطات مكتملة</span><bdi dir="ltr">${fixed(activities.filter(isActivityComplete).length)} / ${fixed(activities.length)}</bdi></div></section>
        <section class="results-detail">
          <div class="section-heading"><div><span class="eyebrow">المراجعة</span><h2>تفصيل الإجابات</h2></div></div>
          ${result.activitiesResult.map(({ activity, components }, activityIndex) => `
            <article class="result-activity">
              <header><div><span class="result-index">${fixed(activityIndex + 1)}</span><strong>${activity.sourceExerciseLabel ? escapeHtml(activity.sourceExerciseLabel) : `Activity ${fixed(activityIndex + 1)}`}</strong></div><span dir="ltr">Page ${fixed(activity.sourcePage)}</span></header>
              <div class="result-items">
                ${components.map(({ component, correct, earned }) => {
                  const stateClass = correct === null ? "is-manual" : (correct ? "is-correct" : "is-wrong");
                  const stateText = correct === null ? "مراجعة يدوية" : (correct ? "صحيح" : "غير صحيح");
                  return `<article class="result-item ${stateClass}"><span class="result-state">${stateText}</span><div><small>إجابتك</small><b dir="ltr">${escapeHtml(studentAnswer(activity, component))}</b></div><div><small>${correct === null ? "ملاحظة" : "الإجابة الصحيحة"}</small><b dir="ltr">${escapeHtml(componentCorrectAnswer(activity, component))}</b></div><span class="result-mark" dir="ltr">${correct === null ? "—" : `${fixed(earned, 2)} / ${fixed(component.maxMarks, 2)}`}</span></article>`;
                }).join("")}
              </div>
            </article>
          `).join("")}
          <div class="result-actions"><button class="secondary-button" type="button" data-action="home">الرئيسية</button><button class="primary-button" type="button" data-action="reset">بدء محاولة جديدة</button></div>
        </section>
      </main>
    `;
  }

  function render() {
    document.documentElement.dataset.theme = state.ui.theme;
    if (state.view === "exam") renderExam();
    else if (state.view === "review") renderReview();
    else if (state.view === "results") renderResults();
    else renderHome();
  }

  function setAnswer(id, value) {
    state.answers[id] = value;
    saveState();
  }

  function startAttempt() {
    state.started = true;
    state.submitted = false;
    state.current = 0;
    state.view = "exam";
    saveState();
  }

  root.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const activity = currentActivity();

    if (action === "theme") {
      state.ui.theme = state.ui.theme === "dark" ? "light" : "dark";
      saveState(); render(); return;
    }
    if (action === "home") { state.view = "home"; saveState(); render(); return; }
    if (action === "start") { startAttempt(); render(); return; }
    if (action === "continue") { state.view = "exam"; saveState(); render(); return; }
    if (action === "reset") { resetAttempt(); render(); return; }
    if (action === "next") { if (state.current < activities.length - 1) state.current += 1; saveState(); render(); return; }
    if (action === "prev") { if (state.current > 0) state.current -= 1; saveState(); render(); return; }
    if (action === "goto") { state.current = Number(target.dataset.index); state.view = "exam"; saveState(); render(); return; }
    if (action === "goto-review") { state.current = Number(target.dataset.index); state.view = "exam"; saveState(); render(); return; }
    if (action === "review") { state.view = "review"; saveState(); render(); return; }
    if (action === "back-exam") { state.view = "exam"; saveState(); render(); return; }
    if (action === "submit") { state.submitted = true; state.submittedAt = new Date().toISOString(); state.view = "results"; saveState(); render(); return; }

    if (action === "word" && !state.submitted) {
      if (state.ui.activeInputId) {
        setAnswer(state.ui.activeInputId, target.dataset.word || "");
        render();
      }
      return;
    }
    if (action === "choice" && !state.submitted) {
      setAnswer(target.dataset.answerId, target.dataset.choice || "");
      render();
      return;
    }
    if (action === "select-left" && !state.submitted) {
      state.ui.activeLeftId = target.dataset.leftId || "";
      saveState(); render(); return;
    }
    if (action === "select-right" && !state.submitted && activity && activity.type === "matching") {
      const leftId = state.ui.activeLeftId;
      const rightId = target.dataset.rightId;
      if (!leftId || !rightId) return;
      const currentMatches = { ...(state.matches[activity.id] || {}) };
      Object.keys(currentMatches).forEach((key) => { if (currentMatches[key] === rightId) delete currentMatches[key]; });
      currentMatches[leftId] = rightId;
      state.matches[activity.id] = currentMatches;
      state.ui.activeLeftId = "";
      saveState(); render(); return;
    }
  });

  root.addEventListener("input", (event) => {
    const element = event.target;
    if (element.id === "student-name") { state.student.name = element.value; saveState(); return; }
    if (element.id === "school-name") { state.student.school = element.value; saveState(); return; }
    if (element.matches("[data-answer-id]")) {
      setAnswer(element.dataset.answerId, element.value);
    }
  });

  root.addEventListener("focusin", (event) => {
    const element = event.target;
    if (element.matches("[data-answer-id]")) {
      state.ui.activeInputId = element.dataset.answerId;
      saveState();
    }
  });

  render();
})();
