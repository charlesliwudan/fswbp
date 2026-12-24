const scores = { home: 0, guest: 0 };
let period = 1;

const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");
const periodEl = document.getElementById("period");

function render() {
  homeScoreEl.textContent = scores.home;
  guestScoreEl.textContent = scores.guest;
  periodEl.textContent = period;
}

document.querySelectorAll("[data-team]").forEach((button) => {
  button.addEventListener("click", () => {
    const team = button.dataset.team;
    scores[team] += Number(button.dataset.points);
    render();
  });
});

document.getElementById("period-btn").addEventListener("click", () => {
  period += 1;
  render();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  scores.home = 0;
  scores.guest = 0;
  period = 1;
  render();
});

render();