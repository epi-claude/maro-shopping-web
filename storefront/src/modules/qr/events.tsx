"use client"

import { useEffect, useRef } from "react"
import type { Placement } from "./config"

const actions = ["vip_request", "enquiry", "shop", "contact", "directions", "call",
  "Instagram", "Facebook", "TikTok"]

// Local events only. A consent-aware site listener can forward these to analytics.
export default function Events({ placement }: { placement: Placement }) {
  const anchor = useRef<HTMLSpanElement>(null)
  const viewed = useRef<Placement | null>(null)
  useEffect(() => {
    const root = anchor.current?.parentElement
    if (!root) return
    function emit(event: string, action?: string) {
      window.dispatchEvent(new CustomEvent("maro:qr", {
        detail: action ? { event, placement, action } : { event, placement },
      }))
    }
    if (viewed.current !== placement) {
      viewed.current = placement
      emit("qr_view")
    }
    function click(e: MouseEvent) {
      if (!(e.target instanceof Element)) return
      const action = e.target.closest("a")?.dataset.action
      if (action && actions.includes(action)) emit("qr_click", action)
    }
    root.addEventListener("click", click)
    return () => root.removeEventListener("click", click)
  }, [placement])
  return <span hidden ref={anchor} />
}
