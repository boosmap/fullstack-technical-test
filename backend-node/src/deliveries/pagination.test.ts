import { describe, expect, it } from "vitest";
import { paginate } from "./pagination";

describe("paginate", () => {
  it("starts at offset 0 on the first page", () => {
    expect(paginate(1, 10)).toEqual({ limit: 10, offset: 0 });
  });

  it("computes the offset for later pages", () => {
    expect(paginate(3, 10)).toEqual({ limit: 10, offset: 20 });
  });

  it("caps the limit at 100", () => {
    expect(paginate(1, 100000)).toEqual({ limit: 100, offset: 0 });
  });

  it("falls back to page 1 when page is invalid", () => {
    expect(paginate(0, 10)).toEqual({ limit: 10, offset: 0 });
    expect(paginate(-4, 10)).toEqual({ limit: 10, offset: 0 });
    expect(paginate(Number.NaN, 10)).toEqual({ limit: 10, offset: 0 });
  });

  it("falls back to the default limit when limit is invalid", () => {
    expect(paginate(1, 0)).toEqual({ limit: 20, offset: 0 });
    expect(paginate(2, -1)).toEqual({ limit: 20, offset: 20 });
    expect(paginate(1, Number.NaN)).toEqual({ limit: 20, offset: 0 });
  });
});
