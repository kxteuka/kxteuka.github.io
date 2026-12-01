import type { SvgComponent } from "astro/types"

import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"
import Twitter from "@/assets/icons/twitter.svg"
import Globe from "@/assets/icons/globe.svg"
import Link from "@/assets/icons/link.svg"

import config from "./data/site.json"

const icons: Record<string, SvgComponent> = {
  github: GitHub,
  twitter: Twitter,
  email: Email,
  rss: RSS,
  globe: Globe,
  link: Link,
}

export const SITE = {
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/1200x630.png",
  ...config,
  dir: config.dir === "rtl" ? "rtl" as const : "ltr" as const,
}

export const NAVIGATION = config.navigation ?? []

export const SOCIALS = (config.socials ?? []).map(s => ({
  ...s,
  icon: icons[s.icon] ?? Link,
}))