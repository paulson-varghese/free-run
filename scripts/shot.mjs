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
const page = await browser.newPage({ viewport: { width: 1024, height: 640 } });
page.setDefaultTimeout(90000);

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

await page.goto(URL, { waitUntil: "load" });
await page.waitForTimeout(4000); // model + textures stream in
await page.screenshot({ path: "scripts/shot-village.png", timeout: 90000 });

// Run forward for a bit.
await page.keyboard.down("w");
await page.waitForTimeout(1300);
await page.keyboard.up("w");
await page.waitForTimeout(700);
await page.screenshot({ path: "scripts/shot-run.png", timeout: 90000 });

// Orbit the camera, then run a different direction.
await page.mouse.move(720, 450);
await page.mouse.down();
await page.mouse.move(980, 470, { steps: 12 });
await page.mouse.up();
await page.keyboard.down("w");
await page.keyboard.down("d");
await page.waitForTimeout(1500);
await page.keyboard.up("w");
await page.keyboard.up("d");
await page.waitForTimeout(700);
await page.screenshot({ path: "scripts/shot-orbit.png", timeout: 90000 });

console.log("CONSOLE ERRORS:", errors.length ? errors : "none");
await browser.close();
