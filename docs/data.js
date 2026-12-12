// Single source of truth for every figure on the page. Owner-supplied (see notes).
(function (root) {
  var c = function (n) { return Math.round(n * 100) / 100; };
  var D = {
    main2025: 9060764.00,        // owner reported, full year 2025
    main2026ytd: 8544341.00,     // owner reported, Jan 1 to Dec 12, 2026
    branches: 9,
    perBranchMonthly: 100000,    // conservative estimate of sales per franchise branch per month
    royaltyRate: 0.05,
    renewalFee: 100000,          // per branch per year after the first 3-year contract
    days2026: 346,               // Jan 1 to Dec 12, 2026 inclusive
    students: 4500,              // enrolled since 2024 (excludes enrollees since 2014)
    fbFollowers: 40000,
    staffYears: 53,
    hubsCount: 7,
    awards: 8,
    renew2027: 4,
    renew2028: 5
  };
  D.fee2025 = c(D.branches * D.perBranchMonthly * D.royaltyRate * 12);
  D.fee2026ytd = c(D.fee2025 * D.days2026 / 365);
  D.mainTotal = c(D.main2025 + D.main2026ytd);
  D.combinedMonthly = D.branches * D.perBranchMonthly;
  D.feeMonthly = c(D.combinedMonthly * D.royaltyRate);
  D.feeAnnual = c(D.feeMonthly * 12);
  D.feeTotal = c(D.fee2025 + D.fee2026ytd);
  D.grandTotal = c(D.mainTotal + D.feeTotal);
  D.renewals2027 = D.renew2027 * D.renewalFee;
  D.renewalsAll = D.branches * D.renewalFee;
  D.proj2027 = c(D.feeAnnual + D.renewals2027);
  D.proj2028 = c(D.feeAnnual + D.renewalsAll);
  D.hubs = [
    { id: "main", name: "Main Branch", where: "Bolbok, Batangas City", lat: 13.7652, lng: 121.0504 },
    { id: "sm", name: "SM City Batangas", where: "Batangas City", lat: 13.7556, lng: 121.0686 },
    { id: "bauan", name: "Citimart Bauan", where: "Bauan, Batangas", lat: 13.7916, lng: 121.0086 },
    { id: "ibaan", name: "Ibaan Church (St. James the Greater Parish)", where: "Ibaan, Batangas", lat: 13.8185, lng: 121.1333 },
    { id: "lipa", name: "Robinsons Place Lipa", where: "Lipa City, Batangas", lat: 13.9416, lng: 121.1518 },
    { id: "tanauan", name: "WalterMart Tanauan", where: "Tanauan City, Batangas", lat: 14.0835, lng: 121.1497 },
    { id: "lemery", name: "XentroMall Lemery", where: "Lemery, Batangas", lat: 13.8835, lng: 120.9163 }
  ];
  D.franchise = [
    { id: "naic", name: "Naic", where: "Naic, Cavite", lat: 14.3181, lng: 120.7667, renewal: 2027 },
    { id: "sjdm", name: "San Jose del Monte", where: "San Jose del Monte, Bulacan", lat: 14.8139, lng: 121.0453, renewal: 2027 },
    { id: "rosales", name: "Rosales", where: "Rosales, Pangasinan", lat: 15.8942, lng: 120.6322, renewal: 2027 },
    { id: "lucena", name: "Lucena City", where: "Lucena City, Quezon", lat: 13.9373, lng: 121.6171, renewal: 2027 },
    { id: "pila", name: "Pila", where: "Pila, Laguna", lat: 14.2339, lng: 121.3647, renewal: 2028 },
    { id: "famy", name: "Famy", where: "Famy, Laguna", lat: 14.4372, lng: 121.4511, renewal: 2028 },
    { id: "masbate", name: "Masbate City", where: "Masbate City, Masbate", lat: 12.3703, lng: 123.6200, renewal: 2028 },
    { id: "novaliches", name: "Novaliches", where: "Novaliches, Quezon City", lat: 14.7253, lng: 121.0367, renewal: 2028 },
    { id: "valenzuela", name: "Valenzuela City", where: "Valenzuela City, Metro Manila", lat: 14.7011, lng: 120.9830, renewal: 2028 }
  ];
  D.peso = function (n, dec) {
    dec = dec === undefined ? 2 : dec;
    return "\u20B1" + n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  };
  if (typeof module !== "undefined") module.exports = D; else root.TA_DATA = D;
})(this);
