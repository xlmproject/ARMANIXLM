const state = { tokens: [], category: 'All' };
    const grid = document.getElementById('grid');
    const search = document.getElementById('search');
    const filters = document.getElementById('filters');
    const count = document.getElementById('count');
    const empty = document.getElementById('empty');
    function makeCard(t){
      const card = document.createElement('article'); card.className='token-card';
      const top=document.createElement('div');top.className='card-top';
      const frame=document.createElement('div');frame.className='logo-frame';
      const img=document.createElement('img');img.src=t.logo;img.alt=t.name+' custom directory thumbnail';img.loading='lazy';frame.appendChild(img);
      const meta=document.createElement('div');meta.className='token-meta';
      const name=document.createElement('div');name.className='token-name';name.textContent=t.name;
      const cat=document.createElement('div');cat.className='token-cat';cat.textContent=t.category;
      meta.append(name,cat);top.append(frame,meta);
      const desc=document.createElement('p');desc.className='card-desc';desc.textContent=t.description;
      const bottom=document.createElement('div');bottom.className='card-bottom';
      const note=document.createElement('span');note.textContent='Directory listing';
      const link=document.createElement('button');link.type='button';link.className='trade-link';link.append(document.createTextNode('Find & Trade '));const arrow=document.createElement('b');arrow.textContent='↗';link.appendChild(arrow);
      link.addEventListener('click',()=>findAndTrade(t.name));
      bottom.append(note,link);card.append(top,desc,bottom);return card;
    }
    function findAndTrade(name){
      const win=window.open('https://stellarterm.com','_blank','noopener,noreferrer');
      const toast=document.getElementById('toast');
      const message=`${name} copied. In StellarTerm, search this asset name and verify its issuer before trading.`;
      if(navigator.clipboard && navigator.clipboard.writeText){navigator.clipboard.writeText(name).then(()=>{toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5000)}).catch(()=>{toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5000)})}else{toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5000)}
    }
    function render(){
      grid.querySelectorAll('.token-card').forEach(e=>e.remove());
      const q=search.value.trim().toLowerCase();
      const list=state.tokens.filter(t=>(state.category==='All'||t.category===state.category)&&(`${t.name} ${t.category} ${t.description}`).toLowerCase().includes(q));
      list.forEach(t=>grid.insertBefore(makeCard(t),empty));
      empty.style.display=list.length?'none':'block';count.textContent=`${list.length} of ${state.tokens.length} entries`;
    }
    function renderFilters(){
      const cats=['All',...new Set(state.tokens.map(t=>t.category))];filters.innerHTML='';
      cats.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.className=c===state.category?'active':'';b.addEventListener('click',()=>{state.category=c;filters.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render()});filters.appendChild(b)});
    }
    fetch('tokens.json').then(r=>{if(!r.ok)throw new Error('Could not load directory');return r.json()}).then(data=>{state.tokens=data;document.getElementById('heroCount').textContent=data.length;renderFilters();render()}).catch(()=>{empty.textContent='The directory data could not be loaded. Please refresh the page.';empty.style.display='block'});
    search.addEventListener('input',render);document.getElementById('year').textContent=new Date().getFullYear();
