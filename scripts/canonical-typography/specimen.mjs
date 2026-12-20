import {writeFileSync} from 'node:fs';
import {renderTypographySvg} from '../../src/style2/canonical/typography.mjs';
const specimen=(s,t='metallic')=>renderTypographySvg(s,{treatment:t});
const img=s=>'<img class="sample" alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(specimen(s))+'"/>';
const samples=[
 ['CHANNEL WORDMARK','LZX - QUICKFLOW'],
 ['HEADLINE','CONNECT CURSOR\nTO CLOUD MCP'],
 ['CHAPTER TITLE','HOW WEBHOOKS WORK'],
 ['TAGLINE','HOW TECHNOLOGY REALLY WORKS'],
 ['ALPHABET','ABCDEFGHIJKLM\nNOPQRSTUVWXYZ'],
 ['NUMERALS AND SYMBOLS','0123456789 - . ? ! / : +'],
];
const sheet='<!doctype html><html><head><meta charset="utf-8"><title>QuickFlow Display 1.0</title><style>body{margin:0;background:#1D2636;color:#edf5ff;font:18px Arial;padding:42px;box-sizing:border-box}h1{font-size:27px;margin:0 0 24px}section{border-top:1px solid #4a5569;padding:18px 0 24px}label{font-size:13px;color:#aabbce;letter-spacing:1.5px;display:block;margin-bottom:12px}img.sample{display:block;width:100%;height:auto;max-height:170px}section:first-of-type img.sample{max-height:100px}.ref{width:100%;max-height:150px;object-fit:contain}</style></head><body><h1>QuickFlow Display · Canonical Typography 1.0</h1>'+samples.map(([label,s])=>'<section><label>'+label+'</label>'+img(s)+'</section>').join('')+'</body></html>';
writeFileSync(new URL('../../public/images/typography-v1/specimen.html',import.meta.url),sheet);
writeFileSync(new URL('../../public/images/typography-v1/wordmark.svg',import.meta.url),specimen(samples[0][1]));
