function getMonthName(month) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  if (months[month - 1] !== undefined) {
    return months[month - 1];
  } else {
    return "Invalid Month";
  }
}

module.exports = getMonthName;