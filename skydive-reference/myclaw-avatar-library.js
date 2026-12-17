// Keep demo identities consistent across hero, team, chat and notifications.
// Explicit visual casting preserves the existing demo characters.
// Chief of Staff, Nova (research), reviewer, manager, Lena (writing), design, Finn (dev), Theo (analysis).
// User-selected portraits: alternate face, hair and clothing colors across the group.
const avatars=[20,18,29,17,16,5,33,14];
export const designedAvatar=id=>`/skydive-reference/assets/myclaw-avatars-v3/avatar_${String(id).padStart(2,'0')}.webp`;
export const agentAvatar=index=>designedAvatar(avatars[index%avatars.length]);
export const namedAvatar=name=>designedAvatar(({Nova:18,Lena:16,Finn:33,Theo:14,Milo:42,Iris:25})[name]??avatars[0]);
const originalPortraits=[
  'e66431595fa665','6485d56aff1688','919fa7a1695f02','0c2e707d368083',
  '9177b4a100c9bf','4a7e4f792b2e96','7c7a3c8f680889','6daccc7e98bdd8',
  '0f9d702fa64c69','ac3521288d3083','c6fc2fadfc873f','eb2c2ae10851db',
  '4636e418190698','ce15c21b1f43ee','2174273e289ef1','482164e035ec4e',
  '56d6f4bc6efbc1','f68afa16113da4','b68f3d44544496','41410122cf7051',
  '6be6a32a33ff72','eb4ee4b43454dd','0c99eb29e2a791',
];
const replacements=new Map(originalPortraits.map((id,i)=>[`${id}.webp`,agentAvatar(i)]));
// Keep the eight team portraits distinct while matching named chat identities.
replacements.set('ac3521288d3083.webp',agentAvatar(2));
replacements.set('9177b4a100c9bf.webp',agentAvatar(3));
replacements.set('7c7a3c8f680889.webp',agentAvatar(7));
replacements.set('ce15c21b1f43ee.webp',namedAvatar('Nova'));
replacements.set('6485d56aff1688.webp',namedAvatar('Lena'));
replacements.set('919fa7a1695f02.webp',namedAvatar('Finn'));
export function adaptAgentAvatars(root){
  if(new URLSearchParams(location.search).get('brand')!=='myclaw')return;
  root.querySelectorAll('[style*="background-image"],img').forEach(node=>{
    const source=node.tagName==='IMG'?node.getAttribute('src'):node.style.backgroundImage;
    const entry=[...replacements].find(([file])=>source?.includes(file));
    if(!entry)return;
    if(node.tagName==='IMG'){node.src=entry[1];node.removeAttribute('srcset');node.style.objectFit='cover';}
    else{node.style.backgroundImage=`url("${entry[1]}")`;node.style.backgroundSize='cover';node.style.backgroundPosition='center';}
  });
}

// Hero roles use their own translated contract so expanding this cast does not
// change the role carousel, chat identities, or notifications in other chapters.
// Lead with concrete scenarios observed in the top-customer sample.
// Keep each identity paired with its portrait; compact screens show the first six.
export const heroIdentities=[
  {name:'Sora',role:'ecommerceManager'}, {name:'Eli',role:'propertyManager'},
  {name:'Finn',role:'developer'}, {name:'Maya',role:'customerSupport'},
  {name:'Ava',role:'salesAssistant'}, {name:'Atlas',role:'personalAssistant'},
  {name:'Owen',role:'operationsAssistant'}, {name:'Theo',role:'analyst'},
  {name:'Lena',role:'writer'}, {name:'Nova',role:'researcher'},
];
// Compact screens show the six priority roles; wide desktops show the full cast.
export function heroVisibleCount(width, height) {
  if (width < 480) return 4;
  if (width < 820 || height < 560) return 6;
  return width >= 1280 ? 10 : 8;
}
const heroAvatars=[20,23,33,25,5,17,42,14,16,18,15,24,32,12,29,13];
export function diversifyHeroAvatars(cards){
  if(new URLSearchParams(location.search).get('brand')!=='myclaw')return;
  cards.forEach((card,index)=>{
    card.style.backgroundImage=`url("${designedAvatar(heroAvatars[index%heroAvatars.length])}")`;
  });
}
