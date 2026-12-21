// tests/firefox-ophalen.test.js
const test=require("node:test");
const assert=require("node:assert/strict");
const http=require("node:http");
const {haalViaFirefox,sluitFirefox}=require("../basis/firefox-ophalen");
test("Firefox haalt gerenderde DOM op en bedient een knop Meer laden",async()=>{
 const server=http.createServer((req,res)=>{
  res.writeHead(200,{"content-type":"text/html; charset=utf-8"});
  if(req.url==="/nieuws")return res.end('<!doctype html><html lang="nl"><body><main><article><h2>Eerste bericht</h2></article></main><button id="meer">Meer laden</button><script>document.querySelector("#meer").addEventListener("click",()=>{document.querySelector("main").insertAdjacentHTML("beforeend","<article><h2>Tweede bericht geladen met JavaScript</h2></article>");document.querySelector("#meer").remove();});</script></body></html>');
  res.end("<html><body>onbekend</body></html>");
 });
 await new Promise(r=>server.listen(0,"127.0.0.1",r));
 const basis="http://127.0.0.1:"+server.address().port;
 try{
  const html=await haalViaFirefox(basis+"/nieuws",{browser:{meerLadenMax:2},browserSettleMs:100});
  assert.match(html,/Eerste bericht/);assert.match(html,/Tweede bericht geladen met JavaScript/);
 }finally{await sluitFirefox();await new Promise(r=>server.close(r));}
});
