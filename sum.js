const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const seeds = [64,65,66,67,68,69,70,71,72,73];
  let grandTotal = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    await page.goto(url);
    await page.waitForSelector('table');

    const numbers = await page.$$eval('table td', cells =>
      cells.map(cell => Number(cell.innerText.trim()))
    );

    const total = numbers.reduce((a, b) => a + b, 0);

    console.log(`Seed ${seed} total:`, total);

    grandTotal += total;
  }

  console.log("TOTAL_SUM:", grandTotal);

  await browser.close();
})();