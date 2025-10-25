(function () {
  "use strict";

  /** @type {Array<[string,string,string]>} */
  const employees = [
    ["Alice Johnson", "Project Manager", "1001"],
    ["Ben Carter", "QA Analyst", "2042"],
    ["Chloe Kim", "UX Designer", "3377"],
    ["Diego Luna", "Software Engineer", "4930"],
    ["Eva Martins", "HR Specialist", "5526"],
  ];

  // DOM elements
  const $ = (sel) => document.querySelector(sel);
  const form = $("#employeeForm");
  const nameInput = $("#name");
  const titleInput = $("#title");
  const extInput = $("#extension");
  const nameError = $("#nameError");
  const titleError = $("#titleError");
  const extError = $("#extError");
  const tbody = $("#empTableBody");
  const empCount = $("#empCount");

  document.addEventListener("DOMContentLoaded", () => {
    render();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const title = titleInput.value.trim();
    const ext = String(extInput.value).trim();

    let valid = true;
    if (!name) {
      showError(nameError, "Name is required.");
      valid = false;
    }
    if (!title) {
      showError(titleError, "Title is required.");
      valid = false;
    }
    if (!ext) {
      showError(extError, "Extension is required.");
      valid = false;
    }

    if (!valid) return;

    employees.push([name, title, ext]);
    form.reset();
    render();
    nameInput.focus();
  });

  // Delegate delete button clicks
  tbody.addEventListener("click", (e) => {
    const t = e.target;
    if (t && t.matches("button.delete-btn")) {
      const idx = Number(t.getAttribute("data-index"));
      if (!Number.isNaN(idx)) {
        employees.splice(idx, 1);
        render();
      }
    }
  });

  function render() {
    // Update count
    empCount.textContent = String(employees.length);

    // Build rows
    if (!employees.length) {
      tbody.innerHTML =
        '<tr><td class="empty" colspan="4">No employees in the system.</td></tr>';
      return;
    }

    const rows = employees
      .map((emp, idx) => {
        const [name, title, ext] = emp;
        return `<tr>
        <td>${escapeHtml(name)}</td>
        <td>${escapeHtml(title)}</td>
        <td>${escapeHtml(ext)}</td>
        <td class="actions">
          <button type="button" class="delete-btn" data-index="${idx}" aria-label="Delete ${escapeHtml(
          name
        )}">Delete</button>
        </td>
      </tr>`;
      })
      .join("");

    tbody.innerHTML = rows;
  }

  function showError(el, message) {
    el.textContent = message;
    el.classList.add("show");
  }

  function clearErrors() {
    [nameError, titleError, extError].forEach((el) =>
      el.classList.remove("show")
    );
  }

  // Simple HTML escape to prevent accidental HTML injection
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
