'use strict';
{
  const view=document.querySelector('.hero-motion');
  const cover=document.querySelector('#inactive-motion-cover');
  const pause=document.querySelector('.motion-toggle');
  const stop=mountSeattleMotion({hero:view,cover,pause,assetBase:'./motion/assets/fish/',introEnabled:false});
  const water=new Image();
  water.src='./motion/assets/water.jpg';
  const assets=[water,...view.querySelectorAll('img')];
  Promise.all(assets.map(img=>img.decode())).then(()=>{
    view.classList.add('motion-ready');
    pause.hidden=false;
  }).catch(()=>stop()); // keep the PDF hero visible if an asset doesn't load
}
