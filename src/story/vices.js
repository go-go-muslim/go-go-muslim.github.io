/* src/story/vices.js
   Vices fought in battles.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- VICES ---------- */
VICES={
 kasal:{name:'Laziness',ar:'الكسل',c:'#8a90c0',bg:'#3a4a7a',eyes:'sleepy',prop:'zzz',weak:['Himma'],resist:['Karam'],intro:'A heavy yawn...',lines:['Just five more minutes...','Do it tomorrow.','Prayer can wait a little...'],lesson:'Energy and resolve (himma) beat laziness.'},
 ghafla:{name:'Heedlessness',ar:'الغفلة',c:'#6a8aa0',bg:'#2a4a5a',eyes:'swirl',weak:['Ilm','Nur'],resist:[],intro:'Endless scrolling...',lines:['Scroll, scroll, scroll...','Who cares what time it is?','Forget about it.'],lesson:'Knowledge and remembrance wake the heart.'},
 ghadab:{name:'Anger',ar:'الغضب',c:'#e04a3a',bg:'#6a2a2a',eyes:'angry',prop:'steam',weak:['Sabr','Rahma'],resist:['Himma'],intro:'A hot flash of rage!',lines:['Shout louder!','Show them who is boss!','They deserve it!'],lesson:'Patience and mercy cool anger.'},
 kadhib:{name:'Lying',ar:'الكذب',c:'#9a5ac8',bg:'#3a2a5a',eyes:'shifty',weak:['Sidq'],resist:['Karam'],intro:'A sly little whisper...',lines:['Just a small lie...','Nobody will ever know.','Blame someone else!'],lesson:'Only truthfulness defeats lies.'},
 bukhl:{name:'Stinginess',ar:'البخل',c:'#c8a23a',bg:'#5a4a1a',eyes:'shifty',prop:'coin',weak:['Karam'],resist:['Ilm'],intro:'Clink, clink...',lines:['Keep it ALL!','What if you run out?','Let someone else give.'],lesson:'Generosity frees the heart from stinginess.'},
 hasad:{name:'Envy',ar:'الحسد',c:'#3aa87a',bg:'#1a4a3a',eyes:'shifty',weak:['Rahma','Karam'],resist:['Himma'],intro:'A green, bitter feeling...',lines:['Why does HE have it?','You deserve it more!','Wish it was taken from them.'],lesson:'Love for your brother what you love for yourself.'},
 kibr:{name:'Arrogance',ar:'الكبر',c:'#c84a8a',bg:'#5a2a4a',eyes:'proud',prop:'crown',weak:['Tawadu'],resist:['Ilm'],intro:'Chin up, nose high...',lines:['You are better than them.','Never say sorry.','Look down on them!'],lesson:'Whoever humbles himself for Allah, Allah raises him. (Muslim 2588)'}
};
VPOOL={1:['kasal','ghafla'],2:['kasal','ghafla','ghadab'],3:['ghadab','kasal','kadhib','ghafla'],4:['bukhl','hasad','kibr','kadhib'],5:['kibr','ghafla','hasad'],6:['kasal','ghafla','ghadab','kadhib','bukhl','hasad','kibr']};
