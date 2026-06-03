fetch('articles.json').then(r=>r.json()).then(data=>{
const tips=['Build projects','Learn CAD tools','Practice coding','Study fundamentals','Join engineering communities'];
document.getElementById('tip').innerHTML=tips[Math.floor(Math.random()*tips.length)];
const cats=[...new Set(data.map(x=>x.category))];
document.getElementById('cats').innerHTML=cats.map(c=>`<div class="cat mb-2">${c}</div>`).join('');
function render(list){document.getElementById('articles').innerHTML=list.map(a=>`<div class="col-md-6 mb-3"><div class="card"><div class="card-body"><h5>${a.title}</h5><p>${a.summary}</p><a href="article.html?id=${a.id}">Read More</a></div></div></div>`).join('')}
render([...data].sort(()=>Math.random()-0.5).slice(0,12));
search.oninput=e=>{let q=e.target.value.toLowerCase();render(data.filter(a=>a.title.toLowerCase().includes(q)||a.category.toLowerCase().includes(q)).slice(0,30))}
});
