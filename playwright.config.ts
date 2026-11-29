import {defineConfig} from '@playwright/test'
import {existsSync} from 'node:fs'
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe'
export default defineConfig({testDir:'./e2e',workers:1,timeout:60000,use:{deviceScaleFactor:2,baseURL:'http://127.0.0.1:4175',launchOptions:{executablePath:existsSync(chrome)?chrome:undefined,args:['--disable-gpu']}},webServer:{command:'npm run build && npm run preview -- --host 127.0.0.1 --port 4175',url:'http://127.0.0.1:4175',reuseExistingServer:true}})


