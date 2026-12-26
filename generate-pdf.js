
const { chromium } = require("playwright");
const path = require("path");
const { pathToFileURL } = require("url");

async function generateResume() {
    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage();

    const resumePath = path.join(__dirname, "resume.html");

    await page.goto(pathToFileURL(resumePath).href, {
        waitUntil: "networkidle"
    });

    // Wait for fonts to load
    await page.evaluate(() => document.fonts.ready);

    // Generate A4 PDF
    await page.pdf({
        path: path.join(__dirname, "resume.pdf"),
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true
    });

    await browser.close();

    console.log("Resume PDF generated successfully!");
}

generateResume().catch(error => {
    console.error(error);
    process.exit(1);
});
