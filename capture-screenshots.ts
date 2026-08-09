import { chromium } from "playwright";
import * as fs from "fs";

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const screenshotDir = "./screenshots";

  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  console.log("📸 스크린샷 캡처 중...\n");

  try {
    // 1. 홈페이지
    console.log("1️⃣ 홈페이지 스크린샷...");
    await page.goto("http://localhost:3000", {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `${screenshotDir}/01-home.png`,
      fullPage: true,
    });
    console.log("✓ 저장됨: screenshots/01-home.png");

    // 2. 자료 목록 페이지
    console.log("2️⃣ 자료 목록 페이지 스크린샷...");
    await page.goto("http://localhost:3000/materials", {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `${screenshotDir}/02-materials-list.png`,
      fullPage: true,
    });
    console.log("✓ 저장됨: screenshots/02-materials-list.png");

    // 3. 자료 등록 페이지
    console.log("3️⃣ 자료 등록 페이지 스크린샷...");
    await page.goto("http://localhost:3000/materials/new", {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `${screenshotDir}/03-materials-new.png`,
      fullPage: true,
    });
    console.log("✓ 저장됨: screenshots/03-materials-new.png");

    console.log("\n✅ 모든 스크린샷 캡처 완료!");
    console.log("\n📁 생성된 파일:");
    console.log("  - screenshots/01-home.png");
    console.log("  - screenshots/02-materials-list.png");
    console.log("  - screenshots/03-materials-new.png");

  } catch (error) {
    console.error("❌ 스크린샷 캡처 실패:", error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();
