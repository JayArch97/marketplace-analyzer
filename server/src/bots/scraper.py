import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=50)
        page = await browser.new_page()
        async with page.expect_request("http://facebook.com/marketplace") as first:
            await page.goto("https://facebook.com/marketplace")

        await browser.close()

asyncio.run(main())