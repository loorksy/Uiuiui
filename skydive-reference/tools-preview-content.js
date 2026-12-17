import {namedAvatar} from './myclaw-avatar-library.js?v=home-v4-20261012';
export function adaptToolExample(card,index,examples){
 const names=['Theo','Finn','Iris','Nova','Lena','Milo','Nova'];
 const maps=examples||[
  {
    "Q3 launch": "Website launch",
    "Sprint 14": "This week",
    "Ship CSV export": "Review the homepage draft",
    "Update onboarding copy": "Approve the launch visuals",
    "Brief support on FAQs": "Prepare the handoff notes",
    "8 tasks completed by Emma · just now": "Updated by Theo · 10:18 AM"
  },
  {
    "Add CSV export to report page": "Remember the selected workspace",
    "#482": "#218",
    "Emma wants to merge 3 commits into ": "Finn proposes 2 commits into ",
    "main": "test",
    "csv-export": "remember-workspace",
    "+128": "+64",
    "−6": "−12",
    "Opened by Emma · just now · skydive/app": "Opened by Finn · 11:32 AM · studio/portal"
  },
  {
    "PAGE 1": "DESIGN HANDOFF",
    "Headline": "Hero title",
    "Gradient": "Cover image",
    "460 × 980": "460 × 980",
    "Exported by Emma · just now": "Annotated by Iris · 2:16 PM"
  },
  {
    "Marketing wiki ": "Research library ",
    " Q3 launch": " Supplier review",
    "Launch checklist": "Supplier comparison",
    "Publish pricing page": "Compare service packages",
    "Schedule launch email": "Check delivery timelines",
    "Update social banners": "Summarize pricing differences",
    "Brief the sales team": "Review the shortlist",
    "Edited by Emma · just now": "Organized by Nova · 9:26 AM"
  },
  {
    "sara@acme.com": "jamie@example.com",
    "Re: Enterprise plan questions": "Re: Next steps for your project",
    "Hi Sara, happy to help. Answers on seats, SSO, and billing below. The short version: yes to all three.": "Hi Jamie, thanks for the brief. I’ve outlined the scope, timeline, and a few questions before we get started.",
    "1. Seats are pooled across your workspace...": "The draft is ready for your review before sending.",
    "Drafted by Emma · awaiting approval": "Drafted by Lena · awaiting approval"
  },
  {
    "# support": "# product-updates",
    "48 members": "12 members",
    "2:47 PM": "3:42 PM",
    "@mia": "@alex",
    "Refund for order #8123 is processed. The customer should see it within 5 business days.": "The weekly product recap is ready. I’ve collected the shipped updates, open questions, and decisions that need your input.",
    "Thread resolved": "Recap ready",
    "· 6 replies": "· 2 replies"
  },
  {
    "Reports": "Client projects",
    "July": "October",
    "support-recap-w30.pdf": "project-brief.pdf",
    "refund-log-july": "meeting-summary",
    "escalation-notes": "reference-materials",
    "14:20": "09:26",
    "Jul 28": "Oct 07",
    "Jul 26": "Oct 06",
    "Filed by Emma · just now": "Filed by Nova · 9:28 AM"
  }
];
 const replacements=Array.isArray(maps[index])?Object.fromEntries(maps[index].map(({source,text})=>[source,text])):maps[index];
 const walk=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);let node;
 while(node=walk.nextNode()){if(replacements[node.textContent]!==undefined)node.textContent=replacements[node.textContent];node.textContent=node.textContent.replaceAll('Emma',names[index]);}
 let artwork=0;
 card.querySelectorAll('[style*="background-image"]').forEach(n=>{
  const bg=n.style.backgroundImage;
  if(n.classList.contains('rounded-full')||n.classList.contains('bg-avatar')){n.style.backgroundImage=`url("${namedAvatar(names[index])}")`;n.style.backgroundSize='cover';}
  else if(index===2&&!bg.includes('.svg')){n.style.backgroundImage=`url("/skydive-reference/assets/${['task-furniture-lifestyle.png','task-furniture-products.png','task-furniture-editorial.png'][artwork++%3]}")`;n.style.backgroundSize='cover';n.style.backgroundPosition='center';}
 });
}
