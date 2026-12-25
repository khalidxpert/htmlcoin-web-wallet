import { start } from './bookcore.mjs';
const got = {}; start(async l => got[l] ||= await (await fetch('/faq/' + l + '.json')).json());
