import { MONTHS } from "./constants";

export const formatToLocalTime = (dt, format) => {
  if (!dt) return "";
  // if (!dt) dt = new Date();
  if (typeof dt === "string") dt = new Date(dt);
  const timezoneOffset = dt.getTimezoneOffset();
  dt.setMinutes(dt.getMinutes() - timezoneOffset);
  return formatTime(dt, format);
};

export const getTimestamp = (value) => {
  let dt = new Date();
  if (typeof value === "string") dt = new Date(value);
  if (value instanceof Date) dt = value;
  return Math.floor(dt.getTime() / 1000);
};

export const toCamelCase = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const validateUserNeedActivate = (isPaid, strExpireAt) => {
  if (!isPaid) return true;
  const expireYear = new Date(strExpireAt).getFullYear();
  const currentYear = new Date().getFullYear();
  return expireYear < currentYear + 2;
};

export const formatMacAddress = (mac) => {
  const findAllComma = new RegExp(":", "g");
  let macWithoutComma = mac.replace(findAllComma, "");
  const inputFully = macWithoutComma.length === 12;
  let newMac = "";
  while (macWithoutComma.length > 0) {
    newMac += macWithoutComma.substring(0, 2) + ":";
    macWithoutComma = macWithoutComma.substring(2);
  }
  const isLastPartOne =
    newMac[newMac.length - 3] === ":" || newMac.length === 2;

  return newMac.substring(
    0,
    newMac.length - (inputFully || isLastPartOne ? 1 : 0)
  );
};

export const validateMacAddress = (mac) => {
  // eslint-disable-next-line
  const MAC_PATTERN =
    /^[0-9a-f]{1,2}([\.:-])(?:[0-9a-f]{1,2}\1){4}[0-9a-f]{2}$/i;
  return MAC_PATTERN.test(mac);
};

export const recent7Days = () => {
  const time = new Date().getTime();

  const days = [];
  for (let i = 0; i < 7; i++) {
    days.push(getSimpleFormatDay(time - (6 - i) * 86400 * 1000));
  }

  return days;
};

export const getSimpleFormatDay = (time = null) => {
  if (!time) {
    time = new Date().getTime();
  }

  const dt = new Date(time);

  const m = dt.getMonth();
  const d = dt.getDate();
  // const d2 = formatTwoDigits(d);

  return `${MONTHS[m]} ${d}`;
};

export const isUnderDev = () => import.meta.env.MODE === "development";

export const plus = (a, b) => parseInt(a, 10) + parseInt(b, 10);

export const shrinkString = (value, length = 50) => {
  if (!value) return "";
  return value.length > length ? value.substring(0, length) + "..." : value;
};

export const validateDomain = (val) => {
  const urlRegex =
    /^(((http|https):\/\/|)?[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,6}(:[0-9]{1,5})?(\/.*)?)$/;
  const url = val.replace("https://", "").replace("http://");
  if (url.includes("/")) return false;
  if (urlRegex.test(url)) {
    return true;
  } else {
    return false;
  }
};

const formatTime = (dt, format) => {
  if (!dt) {
    dt = new Date();
  }

  const y = dt.getFullYear();
  const m = formatTwoDigits(dt.getMonth() + 1);
  const d = formatTwoDigits(dt.getDate());
  const H = formatTwoDigits(dt.getHours());
  const i = formatTwoDigits(dt.getMinutes());
  const s = formatTwoDigits(dt.getSeconds());
  // const tz = -dt.getTimezoneOffset();

  let formatted = format;
  formatted = formatted.replace(/Y/g, y);
  formatted = formatted.replace("m", m);
  formatted = formatted.replace("d", d);
  formatted = formatted.replace("H", H);
  formatted = formatted.replace("i", i);
  formatted = formatted.replace("s", s);
  return formatted;
};

const formatTwoDigits = (num) => {
  return num > 9 ? num : `0${num}`;
};
