(function(){
  // ===== YOUR POEMS: JPEG file names, in the order you want =====
  const POEMS = [
    "poem1.jpg",
    "poem2.jpg",
  ];
  // ===== YOUR SONGS: paste YouTube links, one changes each day =====
  const SONGS = [
    // "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  ];

  const css = document.createElement('style');
  css.textContent = `
    .extra{margin:72px auto 0;max-width:520px;text-align:center;color:var(--cream);}
    .extra h3{font-family:'La Belle Aurore',cursive;font-weight:400;font-size:30px;color:var(--gold);margin-bottom:18px;}
    .poem{background:var(--paper);padding:14px;border-radius:3px;box-shadow:0 14px 30px rgba(0,0,0,.45);}
    .poem img{display:block;width:100%;height:auto;}
    .turn{display:flex;justify-content:space-between;align-items:center;margin-top:14px;}
    .turn button{background:none;border:0;color:var(--gold);font:italic 19px 'Cormorant Garamond',serif;cursor:pointer;}
    .extra iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:4px;}`;
  document.head.appendChild(css);

  const wrap = document.querySelector('.wrap');
  const foot = wrap.querySelector('footer');
  function section(title, html){
    const s = document.createElement('section');
    s.className = 'extra';
    s.innerHTML = `<h3>${title}</h3>${html}`;
    wrap.insertBefore(s, foot);
    return s;
  }

  const ids = SONGS.map(u => (u.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/) || [])[1]).filter(Boolean);
  if(ids.length){
    const now = new Date();
    const day = Math.floor((now.getTime() - now.getTimezoneOffset()*60000) / 86400000);
    section("Today’s song", `<iframe src="https://www.youtube.com/embed/${ids[day % ids.length]}" title="Today's song" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`);
  }

  if(POEMS.length){
    const s = section("Poems for you", `<div class="poem"><img alt="A poem for you"></div>
      <div class="turn"><button>&larr; previous</button><span></span><button>next &rarr;</button></div>`);
    let i = 0;
    const show = () => {
      s.querySelector('img').src = POEMS[i];
      s.querySelector('span').textContent = `${i+1} / ${POEMS.length}`;
    };
    const [prev, next] = s.querySelectorAll('button');
    prev.onclick = () => { i = (i - 1 + POEMS.length) % POEMS.length; show(); };
    next.onclick = () => { i = (i + 1) % POEMS.length; show(); };
    show();
  }
})();
