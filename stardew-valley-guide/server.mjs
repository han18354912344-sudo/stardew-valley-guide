import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {layout} from "./components/layout.mjs";
import {page as home} from "./app/page.mjs";
import {page as characters} from "./app/characters/page.mjs";
import {page as abigail} from "./app/characters/abigail/gifts/page.mjs";
import {page as crops} from "./app/crops/page.mjs";
import {page as spring} from "./app/crops/spring/page.mjs";
import {page as fishing} from "./app/fishing/page.mjs";
import {page as legendary} from "./app/fishing/legendary-fish/page.mjs";
import {page as guides} from "./app/guides/page.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const routes = new Map([["/",home],["/characters",characters],["/characters/abigail/gifts",abigail],["/crops",crops],["/crops/spring",spring],["/fishing",fishing],["/fishing/legendary-fish",legendary],["/guides",guides]]);
const port = Number(process.env.PORT || 3000);

const server = http.createServer(async (req,res)=>{
  try{
    const url = new URL(req.url, `http://${req.headers.host}`);
    if(url.pathname === "/styles.css"){
      const css = await fs.readFile(path.join(root,"public/styles.css"));
      res.writeHead(200,{"content-type":"text/css; charset=utf-8","cache-control":"no-store"});return res.end(css);
    }
    const clean = url.pathname.length>1 ? url.pathname.replace(/\/$/,"") : "/";
    const page = routes.get(clean);
    if(!page){res.writeHead(404,{"content-type":"text/html; charset=utf-8"});return res.end("<h1>404</h1><p>Guide page not found.</p>");}
    res.writeHead(200,{"content-type":"text/html; charset=utf-8","cache-control":"no-store"});
    res.end(layout(page,clean));
  }catch(err){res.writeHead(500);res.end(String(err));}
});
server.listen(port,()=>console.log(`Stardew Valley Guide running at http://localhost:${port}`));
