import { dismissCookies } from "./test-cookie-helper.mjs";
import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const key = "kuzmin.workspace.gsgvhlcglf-blip.dassda.v1";
// A half-second VP8 clip encoded with ffmpeg for upload and playback checks.
const studioVideoFile = {
  name: "ornek-ozel-uretim.webm",
  mimeType: "video/webm",
  buffer: Buffer.from(
    "GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAILEU2bdLpNu4tTq4QVSalmU6yBoU" +
      "27i1OrhBZUrmtTrIHWTbuMU6uEElTDZ1OsggEjTbuMU6uEHFO7a1OsggH17AEAAAAAAABZAAAAAAAAAAAAAAAAAAAA" +
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
      "AAAAAAAAAVSalmsCrXsYMPQkBNgIxMYXZmNjEuNy4xMDNXQYxMYXZmNjEuNy4xMDNEiYhAf0AAAAAAABZUrmvIrgEA" +
      "AAAAAAA/14EBc8WI9oMhdOuVJdacgQAitZyDdW5kiIEAhoVWX1ZQOIOBASPjg4QO5rKA4JCwgRi6gRCagQJVsIRVuY" +
      "EBElTDZ/tzc59jwIBnyJlFo4dFTkNPREVSRIeMTGF2ZjYxLjcuMTAzc3PWY8CLY8WI9oMhdOuVJdZnyKFFo4dFTkNP" +
      "REVSRIeUTGF2YzYxLjE5LjEwMSBsaWJ2cHhnyKFFo4hEVVJBVElPTkSHkzAwOjAwOjAwLjUwMDAwMDAwMAAfQ7Z1ze" +
      "eBAKOrgQAAgFACAJ0BKhgAEAAARwiFhYiZhIgCAgJ081TCCAD+/uJP9cyzOFefAKObgQD6ANEBAAUQrAAYDNDNWNuU" +
      "cCgg/vCZrwuAHFO7a5G7j7OBALeK94EB8YIBo/CBAw==",
    "base64",
  ),
};

async function assertStudioPlayback(view) {
  await expect(view.locator(".home-studio-intro img")).toHaveCount(0);
  const video = view.locator(".home-studio-video video");
  await video.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      video.evaluate(
        (element) =>
          element.currentSrc.startsWith("blob:") && element.readyState >= 2,
      ),
    )
    .toBe(true);
}

