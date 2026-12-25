import p from 'puppeteer-core';import {existsSync} from 'node:fs';
const X=process.env.CHROME||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
export const chrome=()=>p.launch({executablePath:X,headless:true,args:['--allow-file-access-from-files']});
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
