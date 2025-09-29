const images = [
  'https://picsum.photos/id/1015/800/500',
  'https://picsum.photos/id/1016/800/500',
  'https://picsum.photos/id/1018/800/500',
  'https://picsum.photos/id/1020/800/500'
];
let idx = 0;
const img = document.getElementById('img');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

function show(){ img.src = images[idx]; }

prev.onclick = ()=>{ idx = (idx-1+images.length)%images.length; show(); };
next.onclick = ()=>{ idx = (idx+1)%images.length; show(); };

show();
