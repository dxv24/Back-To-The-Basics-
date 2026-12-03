const endDate = "5 December 2026, 10:00 PM";
const inputs = document.querySelectorAll("input");
document.getElementById("end-date").innerHTML = endDate;

const clock = function () {
  let end = new Date(endDate);
  let now = new Date();

  let difference = (end - now) / 1000;
  if (difference < 0) return;
  inputs[0].value = Math.floor(difference / 3600 / 24);
  inputs[1].value = Math.floor(difference / 3600) % 24;
  inputs[2].value = Math.floor(difference / 60) % 60;
  inputs[3].value = Math.floor(difference) % 60;
};
clock();

setInterval(() => {
  clock();
}, 1000);
