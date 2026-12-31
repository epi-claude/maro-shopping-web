import { expect, test } from "@playwright/test"

for (const id of ["c", "w"]) {
  const counter = id === "c"
  test("printed QR /go/" + id, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.addInitScript(() => {
      window.addEventListener("maro:qr", (event) =>
        console.log("qr-test:" + JSON.stringify((event as CustomEvent).detail)))
    })
    const events: string[] = []
    page.on("console", m => { if (m.text().startsWith("qr-test:")) events.push(m.text().slice(8)) })
    const response = await page.goto("/go/" + id + "?src=print")
    expect(response?.status()).toBe(200)
    const url = new URL(page.url())
    expect(url.pathname).toBe("/tt/go/" + id)
    expect(url.searchParams.get("src")).toBe("print")
    await expect(page.getByRole("heading", {level:1})).toHaveText(counter ? "Be the first to know" : "Caught your eye?")
    const link = (name:string) => page.getByRole("link",{name,exact:true})
    await expect(link("Shop online")).toHaveAttribute("href","https://maro.shopping/")
    await expect(link("Instagram")).toHaveAttribute("href","https://www.instagram.com/maroshopping_tt/")
    await expect(link("Facebook")).toHaveAttribute("href","https://www.facebook.com/p/MaroShopping-Shoppes-of-Maraval-61581274442979/")
    await expect(link("TikTok")).toHaveAttribute("href","https://www.tiktok.com/@maroshopping_tt")
    const primary = link(counter ? "Join via WhatsApp" : "Ask on WhatsApp")
    const wa = new URL((await primary.getAttribute("href"))!)
    expect(wa.origin + wa.pathname).toBe("https://wa.me/18687619822")
    expect(wa.searchParams.get("text")).toContain(counter ? "STOP" : "sizes")
    if (counter) await expect(link("Save our contact")).toHaveAttribute("href","/api/qr/contact")
    else {
      await expect(link("Get directions")).toHaveAttribute("href",/maps.*Maraval/)
      expect(wa.searchParams.get("text")).not.toContain("VIP")
    }
    await expect.poll(() => page.evaluate(() => Array.from(document.images).filter(i => i.naturalWidth > 0).length)).toBeGreaterThanOrEqual(2)
    for (const width of [320,390,768,1280]) {
      await page.setViewportSize({width,height:844})
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    }
    await expect.poll(() => events.length).toBeGreaterThan(0)
    // Prevent external navigation. Never send a test message.
    await primary.evaluate(el => el.addEventListener("click", e => e.preventDefault(), {once:true}))
    await primary.click()
    await expect.poll(() => events.length).toBe(2)
    expect(events.map(s => JSON.parse(s))).toEqual([
      {event:"qr_view",placement:id},
      {event:"qr_click",placement:id,action:counter?"vip_request":"enquiry"},
    ])
  })
}
test("contact download", async ({request}) => {
  const r = await request.get("/api/qr/contact", {maxRedirects:0})
  expect(r.status()).toBe(200)
  expect(r.headers()["content-type"]).toContain("text/vcard")
  expect(r.headers()["content-disposition"]).toContain("Maro.Shopping.vcf")
  const card = await r.text()
  for (const field of ["FN:Maro.Shopping","+18687619822","URL:https://maro.shopping/","info@maro.shopping","3 Saddle Road","END:VCARD\r\n"])
    expect(card).toContain(field)
})
