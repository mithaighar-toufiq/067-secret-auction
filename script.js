const $=id=>document.getElementById(id);let bids=[],ended=false;
const inr=n=>"₹"+n.toLocaleString("en-IN");
function render(){$("count").textContent=bids.length;$("itemTitle").textContent="Item: "+($("item").value.trim()||"Unnamed item");
 if(!bids.length){$("list").innerHTML="<li>No bids yet.</li>";return;}
 $("list").innerHTML=bids.map((b,i)=>"<li>"+b.name.replace(/</g,"&lt;")+" — "+(ended?inr(b.amount):"bid hidden •••")+"</li>").join("");}
$("item").oninput=render;
$("add").onclick=()=>{const name=$("name").value.trim(),amount=parseFloat($("bid").value);$("err").textContent="";
 if(ended){$("err").textContent="Auction already ended. Reset to start again.";return;}
 if(name.length<2){$("err").textContent="Enter the bidder name (at least 2 characters).";return;}
 if(!Number.isFinite(amount)||amount<=0){$("err").textContent="Bid must be a positive amount in ₹.";return;}
 if(bids.some(b=>b.name.toLowerCase()===name.toLowerCase())){$("err").textContent="That name already bid. Use a different name or reset.";return;}
 bids.push({name,amount});$("name").value="";$("bid").value="";$("name").focus();render();
 $("err").style.color="#86efac";$("err").textContent="Bid recorded for "+name+". Amount hidden.";setTimeout(()=>$("err").style.color="#f87171",100);};
$("reveal").onclick=()=>{if(!bids.length){$("err").textContent="No bids to reveal yet.";return;}
 ended=true;const sorted=bids.slice().sort((a,b)=>b.amount-a.amount);const top=sorted[0];
 const tie=sorted.filter(b=>b.amount===top.amount);
 $("winner").textContent=tie.length>1?("Tie between "+tie.map(b=>b.name).join(" and ")+" at "+inr(top.amount)+" — run a tie-break round!")
  :("Winner: "+top.name+" with "+inr(top.amount));
 render();};
$("reset").onclick=()=>{bids=[];ended=false;$("winner").textContent="";$("err").textContent="";render();};
render();
