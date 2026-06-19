import { chromium } from "playwright";

const URL = "http://localhost:5173/";

const browser = await chromium.launch({
  args: [
    "--enable-unsafe-swiftshader",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
  ],
});
const context = await browser.newContext({
  viewport: { width: 412, height: 820 },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
page.setDefaultTimeout(90000);

const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

await page.goto(URL, { waitUntil: "load" });
await page.waitForTimeout(4500);

const joystick = page.locator(".joystick");
console.log("joystick visible:", await joystick.isVisible());
await page.screenshot({ path: "scripts/shot-mobile-idle.png", timeout: 90000 });

// Push the joystick up to run forward, hold while capturing.
const box = await joystick.boundingBox();
const cx = box.x + box.width / 2;
const cy = box.y + box.height / 2;
await page.mouse.move(cx, cy);
await page.mouse.down();
await page.mouse.move(cx + 20, cy - 60, { steps: 8 });
await page.waitForTimeout(1600);
await page.screenshot({ path: "scripts/shot-mobile-run.png", timeout: 90000 });
await page.mouse.up();

console.log("CONSOLE ERRORS:", errors.length ? errors : "none");
await browser.close();
