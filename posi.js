function getMonthName(month) { 
    const months = [ 
        "january", "february", "march", "april", "may", "june", 
        "july", "august", "september", "october", "november", "december"
    ]; 
    if (month >= 1 && month <= 12) {
        return months[month - 1];
    } 
    return "Invalid Month";
}
module.exports = getMonthName;