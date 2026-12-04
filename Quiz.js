const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getMonthName(month) {
  return month >= 1 && month <= 12
    ? months[month - 1]
    : "Invalid Month";
}

module.exports =getMonthName;
