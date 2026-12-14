import { expect, it } from "vitest";
import { storeLanguage } from "../src/lib/store-language";
import { authErrorMessage } from "../src/lib/auth-messages";
import { books } from "../src/data/books";

it.each([
  ["en", "FR", "fr-FR", "en"],
  ["fr", "US", "en-US", "fr"],
  ["de", "FR", "en", "fr"],
  [undefined, "SN", "en", "fr"],
  [undefined, "US", "fr-FR", "en"],
  [undefined, "CN", "zh-CN", "en"],
  [undefined, "CA", "fr-CA,en;q=0.8", "fr"],
  [undefined, "CA", "en-CA,fr;q=0.6", "en"],
  [undefined, "CH", "de-CH,fr;q=0.3", "en"],
  [undefined, "BE", "nl;q=0.2,fr;q=0.9", "fr"],
  [undefined, null, "fr;q=0,en-GB", "en"],
  [undefined, null, null, "fr"],
])("locale from %s / %s / %s", (choice, country, header, expected) => {
  expect(storeLanguage(choice, country, header)).toBe(expected);
});
it("offers an English sign-in error", () => {
  expect(authErrorMessage({ code: "invalid_credentials" }, "en")).toContain("Incorrect email");
});
it("preserves the cover titles independently of the storefront language", () => {
  expect(Object.fromEntries(books.map(b => [b.id, b.titleZh]))).toMatchObject({
    lumi: "老好人鲁米", jiti: "软耳根小鹿季提", taogao: "忧郁的陶高", fulbert: "开小差的付贝",
  });
});

it("provides an English guide without replacing original book or app titles", async () => {
  const { bookGuides, toolGuides, englishPublicationDate } = await import("../src/lib/english-catalogue");
  for (const id of ["jiti", "lumi", "fulbert", "taogao"]) expect(bookGuides[id]?.story).toBeTruthy();
  expect(toolGuides["trace-des-sinogrammes-android"]).toContain("stroke");
  expect(englishPublicationDate("2 avril 2026")).toBe("2 April 2026");
  expect(englishPublicationDate("2026")).toBe("2026");
});
