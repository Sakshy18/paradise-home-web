import { expect, test } from "@playwright/test";

test.describe("home sections", () => {
  test("featured listings row is horizontally scrollable", async ({ page }) => {
    await page.goto("/");

    const section = page.locator("section", { hasText: "Featured Listings" });
    const scrollArea = section.locator("div.overflow-x-auto");

    await expect(section).toBeVisible();

    const canScroll = await scrollArea.evaluate((el) => el.scrollWidth > el.clientWidth);
    expect(canScroll).toBe(true);

    const before = await scrollArea.evaluate((el) => el.scrollLeft);
    await scrollArea.evaluate((el) => {
      el.scrollTo({ left: 240, behavior: "auto" });
    });
    const after = await scrollArea.evaluate((el) => el.scrollLeft);

    expect(after).toBeGreaterThan(before);
  });

  test("testimonials carousel moves automatically", async ({ page }) => {
    await page.goto("/");

    const carouselTrack = page.locator(".carousel-track");
    await expect(carouselTrack).toBeVisible();

    const firstCard = carouselTrack.locator("li").first();
    const startBox = await firstCard.boundingBox();
    expect(startBox).not.toBeNull();

    await page.waitForTimeout(1500);

    const movedBox = await firstCard.boundingBox();
    expect(movedBox).not.toBeNull();

    expect(movedBox!.x).toBeLessThan(startBox!.x - 1);
  });
});
