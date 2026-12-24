
const holidays = [
    { name: "Rosh Hashanah", date: "2026-09-12" },
    { name: "Yom Kippur", date: "2026-09-21" },
    { name: "Sukkot", date: "2026-09-26" },
    { name: "Hanukkah", date: "2026-12-05" },
    { name: "Purim", date: "2027-03-23" },
    { name: "Passover", date: "2027-04-22" }
];


export function getTodayDate() {
    const today = new Date();

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}


export function formatDate(date) {
    return new Date(date + "T12:00:00").toLocaleDateString();
}


export function isWeekend(date) {
    const day = new Date(date + "T12:00:00").getDay();

    return day === 5 || day === 6;
}


export function isWeekday(date) {
    return !isWeekend(date);
}


export function getHoliday(date) {
    return holidays.find(holiday =>
        holiday.date === date
    ) || null;
}


export function isHoliday(date) {
    return getHoliday(date) !== null;
}


export function getHolidays() {
    return holidays;
}