const examples = {
  path: {label:'A path with six vertices', points:[[35,110],[109,110],[183,110],[257,110],[331,110],[405,110]],edges:[[0,1],[1,2],[2,3],[3,4],[4,5]],components:1,cycles:0,polynomial:'1',note:'A connected path has no independent cycle. Its homotopy polynomial is 1.'},
  cycle: {label:'A cycle with six vertices',points:[[220,25],[310,70],[310,150],[220,195],[130,150],[130,70]],edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]],components:1,cycles:1,polynomial:'x',note:'Closing the path adds one independent cycle without changing the component count.'},
  triangles: {label:'Two disjoint triangles',points:[[110,38],[35,175],[185,175],[330,38],[255,175],[405,175]],edges:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]],components:2,cycles:2,polynomial:'2x',note:'Each separate triangle has one independent cycle: two components contribute x + x = 2x.'}
};
function showGraph(key){
  const g=examples[key],svg=document.getElementById('graph');
  svg.replaceChildren();svg.setAttribute('aria-label',g.label);
  const ns='http://www.w3.org/2000/svg';
  for(const [a,b] of g.edges){const el=document.createElementNS(ns,'line');el.setAttribute('x1',g.points[a][0]);el.setAttribute('y1',g.points[a][1]);el.setAttribute('x2',g.points[b][0]);el.setAttribute('y2',g.points[b][1]);el.setAttribute('stroke','#7ba4bd');el.setAttribute('stroke-width','3');svg.append(el);}
  for(const [i,p] of g.points.entries()){const el=document.createElementNS(ns,'circle');el.setAttribute('cx',p[0]);el.setAttribute('cy',p[1]);el.setAttribute('r','9');el.setAttribute('fill',key==='triangles'&&i>=3?'#258778':'#174d79');svg.append(el);}
  for(const id of ['components','cycles','polynomial'])document.getElementById(id).textContent=g[id];
  document.getElementById('graph-note').textContent=g.note;
  for(const b of document.querySelectorAll('[data-graph]')){const active=b.dataset.graph===key;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}
}
document.querySelectorAll('[data-graph]').forEach(b=>b.addEventListener('click',()=>showGraph(b.dataset.graph)));
showGraph('path');
