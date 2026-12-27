import { existsSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const candidates = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
export const chromePath = candidates.find((p) => p && existsSync(p))

export function launch(args = []) {
  if (!chromePath) throw new Error('Chrome not found. Set CHROME_PATH.')
  return puppeteer.launch({ executablePath: chromePath, headless: true, args: ['--hide-scrollbars', '--enable-unsafe-swiftshader', ...args] })
}
