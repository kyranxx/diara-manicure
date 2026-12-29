import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const root = process.cwd()

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8")
}

const analyticsRuntime = read("components/analytics-runtime.tsx")
const siteRuntime = read("components/site-runtime-script.ts")

assert.match(
  analyticsRuntime,
  /import Script from "next\/script"/,
  "site runtime should use Next Script instead of a raw server-rendered script",
)
assert.match(
  analyticsRuntime,
  /strategy="afterInteractive"/,
  "site runtime should execute after hydration starts to avoid mutating server HTML before React hydrates",
)
assert.doesNotMatch(
  analyticsRuntime,
  /<script\s/,
  "site runtime must not render as a raw lowercase script tag",
)

assert.match(
  read("app/api/markdown/route.ts"),
  /searchParams\.get\("path"\) \?\? url\.pathname/,
  "AI tools must get the text version of the page they asked for, not of the homepage",
)

assert.match(
  siteRuntime,
  /setBannerOpen\(false\)/,
  "cookie banner should close after consent is stored",
)

assert.match(
  siteRuntime,
  /const granted = consent && consent\.analyticsStorage === "granted";\s+if \(!clarityLoaded\) \{\s+if \(!granted\) return;/,
  "Microsoft Clarity must not load without analytics consent",
)

console.log("runtime regression check passed")
