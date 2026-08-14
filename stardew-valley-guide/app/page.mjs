import {card} from "../components/layout.mjs";
export const page = {
  title: "Stardew Valley Guide – Characters, Crops, Fishing & Tips",
  description: "A clean fan-made Stardew Valley guide hub for characters, gifts, crops, fishing, and essential gameplay tips.",
  body: `
<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow">● FAN-MADE GUIDE HUB</span>
    <h1>Stardew Valley<br><em>Field Guide.</em></h1>
    <p class="hero-lede">Characters, crops, fishing and the essential details worth checking before your next day in the valley.</p>
    <div class="hero-actions"><a class="button primary" href="/characters">Explore Characters ↗</a><a class="button ghost" href="/crops">View Crop Guide</a></div>
    <div class="hero-metrics"><div><strong>8</strong><span>starter pages</span></div><div><strong>3</strong><span>core topics</span></div><div><strong>1</strong><span>clear route</span></div></div>
  </div>
  <div class="hero-art" aria-label="Abstract farm landscape">
    <div class="sun"></div><div class="hill hill-a"></div><div class="hill hill-b"></div><div class="farmhouse"><i></i><b></b></div><div class="field-lines"></div>
    <span class="art-label">SPRING · YEAR ONE</span>
  </div>
</section>
<section class="section intro-band"><div><span class="section-no">01</span><h2>Start with the questions players actually ask.</h2></div><p>Pick a topic, find the answer fast, then move naturally into the next useful guide. This first build turns a keyword plan into a working page structure.</p></section>
<section class="section"><div class="section-head"><div><span class="eyebrow">POPULAR GUIDES</span><h2>Useful on day one.</h2></div><a href="/guides">Browse all guides ↗</a></div>
<div class="card-grid three">
${card({eyebrow:"CHARACTERS",title:"Abigail Gifts",text:"Loved gifts, easy early-game options, birthday timing and friendship notes.",href:"/characters/abigail/gifts",meta:"Open gift guide",tone:"purple"})}
${card({eyebrow:"CROPS",title:"Best Spring Crops",text:"Compare seed cost, growth time, sell price and the crops that make sense early.",href:"/crops/spring",meta:"Compare spring crops",tone:"gold"})}
${card({eyebrow:"FISHING",title:"Legendary Fish",text:"Check season, location, weather, time windows and practical catch preparation.",href:"/fishing/legendary-fish",meta:"Open fish guide",tone:"blue"})}
</div></section>
<section class="section explore"><div class="section-head"><div><span class="eyebrow">EXPLORE THE VALLEY</span><h2>One site, clear paths.</h2></div></div><div class="topic-grid">
<a href="/characters"><span>01</span><h3>Characters</h3><p>Birthdays, personalities and gift guides.</p><b>→</b></a>
<a href="/crops"><span>02</span><h3>Crops</h3><p>Season planning, growth times and profit notes.</p><b>→</b></a>
<a href="/fishing"><span>03</span><h3>Fishing</h3><p>Locations, seasons, equipment and rare catches.</p><b>→</b></a>
<a href="/guides"><span>04</span><h3>Guides</h3><p>Beginner routes and deeper systems to plan next.</p><b>→</b></a>
</div></section>`
};