async function assertStudioVideoHidden(view) {
  await expect(
    view.locator(".home-studio-intro img, .home-studio-intro video"),
  ).toHaveCount(0);
  await expect(view.locator(".home-studio-video")).toBeHidden();
}

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage(),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (process.env.TEST_PROVIDER) {
    const loader = `<html><body><script>(async()=>{const html=await(await fetch(location.search.slice(1))).text();const doc=new DOMParser().parseFromString(html,'text/html');const source=new URL(location.search.slice(1));if(source.pathname.endsWith('/store.html')){const base=doc.createElement('base');base.href=source.href;doc.head.prepend(base);}const scripts=[...doc.scripts].map(s=>s.textContent);doc.querySelectorAll('script').forEach(s=>s.remove());document.open();document.write(doc.documentElement.outerHTML);document.close();for(const text of scripts){const script=document.createElement('script');script.textContent=text;document.body.appendChild(script);}})()</script></body></html>`;
    await context.route("https://htmlpreview.github.io/**", (route) =>
      route.fulfill({ contentType: "text/html", body: loader }),
    );
    await context.route("https://raw.githubusercontent.com/**", (route) => {
      const name = route.request().url().includes("panel-version.json")
        ? "panel-version.json"
        : route.request().url().includes("store.html")
          ? "store.html"
          : "panel.html";
      return route.fulfill({
        contentType: name.endsWith("json") ? "application/json" : "text/plain",
        headers: { "Access-Control-Allow-Origin": "*" },
        body: readFileSync("docs/" + name, "utf8"),
      });
    });
  }
  await page.goto(
    process.env.TEST_PROVIDER
      ? "https://htmlpreview.github.io/?https://raw.githubusercontent.com/gsgvhlcglf-blip/dassda/main/docs/panel.html"
      : "http://localhost:4173/docs/panel.html",
  );
  const frame = () => page.frameLocator("#site-frame");
  await frame().locator(".hero h1").waitFor();
  await dismissCookies(frame());
  assert.equal(await page.locator("#site-inspect").isChecked(), true);
  await frame().locator(".hero h1").click();
  await page.getByLabel("Seçili metni düzenle").fill("Yeni başlık <örnek>");
  await page.waitForFunction(
    () =>
      document
        .querySelector("#site-frame")
        .contentDocument.querySelector(".hero h1").textContent ===
      "Yeni başlık <örnek>",
  );
  // Direct inline editing is persisted, including characters that must remain plain text.
  await frame().locator(".hero h1").click();
  await frame().locator(".hero h1").fill("Doğrudan yazılan başlık");
  await page.getByLabel("Seçili metni düzenle").click();
  await page.waitForFunction(
    (key) =>
      JSON.parse(localStorage.getItem(key)).content.find((c) => c.id === "home")
        .title.tr === "Doğrudan yazılan başlık",
    key,
  );
  await frame().locator(".hero .button").click();
  await page.waitForFunction(
    () =>
      document
        .querySelector(".site-direct-editor")
        ?.getAttribute("data-edit-key") === "ui:homeExploreMethods",
  );
  await page.getByLabel("Seçili metni düzenle").fill("Hizmetleri incele");
  await frame()
    .locator(".hero .button")
    .filter({ hasText: "Hizmetleri incele" })
    .waitFor();
  await frame()
    .locator(".hero-video-canvas")
    .click({ position: { x: 1000, y: 100 } });
  await page.locator("#site-hero-video").waitFor({ state: "attached" });
  assert.equal(await page.locator("#site-photo").count(), 0);
  assert.equal(await frame().locator(".hero img").count(), 0);
  await page.reload();
  await dismissCookies(frame());
  await frame().locator(".hero h1").waitFor();
  assert.equal(
    await frame().locator(".hero h1").innerText(),
    "Doğrudan yazılan başlık",
  );
  assert.equal(await frame().locator(".hero img").count(), 0);
  const popupPromise = context.waitForEvent("page");
  await page.getByRole("button", { name: "Müşteri önizlemesi ↗" }).click();
  const customer = await popupPromise;
  customer.on("pageerror", (e) => errors.push(e.message));
  await customer.locator(".hero h1").waitFor();
  assert.equal(
    await customer.locator(".hero h1").innerText(),
    "Doğrudan yazılan başlık",
  );
  assert.equal(await customer.locator("#site-inspector").count(), 0);
  assert.equal(await customer.locator("[contenteditable]").count(), 0);
  await frame().locator(".hero h1").click();
  await page.getByLabel("Seçili metni düzenle").fill("İki sekmede aynı sonuç");
  await customer
    .getByRole("heading", { name: "İki sekmede aynı sonuç", exact: true })
    .waitFor();
  assert.equal(await frame().locator("#main > section").count(), 3);
  assert.equal(await frame().locator(".home-studio-card").count(), 2);
  await frame().locator("#home-services-title span").click();
  await page.waitForFunction(
    () =>
      document
        .querySelector(".site-direct-editor")
        ?.getAttribute("data-edit-key") === "ui:homeServices",
  );
  await page.getByLabel("Seçili metni düzenle").fill("Üretim yöntemlerimiz");
  await customer
    .locator("#home-services-title")
    .filter({ hasText: "Üretim yöntemlerimiz" })
    .waitFor();
  await page.reload();
  await dismissCookies(frame());
  await frame().locator("#home-services-title").waitFor();
  assert.equal(
    await frame().locator("#home-services-title").innerText(),
    "Üretim yöntemlerimiz",
  );
  const studioVideoEditorButton = () =>
    frame().getByRole("button", {
      name: "Özel üretim videosunu düzenle",
      exact: true,
    });
  await assertStudioVideoHidden(customer);
  await studioVideoEditorButton().click();
  await page
    .locator(
      '.site-direct-editor[data-edit-key="home.studio.photo"] #site-studio-video',
    )
    .waitFor({ state: "attached" });
  assert.equal(await page.locator("#site-photo").count(), 0);
  await page.locator("#site-studio-video").setInputFiles(studioVideoFile);
  await assertStudioPlayback(frame());
  await assertStudioPlayback(customer);
  const storedStudioVideo = () =>
    page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key + ".design"))?.studioVideo,
      key,
    );
  const { src: uploadedSrc } = await storedStudioVideo();
  assert.match(uploadedSrc, /^idb:/);
  assert.equal(await frame().locator(".hero video").count(), 0);
  await frame().locator(".home-studio-video").click();
  await page
    .getByRole("button", { name: "Videoyu devre dışı bırak", exact: true })
    .click();
  await expect(studioVideoEditorButton()).toBeVisible();
  await assertStudioVideoHidden(customer);
  const assertDisabledVideo = async () => {
    const { disabled, src } = await storedStudioVideo();
    assert.equal(disabled, true);
    assert.equal(src, uploadedSrc);
  };
  await assertDisabledVideo();
  await page.reload();
  await dismissCookies(frame());
  await expect(studioVideoEditorButton()).toBeVisible();
  await assertDisabledVideo();
  await studioVideoEditorButton().click();
  await page
    .getByRole("button", { name: "Videoyu etkinleştir", exact: true })
    .click();
  await assertStudioPlayback(frame());
  await assertStudioPlayback(customer);
  const enabledVideo = await storedStudioVideo();
  assert.equal(enabledVideo.src, uploadedSrc);
  assert.notEqual(enabledVideo.disabled, true);
  await frame().locator(".home-studio-video").click();
  await page
    .getByRole("button", { name: "Özel üretim videosunu kaldır", exact: true })
    .click();
  await expect(studioVideoEditorButton()).toBeVisible();
  await assertStudioVideoHidden(customer);
  assert.equal((await storedStudioVideo())?.src, undefined);
  await customer.screenshot({
    path: "/tmp/home-studio-desktop.png",
    fullPage: true,
  });
  await customer.setViewportSize({ width: 390, height: 844 });
  assert(
    await customer.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await customer.screenshot({
    path: "/tmp/home-studio-mobile.png",
    fullPage: true,
  });
  await customer
    .locator(".home-custom.quote-request")
    .getByRole("link", { name: "Talep oluştur", exact: true })
    .click();
  await customer.locator(".request-simple-form").waitFor();
  await customer.locator(".header-wordmark").click();
  await customer.locator(".home-studio-card").first().waitFor();
  await customer.setViewportSize({ width: 1440, height: 1000 });
  await customer.locator(".site-header a[href='/motosikletler']").click();
  await customer.locator(".brand-card").filter({ hasText: "YAMAHA" }).click();
  await customer.locator(".model-card").filter({ hasText: "MT-25" }).click();
  await customer.getByRole("link", { name: "2022–2026", exact: true }).click();
  await customer.locator(".product-card").first().click();
  await customer
    .getByRole("button", { name: "Sepete ekle", exact: true })
    .click();
  await customer.locator(".bag-link").click();
  await customer.locator(".cart-line").first().waitFor();
  await customer.reload();
  await customer.locator(".cart-line").first().waitFor();
  assert.ok(customer.url().endsWith("#/sepet"));
  await customer.goBack();
  await customer.locator(".product-detail").waitFor();
  await customer.goForward();
  await customer.locator(".cart-line").first().waitFor();
  await page.locator("#site-page").selectOption("models");
  await frame().locator(".model-card img").first().click();
  await page.locator("#site-photo").setInputFiles("public/images/hero.webp");
  await page.waitForFunction(
    (key) =>
      JSON.parse(localStorage.getItem(key)).models.some((m) =>
        m.image.startsWith("data:image/webp"),
      ),
    key,
  );
  await page.locator("#site-page").selectOption("product");
  await frame().locator(".product-copy h1").click();
  await page.getByLabel("Seçili metni düzenle").fill("Özel ürün adı");
  await frame()
    .locator(".product-copy h1")
    .filter({ hasText: "Özel ürün adı" })
    .waitFor();
  await frame().locator(".detail-main-image img").click();
  await page.locator("#site-photo").setInputFiles("public/images/hero.webp");
  await page.waitForFunction(
    (key) =>
      JSON.parse(localStorage.getItem(key)).product_images.some((m) =>
        m.url.startsWith("data:image/webp"),
      ),
    key,
  );
  assert.deepEqual(errors, []);
  await page.screenshot({ path: "/tmp/direct-editor.png", fullPage: true });
  console.log(
    "PASS: homepage studio and request link, editable headings/reload/customer sync, direct editing, customer journey and cart persistence.",
  );
} finally {
  await browser.close();
}
