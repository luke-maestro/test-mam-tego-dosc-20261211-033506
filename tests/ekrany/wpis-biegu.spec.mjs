import { test, expect } from "@playwright/test";

async function bezPrzewijaniaWPoziomie(page) {
  const wymiary = await page.evaluate(() => ({
    strona: document.documentElement.scrollWidth,
    okno: document.documentElement.clientWidth,
  }));
  expect(wymiary.strona).toBeLessThanOrEqual(wymiary.okno);
}

test("ekran wpisu: bez przewijania w poziomie, pola i przycisk widoczne i klikalne", async ({ page }) => {
  await page.goto("/");
  await bezPrzewijaniaWPoziomie(page);
  for (const element of [
    page.locator("#data"),
    page.locator("#dystans"),
    page.locator("#czas"),
    page.getByRole("button", { name: "Zapisz bieg" }),
  ]) {
    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
  }
});

test("bieg 5,2 km w 28:36 trafia na listę z tempem 5:30 min/km", async ({ page }) => {
  await page.goto("/");
  const wiersze = page.locator("#lista li");
  const przed = await wiersze.count();

  await page.locator("#dystans").fill("5,2");
  await page.locator("#czas").fill("28:36");
  await page.getByRole("button", { name: "Zapisz bieg" }).click();

  await expect(wiersze).toHaveCount(przed + 1);
  const wiersz = wiersze.filter({ hasText: "5,2 km" }).filter({ hasText: "5:30" }).first();
  await expect(wiersz).toBeVisible();
  await expect(wiersz).toContainText("min/km");
  await bezPrzewijaniaWPoziomie(page);
});
