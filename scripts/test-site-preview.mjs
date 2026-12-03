import { dismissCookies } from "./test-cookie-helper.mjs";
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage(),
    errors = [],
    apiCalls = [];
  page.on("pageerror", (error) => {
    errors.push(error.message);
    console.log("Browser error:", error.message);
  });
  page.on("request", (request) => {
    if (/\/api\//.test(request.url())) apiCalls.push(request.url());
  });
  await page.goto(
    process.env.TEST_PANEL_URL || "http://localhost:4173/docs/panel.html",
  );
  const frame = () => page.frameLocator("#site-frame");
  await frame().locator(".hero h1").waitFor({ timeout: 20000 });
  await dismissCookies(frame());
  assert.match(
    await frame().locator(".hero h1").innerText(),
    /Karbonfiber uygulama ve üretim/,
  );
  assert.ok(
    await page
      .locator("#site-preview-shell")
      .evaluate((el) => el.classList.contains("site-preview-expanded")),
  );
  assert.equal(await page.locator("#site-inspect").isChecked(), true);
  await page.locator("#site-inspect").uncheck();
  await frame().locator(".hero-video-canvas").waitFor();
  assert.equal(await frame().locator(".hero img").count(), 0);
  await page.screenshot({
    path: "/tmp/site-preview-desktop.png",
    fullPage: true,
  });
  assert.deepEqual(
    await frame()
      .locator("#main > section")
      .evaluateAll((sections) =>
        sections.map((section) => section.querySelector("h1, h2")?.textContent),
      ),
    [
      "Karbonfiber uygulama ve üretim",
      "ÜRETİM YÖNTEMLERİ / 01—02",
      "Ürününü bulamadın mı?",
    ],
  );
  const studio = frame().locator("#main > .hero + .home-studio");
  assert.deepEqual(
    await studio.getByRole("heading", { level: 2 }).allTextContents(),
    ["ÜRETİM YÖNTEMLERİ / 01—02", "Sen hangisini seçmelisin?"],
  );
  assert.ok(
    await studio.evaluate(
      (section) =>
        getComputedStyle(section).backgroundColor ===
        getComputedStyle(document.body).backgroundColor,
    ),
  );
  assert.equal(
    await studio
      .locator(".home-studio-intro img, .home-studio-intro video")
      .count(),
    0,
  );
  assert.equal(await studio.locator(".home-studio-video, video").count(), 0);
  const images = studio.locator(".home-studio-scene img");
  assert.equal(await images.count(), 2);
  await images.evaluateAll((items) =>
    Promise.all(items.map((image) => image.decode())),
  );
  const scenes = studio.locator(".home-studio-scene");
  assert.equal(await scenes.count(), 2);
  async function assertSceneLayout(stacked) {
    const layouts = await scenes.evaluateAll((items) =>
      items.map((scene) => {
        const media = scene.querySelector(".home-studio-scene-image");
        const image = media.querySelector("img");
        return {
          box: scene.getBoundingClientRect().toJSON(),
          image: image.getBoundingClientRect().toJSON(),
          media: media.getBoundingClientRect().toJSON(),
          naturalRatio: image.naturalWidth / image.naturalHeight,
          copy: scene
            .querySelector(".home-studio-scene-copy")
            .getBoundingClientRect()
            .toJSON(),
        };
      }),
    );
    assert.ok(layouts[0].box.bottom <= layouts[1].box.top);
    for (const [
      index,
      { box, image, media, naturalRatio, copy },
    ] of layouts.entries()) {
      assert.ok(Math.abs(image.width / image.height - naturalRatio) < 0.01);
      assert.ok(Math.abs(image.width - media.width) <= 1);
      assert.ok(Math.abs(image.height - media.height) <= 1);
      assert.ok(Math.abs(image.top - media.top) <= 1);
      if (stacked) {
        assert.ok(Math.abs(image.width - box.width) <= 1);
        assert.ok(image.bottom < copy.top);
      } else {
        assert.ok(Math.abs(image.width / box.width - 0.64) < 0.01);
        assert.ok(
          Math.abs(image.top + image.height / 2 - copy.top - copy.height / 2) <=
            1,
        );
        assert.ok(
          index === 0 ? image.right < copy.left : copy.right < image.left,
        );
      }
    }
  }
  await assertSceneLayout(false);
  assert.equal(
    await frame()
      .locator("body")
      .evaluate(() => window.scrollY),
    0,
  );
  assert.equal(
    await studio
      .getByRole("checkbox", { name: "Görsel dönüşüm", exact: true })
      .count(),
    1,
  );
  await frame().getByRole("button", { name: "Yöntemleri keşfet" }).click();
  const methodsHasFocus = () =>
    studio
      .locator("#hizmetler")
      .evaluate((section) => document.activeElement === section);
  assert.ok(await methodsHasFocus());
  const quiz = studio.locator(".home-studio-methods + .home-method-quiz");
  const answer = (name, value) =>
    quiz.locator(`input[name="${name}"][value="${value}"]`);
  const next = quiz.getByRole("button", { name: "Devam et", exact: true });
  const back = quiz.getByRole("button", { name: "Geri", exact: true });
  const result = quiz.locator(".method-quiz-result");
  assert.equal(await quiz.locator("img, video, svg, a").count(), 0);
  assert.equal(
    await quiz
      .getByRole("button", { name: "Sana uygun yöntemi keşfet", exact: true })
      .count(),
    0,
  );
  assert.ok(await next.isDisabled());
  assert.ok(
    await quiz
      .getByRole("checkbox", { name: "Görsel dönüşüm", exact: true })
      .isVisible(),
  );
  assert.deepEqual(
    await quiz.locator(".method-quiz-option-index").allTextContents(),
    ["01", "02", "03", "04"],
  );
  assert.ok(
    await quiz.getByText(/daha sportif bir karakter kazandırmak/).isVisible(),
  );
  const columns = await quiz
    .locator(".method-quiz-option")
    .first()
    .evaluate((row) => {
      const title = row
        .querySelector(".method-quiz-option-title")
        .getBoundingClientRect();
      const detail = row
        .querySelector(".method-quiz-option-detail")
        .getBoundingClientRect();
      return { titleRight: title.right, detailLeft: detail.left };
    });
  assert.ok(columns.titleRight < columns.detailLeft);
  await answer("purpose", "appearance").check();
  await answer("purpose", "durability").check();
  await next.click();
  await answer("load", "none").waitFor();
  assert.equal(await next.count(), 0);
  await answer("load", "none").dblclick();
  await answer("safety", "appearance").waitFor();
  assert.equal(await quiz.locator("input:checked").count(), 0);

  async function single(name, value) {
    const field = answer(name, value);
    await field.waitFor();
    // The visible selection has a short click guard while the next question settles.
    await page.waitForTimeout(180);
    await field.locator("..").click();
    await field.waitFor({ state: "detached" });
  }
  await single("safety", "appearance");
  await single("heat", "ambient");
  await single("flex", "rigid");
  await single("impact", "rare");
  await page.waitForTimeout(180);
  await answer("environment", "water").check();
  await answer("environment", "sun").check();
  assert.equal(await quiz.locator("input:checked").count(), 2);
  await answer("environment", "none").check();
  assert.equal(await quiz.locator("input:checked").count(), 1);
  await answer("environment", "sun").check();
  assert.ok(!(await answer("environment", "none").isChecked()));
  await next.click();
  await single("material", "rigidPlastic");
  await single("original", "coat");
  await single("weight", "limitGain");
  await single("mounts", "complex");
  await single("clearance", "tight");
  await single("priority", "economy");

  await result
    .getByRole("heading", { name: "Karbon Fiber Laminasyon", exact: true })
    .waitFor();
  assert.ok(
    await result.locator('ol [data-reason="mountsOriginal"]').isVisible(),
  );
  assert.ok(
    await result
      .getByText(
        /bağlantı ayaklarını, klipsleri ve vida yuvalarını olduğu gibi koruyoruz/,
      )
      .isVisible(),
  );
  assert.equal(
    await result.getByText(/Güneş gören yüzeylerde UV koruması/).count(),
    0,
  );
  assert.equal(
    await result.getByRole("heading", { name: "Sonuç", exact: true }).count(),
    0,
  );
  assert.equal(
    await result.locator("img, video, svg, a, input, form").count(),
    0,
  );
  assert.equal(
    await result
      .locator("button, .method-quiz-actions, .method-quiz-conclusion")
      .count(),
    0,
  );
  assert.ok(await result.locator(".method-quiz-note").isVisible());
  assert.deepEqual(
    await result
      .locator("header, section")
      .evaluateAll((sections) =>
        sections.map((section) =>
          section.classList.contains("method-quiz-result-head")
            ? "recommendation"
            : section.getAttribute("aria-labelledby"),
        ),
      ),
    [
      "recommendation",
      "method-quiz-reasons-title",
      "method-quiz-alternative-title",
    ],
  );
  assert.equal(
    await result
      .getByText(
        /Teknik kontroller|Kararımız hangi durumda değişebilir|Dikkat edilmesi gerekenler/,
      )
      .count(),
    0,
  );
  assert.notEqual(await quiz.getAttribute("data-no-analytics"), null);

  await choose("catalog");
  await choose("home");
  assert.equal(await quiz.locator("input:checked").count(), 0);
  await answer("purpose", "appearance").check();
  await answer("purpose", "durability").check();
  await next.click();
  await single("load", "none");
  await back.click();
  assert.ok(await answer("load", "none").isChecked());
  await back.click();
  assert.ok(await answer("purpose", "appearance").isChecked());
  assert.ok(await answer("purpose", "durability").isChecked());
  await next.click();
  assert.ok(await answer("load", "none").isChecked());
  await single("load", "none");
  await single("safety", "critical");
  await single("heat", "ambient");
  await single("flex", "mild");
  assert.equal(await quiz.locator("progress").getAttribute("max"), "12");
  await back.click();
  assert.ok(await answer("flex", "mild").isChecked());
  await single("flex", "rigid");
  assert.equal(await quiz.locator("progress").getAttribute("max"), "13");
  await back.click();
  await single("flex", "functional");
  await single("impact", "rare");
  await page.waitForTimeout(180);
  await answer("environment", "sun").check();
  await next.click();
  await single("material", "rigidPlastic");
  await single("original", "replace");
  await single("weight", "limitGain");
  await single("mounts", "complex");
  await answer("priority", "economy").waitFor();
  assert.equal(await quiz.locator("progress").getAttribute("max"), "12");
  assert.equal(await quiz.locator('input[name="clearance"]').count(), 0);
  await single("priority", "economy");
  await result
    .getByRole("heading", { name: "Vakum İnfüzyonu", exact: true })
    .waitFor();
  assert.equal(
    await result.getAttribute("data-production-status"),
    "engineering_validation_required",
  );
  assert.ok(
    await result
      .getByText(/Üretimden önce mühendislik hesabı ve gerekli testlerle/)
      .isVisible(),
  );
  assert.equal(
    await result.locator('[data-reason="tightClearance"]').count(),
    0,
  );
  assert.equal(
    await result
      .locator("button, .method-quiz-actions, .method-quiz-conclusion")
      .count(),
    0,
  );
  assert.ok(await result.locator(".method-quiz-note").isVisible());
  const request = frame().locator(
    "#main > .home-studio + .home-custom.quote-request",
  );
  assert.equal(await request.locator(".home-custom-card").count(), 1);
  const requestLinks = frame()
    .locator("#main")
    .getByRole("link", { name: "Talep oluştur", exact: true });
  assert.equal(await requestLinks.count(), 1);
  await request
    .getByRole("link", { name: "Talep oluştur", exact: true })
    .click();
  await frame().locator("#talep-formu form").waitFor();
  console.log("PASS: visual-first homepage uses actual storefront.");
  const cases = {
    brands: ".brand-card",
    models: ".model-card",
    years: ".years a",
    fitment: ".product-card",
    catalog: ".catalog-tools",
    product: ".product-detail",
    cart: ".cart-line",
    checkout: ".checkout-form",
    about: ".prose-page",
    contact: ".prose-page",
    faq: ".prose-page",
    shipping: ".prose-page",
    distanceSales: ".legal-page",
    preInformation: ".legal-page",
    privacy: ".prose-page",
    terms: ".prose-page",
  };
  async function choose(value) {
    await page.locator("#site-page").selectOption(value);
    await page.waitForFunction(
      () => document.getElementById("site-loading")?.textContent === "Hazır",
    );
    await dismissCookies(frame());
  }
  for (const [id, selector] of Object.entries(cases)) {
    await choose(id);
    await frame().locator(selector).first().waitFor();
    if (id === "brands")
      assert.equal(await frame().locator(".brand-card").count(), 3);
    if (id === "checkout") {
      assert.ok(
        await frame().getByLabel("Ad soyad", { exact: true }).isDisabled(),
      );
      await frame()
        .getByRole("button", { name: "iyzico ile ödemeye geç", exact: true })
        .click();
      await frame().getByRole("alert").waitFor();
    }
  }
  console.log(
    "PASS: all storefront screens render; checkout preview cannot send requests.",
  );
  await choose("home");
  assert.equal(await page.locator("#site-lang").count(), 0);
  assert.equal(await frame().locator("#language").count(), 0);
  assert.equal(await frame().locator("html").getAttribute("lang"), "tr");
  await page.getByRole("button", { name: "Mobil", exact: true }).click();
  assert.equal(
    await frame()
      .locator("html")
      .evaluate(() => innerWidth),
    390,
  );
  assert.equal(
    await frame()
      .locator("body")
      .evaluate((el) => el.scrollWidth),
    390,
  );
  await assertSceneLayout(true);
  await page.screenshot({
    path: "/tmp/site-preview-mobile.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Tablet", exact: true }).click();
  assert.equal(
    await frame()
      .locator("html")
      .evaluate(() => innerWidth),
    768,
  );
  await assertSceneLayout(true);
  await page.getByRole("button", { name: "Masaüstü", exact: true }).click();
  assert.equal(
    await frame()
      .locator("html")
      .evaluate(() => innerWidth),
    1280,
  );
  await page.locator("#site-inspect").check();
  await frame().locator(".hero h1").click();
  await page.waitForFunction(() =>
    document
      .querySelector("#site-inspector h3")
      ?.textContent.includes("Ana başlık"),
  );
  await page.locator(".site-change-note summary").click();
  await page
    .getByLabel("Ne değişsin?", { exact: true })
    .fill("Başlığı biraz küçültelim.");
  const note = await page
    .getByLabel("Paylaşılacak değişiklik notu", { exact: true })
    .inputValue();
  assert.match(note, /home\.hero\.title/);
  assert.match(note, /Başlığı biraz küçültelim/);
  assert.ok(note.includes("\n"));
  await page.getByRole("button", { name: "Notu kopyala", exact: true }).click();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /home\.hero\.title/,
  );
  await page
    .getByRole("button", { name: "Ana sayfa metnini düzenle ↗", exact: true })
    .click();
  const draftTitle = "Deneme tasarım başlığı <özel>";
  await page.getByLabel("Başlık / TR", { exact: true }).fill(draftTitle);
  await page
    .getByRole("button", { name: "Kaydet", exact: true })
    .count()
    .then(async (count) => {
      if (count)
        await page.getByRole("button", { name: "Kaydet", exact: true }).click();
      else
        await page
          .getByRole("button", { name: "Değişiklikleri kaydet ✓", exact: true })
          .click();
    });
  await frame().locator(".hero h1").waitFor();
  assert.equal(await frame().locator(".hero h1").innerText(), draftTitle);
  await page.reload();
  await dismissCookies(frame());
  await frame().locator(".hero h1").waitFor();
  assert.equal(await frame().locator(".hero h1").innerText(), draftTitle);
  assert.equal(await page.locator("#site-inspect").isChecked(), true);
  await page.locator("#site-inspect").uncheck();
  console.log(
    "PASS: three device sizes/Turkish, section targeting, note copy and live draft editing survive reload.",
  );
  await choose("brands");
  await frame().locator(".brand-card").filter({ hasText: "YAMAHA" }).click();
  await frame().getByRole("heading", { name: "Modelinizi seçin." }).waitFor();
  await frame().locator(".model-card").filter({ hasText: "MT-25" }).click();
  await frame().getByRole("link", { name: "2022–2026", exact: true }).click();
  await frame().locator(".product-card").first().click();
  await frame()
    .getByRole("button", { name: "Sepete ekle", exact: true })
    .click();
  await frame().locator(".bag-link").click();
  await frame().locator(".cart-line").first().waitFor();
  assert.equal(await page.locator("#site-page").inputValue(), "cart");
  await choose("product");
  await page.locator("#site-inspect").check();
  await frame().locator(".product-copy h1").click();
  await page.locator(".site-change-note summary").click();
  await page
    .getByRole("button", { name: "Ürün kaydını düzenle ↗", exact: true })
    .click();
  await page.getByLabel("Yayında", { exact: true }).uncheck();
  await page
    .getByRole("button", { name: "Değişiklikleri kaydet ✓", exact: true })
    .click();
  await frame()
    .getByRole("heading", { name: "Bu sayfa şu anda yayında değil." })
    .waitFor();
  assert.match(
    await page.locator("#site-product option:checked").innerText(),
    /Taslak/,
  );
  console.log(
    "PASS: unpublished products stay editable in the panel and close their preview detail page.",
  );
  assert.deepEqual(apiCalls, []);
  assert.deepEqual(errors, []);
  console.log(
    "PASS: in-preview brand/model/year/product/cart navigation stays inside the preview; no API requests.",
  );
} finally {
  await browser.close();
}
