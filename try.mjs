const key=process.env.YT_KEY.trim();const get=async(p,q)=>{const r=await fetch('https://www.googleapis.com/youtube/v3/'+p+'?'+new URLSearchParams({...q,key}));return r.json()};
const num=x=>Number(x?.statistics?.viewCount??0);const med=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]};
for(const [n,c] of Object.entries(JSON.parse(process.env.CH)))for(const t of ['UUSH','UUPS','UULF','UULP']){
 const l=await get('playlistItems',{part:'contentDetails',playlistId:t+c.slice(2),maxResults:'50'});
 if(!l.items){console.log('TRY',n,t,l.error?.code,l.error?.errors?.[0]?.reason);continue}
 const v=(await get('videos',{part:'statistics',id:l.items.map(i=>i.contentDetails.videoId).join(',')})).items??[];const a=v.map(num);
 console.log('TRY',n,t,a.length,'total',l.pageInfo?.totalResults,'more',!!l.nextPageToken,'median',med(a),'first',a.slice(0,4).join(' '),'min',Math.min(...a));}
