fetch('videos.json')
  .then(r => r.json())
  .then(data => {
    const videos = data.videos || [];
    const box = document.getElementById('videos');
    const empty = document.getElementById('videos-empty');
    if (!videos.length) return;
    empty.remove();
    videos.slice().reverse().forEach(v => {
      const el = document.createElement('article');
      el.className = 'video';
      const links = [
        ['YouTube', v.youtube],
        ['TikTok', v.tiktok],
        ['Instagram', v.instagram]
      ].filter(([, url]) => url)
       .map(([name, url]) => `<a href="${url}">${name}</a>`).join('');
      el.innerHTML = `
        ${v.portada ? `<img src="${v.portada}" alt="">` : ''}
        <h3>Semana ${v.semana}: ${v.titulo}</h3>
        <p>${v.fecha || ''}</p>
        ${v.descripcion ? `<p>${v.descripcion}</p>` : ''}
        <div class="links">${links}</div>`;
      box.appendChild(el);
    });
  })
  .catch(() => {});
