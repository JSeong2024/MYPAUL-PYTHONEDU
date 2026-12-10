(() => {
  "use strict";

  // All dates are in Korea Standard Time, independent of the browser's locale.
  const deadline = Date.parse("2027-01-04T00:00:00+09:00");
  const deadlineDay = Date.parse("2027-01-03T00:00:00+09:00");
  const presentation = Date.parse("2027-01-09T00:00:00+09:00");
  const projectEnd = Date.parse("2027-01-10T00:00:00+09:00");
  const minute = 60 * 1000;
  const day = 24 * 60 * minute;
  const widget = document.getElementById("project-countdown");
  const title = document.getElementById("countdown-title");
  const date = document.getElementById("countdown-date");
  const clock = document.getElementById("countdown-clock");
  const status = document.getElementById("countdown-status");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const digits = [];

  for (const [index, label] of ["일", "시간", "분"].entries()) {
    if (index) {
      const separator = document.createElement("span");
      separator.className = "flip-separator";
      separator.textContent = ":";
      separator.setAttribute("aria-hidden", "true");
      clock.append(separator);
    }
    const group = document.createElement("div");
    group.className = "flip-group";
    const pair = document.createElement("div");
    pair.className = "flip-pair";
    for (let n = 0; n < 2; n++) {
      const digit = document.createElement("span");
      digit.className = "flip-digit";
      const value = document.createElement("span");
      value.className = "flip-value";
      digit.append(value);
      digit.setAttribute("aria-hidden", "true");
      pair.append(digit);
      digits.push(digit);
    }
    const unit = document.createElement("span");
    unit.className = "flip-unit";
    unit.textContent = label;
    unit.setAttribute("aria-hidden", "true");
    group.append(pair, unit);
    clock.append(group);
  }

  let timeout;
  let lastPhase = "";
  function render() {
    clearTimeout(timeout);
    if (document.hidden) return;
    const now = Date.now();
    const phase = now < deadline ? "submission" : now < presentation
      ? "presentation" : now < projectEnd ? "today" : "complete";
    const target = phase === "submission" ? deadline : presentation;
    const isCounting = phase === "submission" || phase === "presentation";
    const remaining = Math.max(0, target - now);
    widget.dataset.phase = phase;
    widget.classList.toggle("urgent", isCounting && remaining <= 3 * day);
    title.textContent = phase === "submission"
      ? (now >= deadlineDay ? "오늘 마감" : "프로젝트 마감까지")
      : phase === "presentation" ? "최종 발표까지"
      : phase === "today" ? "최종 발표" : "프로젝트 종료";
    date.textContent = phase === "submission" ? "2027.01.03" : "2027.01.09";
    clock.hidden = !isCounting;
    status.hidden = isCounting;
    status.textContent = phase === "complete" ? "COMPLETE" : phase === "today" ? "오늘 발표" : "";
    if (isCounting) {
      const total = Math.ceil(remaining / minute);
      const days = Math.floor(total / 1440);
      const hours = Math.floor(total / 60) % 24;
      const minutes = total % 60;
      const numbers = [days, hours, minutes].map(value => String(value).padStart(2, "0")).join("");
      clock.setAttribute("aria-label", days + "일 " + hours + "시간 " + minutes + "분 남음");
      for (const [i, digit] of digits.entries()) {
        const value = digit.firstElementChild;
        if (value.textContent === numbers[i]) continue;
        // Animate only digits whose displayed value changes.
        if (value.textContent && lastPhase === phase && !reducedMotion.matches) {
          digit.animate([
            { transform: "rotateX(0deg)" },
            { transform: "rotateX(-75deg)", offset: 0.42 },
            { transform: "rotateX(0deg)" }
          ], { duration: 380, easing: "ease-in-out" });
        }
        value.textContent = numbers[i];
      }
    }
    lastPhase = phase;
    widget.hidden = false;
    if (phase !== "complete") timeout = setTimeout(render, minute - (now % minute) + 20);
  }
  document.addEventListener("visibilitychange", render);
  render();
})();
