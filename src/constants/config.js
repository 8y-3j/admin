export const config = {
  appName: "9Xtream 4K",
  lifetime: "2130-12-31 23:59:59",
  version: "1.2.0",
};

export const ROLE = {
  super: "SUPER",
  manager: "PFMANAGER",
  reseller: "RESELLER",
};

export const CREDIT_TX_REASON = {
  TRANSFER: "TRANSFER",
  ACTIVATION: "ACTIVATION",
  CHANGE: "CHANGE",
  DELETED: "DELETED",
};

export const deviceTypes = {
  mobile: "Mobile",
  tv: "TV",
  amazon: "Amazon",
  tv_zeasn: "Z TV",
  mobile_zeasn: "Z Mobile",
  amazon_zeasn: "Z Amazon",

  samsung: "Samsung",
  lgos: "LG",
  Windows: "Windows",
  roku: "Roku",
  iOS: "iOS",
  tvOS: "Apple TV",
  zeasn: "Zeasn",
  vidaa: "Vidaa",
};

export const mapDeviceToColor = {
  mobile: "#02A312",
  tv: "#126658",
  amazon: "#632B00",
  tv_zeasn: "#D8258D",
  mobile_zeasn: "#470C2E",
  amazon_zeasn: "#D9258E",

  samsung: "#3131F5",
  lgos: "#F43283",
  Windows: "#25B3F5",
  roku: "#7925F5",
  iOS: "#F5D64A",
  tvOS: "#F5AB49",
  zeasn: "#FF0012",
  vidaa: "#F5AB49",
};

export const siteMap = {
  "9x4k": "9Xtream 4K",
  ytv4k: "YTV 4K",
  iptv4k: "IPTV 4K",
  utv: "YouTivi",
};

export const siteSelectOptions = [
  { value: "all", label: "All" },
  { value: "9x4k", label: "9Xtream 4K Player" },
  { value: "ytv4k", label: "YTV 4K Player" },
  { value: "iptv4k", label: "IPTV 4K Player" },
  { value: "utv", label: "YouTivi Player" },
];

export const playlistTypes = {
  XC: "XC",
  URL: "URL",
};
