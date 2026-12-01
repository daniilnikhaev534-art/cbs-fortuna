// Аккордеон программ
const accItems = document.querySelectorAll(".acc-item");

accItems.forEach((item) => {
  const trigger = item.querySelector(".acc-trigger");
  const panel = item.querySelector(".acc-panel");
  const icon = item.querySelector(".acc-toggle");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    accItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
      other.querySelector(".acc-panel").hidden = true;
      other.querySelector(".acc-toggle").textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      icon.textContent = "−";
    }
  });
});

// Подстановка курса из аккордеона в бланк
const courseInput = document.getElementById("student-course");

document.querySelectorAll(".select-course").forEach((btn) => {
  btn.addEventListener("click", () => {
    courseInput.value = btn.dataset.course;
    document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
    courseInput.focus();
  });
});

// Переключатель аудитории
let selectedAudience = "Взрослый";
document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedAudience = btn.dataset.audience;
  });
});

// Формирование заявки
const enrollForm = document.getElementById("enroll-form");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");
const mailBtn = document.getElementById("mail-btn");
const copyBtn = document.getElementById("copy-btn");
const copyMsg = document.getElementById("copy-msg");

enrollForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("student-name").value.trim();
  const phone = document.getElementById("student-phone").value.trim();
  const course = courseInput.value.trim();
  const comment = document.getElementById("student-comment").value.trim();
  const consent = document.getElementById("consent-box").checked;

  if (!name || !phone || !course || !consent) {
    resultBox.hidden = false;
    resultText.textContent = "Заполните имя, телефон, курс и подтвердите согласие.";
    copyMsg.textContent = "";
    return;
  }

  const text = [
    "Заявка на обучение в ЦБС «Фортуна» (Ростов-на-Дону)",
    `Категория: ${selectedAudience}`,
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Курс: ${course}`,
    `Комментарий: ${comment || "нет"}`
  ].join("\n");

  resultText.textContent = text;
  resultBox.hidden = false;
  copyMsg.textContent = "";

  const subject = encodeURIComponent(`Запись на курс БПЛА: ${name}`);
  const body = encodeURIComponent(text);
  mailBtn.href = `mailto:kobugaenko@mail.ru?subject=${subject}&body=${body}`;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(resultText.textContent);
    copyMsg.textContent = "Текст заявки скопирован. Можно отправить по номеру +7 (900) 132-93-36.";
  } catch {
    copyMsg.textContent = "Выделите текст вручную для копирования.";
  }
});

// Модальные окна
document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (modal) modal.hidden = false;
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.hasAttribute("data-close")) {
      modal.hidden = true;
    }
  });
});
