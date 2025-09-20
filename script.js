const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");

const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

// Restore saved age on page load
window.onload = () => {
  const saved = localStorage.getItem("ageResult");
  if (saved) {
    result.textContent = saved;
  }
};

// Validate real calendar date
function isValidDate(d, m, y) {
  if (!d || !m || !y) return false;
  const testDate = new Date(y, m - 1, d);
  return testDate.getDate() === d && testDate.getMonth() === m - 1 && testDate.getFullYear() === y;
}

function calculateAge(day, month, year) {
  const today = new Date();
  let ageY = today.getFullYear() - year;
  let ageM = today.getMonth() - (month - 1);
  let ageD = today.getDate() - day;

  if (ageD < 0) {
    ageM--;
    ageD += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (ageM < 0) {
    ageY--;
    ageM += 12;
  }

  return { ageY, ageM, ageD };
}

addBtn.addEventListener("click", () => {
  const day = parseInt(dayInput.value);
  const month = parseInt(monthInput.value);
  const year = parseInt(yearInput.value);

  if (!isValidDate(day, month, year)) {
    result.textContent = "❌ Invalid date. Please check your inputs.";
    return;
  }

  const birthDate = new Date(year, month - 1, day);
  if (birthDate > new Date()) {
    result.textContent = "❌ Birthdate can't be in the future.";
    return;
  }

  const { ageY, ageM, ageD } = calculateAge(day, month, year);
  const ageText = `🎂 You are ${ageY} years, ${ageM} months, and ${ageD} days old.`;

  result.textContent = ageText;
  localStorage.setItem("ageResult", ageText);

  // Clear input fields after submit
  dayInput.value = "";
  monthInput.value = "";
  yearInput.value = "";
});

clearBtn.addEventListener("click", () => {
  dayInput.value = "";
  monthInput.value = "";
  yearInput.value = "";
  result.textContent = "Cleared!";
  localStorage.removeItem("ageResult");
});
