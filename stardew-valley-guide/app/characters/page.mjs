import {characters} from "../../data/characters.mjs";
import {breadcrumb} from "../../components/layout.mjs";
export const page = {title:"Stardew Valley Characters Guide",description:"Browse Stardew Valley characters, birthdays, short profiles and gift-guide entry points.",body:`
<section class="page-hero warm">${breadcrumb([["Home","/"],["Characters","/characters"]])}<span class="eyebrow">PELICAN TOWN DIRECTORY</span><h1>Stardew Valley<br>Characters.</h1><p>Meet the people of the valley, note important birthdays, and jump into focused relationship and gift guides.</p></section>
<section class="section"><div class="directory-grid">${characters.map((c,i)=>`<article class="person-card"><div class="avatar">${String(i+1).padStart(2,"0")}</div><div><span class="card-kicker">Birthday · ${c.birthday}</span><h2>${c.name}</h2><p>${c.note}</p><a href="${c.href}">${c.tag} ↗</a></div></article>`).join("")}</div></section>
<section class="section next-strip"><div><span class="eyebrow">KEEP EXPLORING</span><h2>Plan the rest of your day.</h2></div><nav><a href="/crops">Crops ↗</a><a href="/fishing">Fishing ↗</a><a href="/guides">Guides ↗</a></nav></section>`};
