import Landing from "@modules/qr/landing"
import { metadataFor } from "@modules/qr/config"

export const metadata = metadataFor("c")

export default function Page() {
  return <Landing placement="c" />
}
