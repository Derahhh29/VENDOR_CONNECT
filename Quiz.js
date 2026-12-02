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

function getMonthName(number) {
	return typeof number === "number" && number >= 1 && number <= 12
		? months[number - 1]
		: "Invalid Month";
}

module.exports = getMonthName;