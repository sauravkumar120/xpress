
fetch('articles.json').then(r=>r.json()).then(data=>{
document.getElementById('hero').innerText=data[Math.floor(Math.random()*data.length)].title;
let show=[...data].sort(()=>Math.random()-0.5).slice(0,12);
render(show);
document.getElementById('search').addEventListener('input',e=>{
let q=e.target.value.toLowerCase();
render(data.filter(a=>a.title.toLowerCase().includes(q)||a.category.toLowerCase().includes(q)).slice(0,50));
});
function render(list){
document.getElementById('articles').innerHTML=list.map(a=>`
<div class="col-md-4 mb-3"><div class="card"><div class="card-body">
<h5>${a.title}</h5><p>${a.summary}</p>
<a href="article.html?id=${a.id}">Read More</a>
</div></div></div>`).join('');
}
});
