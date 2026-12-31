import { shop } from "@modules/qr/config"

export function GET() {
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0", "N:;" + shop.name + ";;;",
    "FN:" + shop.name, "ORG:" + shop.name,
    "TEL;TYPE=WORK,VOICE:" + shop.phone, "EMAIL:" + shop.email,
    "URL:" + shop.home,
    ["ADR;TYPE=WORK:", "", shop.street, shop.town, "", "", shop.country].join(";"),
    "END:VCARD", "",
  ]
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Maro.Shopping.vcf"',
    },
  })
}
