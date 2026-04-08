import { expect, test } from "@playwright/test";

test.describe("site pages and navigation", () => {
  test("home page renders key sections", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Find Your Perfect Home Across The World" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Type Of Properties" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Our Agents" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "What Our Clients Say" })).toBeVisible();
  });

  test("about, contact, agents and privacy pages render", async ({ page }) => {
    await page.goto("/pages/about");
    await expect(page.getByRole("heading", { name: "About Us" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Your Opportunity to Breathe A New Way of Living" })).toBeVisible();

    await page.goto("/pages/contact-us");
    await expect(page.getByRole("heading", { name: "Contact Us" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Get in Touch" })).toBeVisible();

    await page.goto("/pages/our-agents");
    await expect(page.getByRole("heading", { name: "Our Agents" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Darrell Steward" })).toBeVisible();

    await page.goto("/pages/privacy-policy");
    await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Information We Collect" })).toBeVisible();
  });

  test("header shows active link style and hover color without background", async ({ page }) => {
    await page.goto("/pages/about");

    const headerNav = page.locator("header nav");
    const aboutLink = headerNav.getByRole("link", { name: "About Us" });
    const contactLink = headerNav.getByRole("link", { name: "Contact Us" });

    await expect(aboutLink).toBeVisible();
    await expect(contactLink).toBeVisible();

    const activeStyles = await aboutLink.evaluate((el) => {
      const styles = getComputedStyle(el);
      return {
        color: styles.color,
        textDecorationLine: styles.textDecorationLine,
        backgroundColor: styles.backgroundColor,
      };
    });

    expect(activeStyles.color).toBe("rgb(5, 4, 14)");
    expect(activeStyles.textDecorationLine).toContain("underline");
    expect(activeStyles.backgroundColor).toBe("rgba(0, 0, 0, 0)");

    const beforeHover = await contactLink.evaluate((el) => getComputedStyle(el).color);
    await contactLink.hover();
    await page.waitForTimeout(260);
    const afterHover = await contactLink.evaluate((el) => {
      const styles = getComputedStyle(el);
      return { color: styles.color, backgroundColor: styles.backgroundColor };
    });

    expect(beforeHover).toBe("rgb(123, 123, 123)");
    expect(afterHover.color).toBe("rgb(5, 4, 14)");
    expect(afterHover.backgroundColor).toBe("rgba(0, 0, 0, 0)");
  });

  test("home agents View All button has white text on hover", async ({ page }) => {
    await page.goto("/");

    const agentsSection = page.locator("section", { hasText: "Our Agents" });
    const viewAll = agentsSection.getByRole("link", { name: "View All" });

    await expect(viewAll).toBeVisible();
    const beforeColor = await viewAll.evaluate((el) => getComputedStyle(el).color);
    await viewAll.hover();
    await page.waitForTimeout(380);
    const afterColor = await viewAll.evaluate((el) => getComputedStyle(el).color);

    expect(beforeColor).toBe("rgb(5, 4, 14)");
    expect(afterColor).toBe("rgb(255, 255, 255)");
  });
});
