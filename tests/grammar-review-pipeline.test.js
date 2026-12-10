'use strict';
// v2.20 F22-007 (AC-F22-007-02): the grammar review logic shared by v2.10 and v2.20 (web/data/grammar-review-pipeline.js,
// scripts/grammar-review-cli.js) leaves the v2.10 output unchanged. Hashes taken before the extraction (2026-12-09).
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const r=require('../web/data/v210-grammar-review.js');
const h=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
assert.strictEqual(h(r.items()),'cacf910e87873558c846f5f1a57f67c32414b8797227184eebcaa0c5da01cebe','v2.10 items');
assert.strictEqual(h(r.items().map(r.snapshot)),'d349058fa7bdc569739180bbca845741e849fba7df9f10745e133f3a47534f0e','v2.10 snapshots');
assert.strictEqual(h(r.browserData()),'e4a6c0f6d854907f95ebf96220311385c888fdfc46b1d17bdeaa2352c84498a5','v2.10 browser data');
assert.strictEqual(h(r.accepted()),'54c74a2aa557fb7f1611b02eef2e24c84c0bacadc81722658dfb03955c4e3de8','v2.10 accepted items');
// The v2.10 wording-confirmation output (web/data/grammar-confirm-pipeline.js) is unchanged too.
const c=require('../web/data/v210-grammar-confirm.js'),cEmpty={schema:c.SCHEMA,decisions:[]};
assert.strictEqual(h(c.items()),'383cc79ceb3af706b1e693ac943ef34dbecbfaa853540c1a01a546bde6b1db69','v2.10 confirm items');
assert.strictEqual(h(c.items().map(c.snapshot)),'d569ab36fa3c1102c403689297064206e432d511dd8feed33f7fe2eab58d9399','v2.10 confirm snapshots');
assert.strictEqual(h([...c.held()]),'4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945','v2.10 confirm held');
assert.strictEqual(h([...c.held(cEmpty)]),'09cd5250101d7a957bfdebbe2196edbddec54219906b1496805b8d850ae0d11e','v2.10 confirm held (empty store)');
assert.strictEqual(h(c.prepareSheet({number:9,source:cEmpty})),'2817ca36ab467f49b1d39e3b122e55b77483d3f7f11ff2245e0a91bee5f57be7','v2.10 confirm sheet');
// The generated v2.10 browser file is byte-identical to what the shared CLI writes.
const file=path.join(__dirname,'..','web','data','v210-grammar-browser.js');
assert.strictEqual(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),'24825a57d8754d0f3b49ff81a119b4e700e90bc9809416ac3a541008f518a80c','v2.10 browser file');
console.log('grammar review pipeline: v2.10 output unchanged');
