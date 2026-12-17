// Typed visual treatments for the illustrative Slack results. No external actions.
export const slackElement = (tag, cls, text) => {
  const node = document.createElement(tag); node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
export const slackImage = (src, cls) => {
  const node = slackElement('img', cls); node.src = src; node.alt = ''; return node;
};
export function toolLogo(tool) {
  const local = {slack:'../icons/slack.svg',stripe:'../stripe.svg'};
  const logo = document.documentElement.classList.contains('dark') && ['github','notion'].includes(tool) ? `${tool}-dark` : tool;
  return slackImage(local[tool] || `https://bucket.myclaw.ai/app-logos/openai-plugins/${logo}.png`, 'ms-tool-icon');
}
const el = slackElement;
const footer = text => el('div', 'ms-artifact-footer', text);
function metric(label, value, detail) {
  const node = el('div', 'ms-metric');
  node.append(el('span', 'ms-metric-label', label), el('strong', '', value));
  if (detail) node.append(el('span', 'ms-metric-detail', detail));
  return node;
}
function svgNode(tag, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
function dashboard(card, data) {
  const body = el('div', 'ms-dashboard');
  const chart = el('div', 'ms-chart'); chart.setAttribute('role','img');
  chart.setAttribute('aria-label', `${data.chartLabel}: 1,003 / 850`);
  chart.append(el('div', 'ms-chart-title', data.chartLabel));
  const svg = svgNode('svg', {viewBox:'0 0 330 160','aria-hidden':'true'});
  [80,120,160].forEach(value=>{
    const y=150-(value-70)*1.15;svg.append(svgNode('path',{d:`M 28 ${y} H 322`,class:'ms-chart-grid'}));
    const label=svgNode('text',{x:0,y:y+3,class:'ms-chart-axis'});label.textContent=value;svg.append(label);
  });
  const current = [104,126,138,176,156,164,139], prior = [93,105,117,136,128,142,129];
  const points = values => values.map((value,i)=>`${28+i*49},${150-(value-70)*1.15}`).join(' ');
  svg.append(svgNode('polygon',{points:`28,150 ${points(current)} 322,150`,class:'ms-chart-fill'}));
  svg.append(svgNode('polyline',{points:points(prior),class:'ms-chart-prior'}));
  svg.append(svgNode('polyline',{points:points(current),class:'ms-chart-current',pathLength:'1'}));
  current.forEach((value,i)=>svg.append(svgNode('circle',{cx:28+i*49,cy:150-(value-70)*1.15,r:3,class:'ms-chart-dot'})));
  chart.append(svg);
  const days = el('div','ms-chart-days'); data.days.forEach(day=>days.append(el('span','',day)));
  const legend = el('div','ms-chart-legend'); data.legend.forEach((label,i)=>legend.append(el('span',i?'ms-prior-key':'ms-current-key',label)));
  chart.append(days,legend);
  const stats = el('div','ms-metrics'); data.metrics.forEach(values=>stats.append(metric(...values)));
  body.append(chart,stats); card.append(body);
}
function onboarding(card,data) {
  const profile = el('div','ms-onboarding-person');
  profile.append(el('span','ms-person-initials',data.person), el('span','',data.start)); card.append(profile);
  data.rows.forEach(([tool,title,detail],i)=>{
    const row=el('div','ms-deliverable ms-reveal-row'); row.style.setProperty('--row',i);
    const content=el('div',''); content.append(el('strong','',title),el('span','',detail));
    row.append(toolLogo(tool),content,el('span','ms-check','✓')); card.append(row);
  }); card.append(footer(data.approval));
}
function finance(card,data) {
  const stats=el('div','ms-finance-summary'); data.metrics.forEach(values=>stats.append(metric(...values))); card.append(stats);
  // Exception records, not a live data table.
  data.rows.forEach(([id,reason,amount],i)=>{
    const row=el('div','ms-exception ms-reveal-row'); row.style.setProperty('--row',i);
    const issue=el('div','');issue.append(el('strong','',id),el('span','',reason));
    row.append(el('span','ms-exception-mark','!'),issue,el('strong','ms-exception-amount',amount));card.append(row);
  });card.append(footer(data.note));
}
function code(card,data) {
  const meta=el('div','ms-code-meta');meta.append(toolLogo('github'),el('span','',data.file),el('span','ms-code-change',data.changes));card.append(meta);
  const pre=el('pre','ms-code');
  data.lines.forEach(([kind,text],i)=>{
    const line=el('span',`ms-code-line ms-code-${kind}`);
    line.append(el('span','ms-line-number',String(i+1)),el('span','ms-line-sign',kind==='add'?'+':'−'),el('code','',text));pre.append(line);
  });
  card.append(pre,el('div','ms-checks',`✓  ${data.checks}`),footer(data.approval));
}
function growth(card,data) {
  const hero=el('div','ms-budget');hero.append(el('strong','',data.metric),el('span','',data.metricLabel));card.append(hero,el('div','ms-chart-title',data.comparisonLabel));
  data.rows.forEach(([label,value,amount],i)=>{
    const row=el('div','ms-bar-row');const meta=el('div','ms-bar-meta');meta.append(el('span','',label),el('strong','',value));
    const track=el('div','ms-bar-track');const bar=el('div',`ms-bar ${i===0?'ms-bar-warning':''}`);bar.style.setProperty('--bar-width',`${amount/84*100}%`);track.append(bar);row.append(meta,track);card.append(row);
  });card.append(footer(data.note));
}
function feedback(card,data) {
  const body=el('div','ms-feedback');const highlight=el('div','ms-feedback-highlight');highlight.append(el('strong','',data.highlight),el('span','',data.highlightLabel));
  const bars=el('div','ms-feedback-bars');data.rows.forEach(([label,value],i)=>{
    const row=el('div','ms-bar-row');const meta=el('div','ms-bar-meta');meta.append(el('span','',label),el('strong','',value));
    const track=el('div','ms-bar-track');const bar=el('div',`ms-bar ${i?'ms-bar-muted':''}`);bar.style.setProperty('--bar-width',`${value/98*100}%`);track.append(bar);row.append(meta,track);bars.append(row);
  });body.append(highlight,bars);card.append(body,footer(data.note));
}
function support(card,data) {
  const diagram=el('div','ms-merge-diagram');
  const input=el('div','ms-merge-input');input.append(el('strong','',data.countFrom),el('span','',data.fromLabel));
  const output=el('div','ms-merge-output');output.append(el('strong','',data.countTo),el('span','',data.toLabel));
  diagram.append(input,el('span','ms-merge-arrow','→'),output);card.append(diagram,el('div','ms-issue',data.issue));
  data.rows.forEach(([tool,text],i)=>{const row=el('div','ms-support-row ms-reveal-row');row.style.setProperty('--row',i);row.append(toolLogo(tool),el('span','',text),el('span','ms-check','✓'));card.append(row);});
  card.append(footer(data.note));
}
const renderers={dashboard,onboarding,finance,code,growth,feedback,support};
export function renderSlackArtifact(data) {
  const card=el('div',`ms-result ms-artifact ms-artifact-${data.type}`);
  card.append(el('h3','',data.title));
  renderers[data.type]?.(card,data);return card;
}
