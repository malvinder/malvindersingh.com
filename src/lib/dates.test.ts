import { formatDateRange, formatFullDate, formatYearMonth } from "./dates";

describe("formatYearMonth", () => {
  it("formats a YYYY-MM string as 'Mon YYYY'", () => {
    expect(formatYearMonth("2024-10")).toBe("Oct 2024");
    expect(formatYearMonth("2016-07")).toBe("Jul 2016");
  });

  it("returns the input unchanged if it can't be parsed", () => {
    expect(formatYearMonth("Present")).toBe("Present");
  });
});

describe("formatDateRange", () => {
  it("formats a start and end date as a range", () => {
    expect(formatDateRange("2021-05", "2024-09")).toBe("May 2021 – Sep 2024");
  });
});

describe("formatFullDate", () => {
  it("formats an ISO date string as a long-form date", () => {
    expect(formatFullDate("2026-01-15T10:00:00")).toBe("January 15, 2026");
  });

  it("returns the input unchanged if it can't be parsed", () => {
    expect(formatFullDate("not-a-date")).toBe("not-a-date");
  });
});
