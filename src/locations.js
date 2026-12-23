// Generated while Vite builds the document, so every destination works without JS.
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c])
const number = value => String(value).padStart(2, '0')
const arrow = direction => `<svg aria-hidden="true" class="loc-arrow ${direction}" width="18" height="18" viewBox="0 0 18 18">
  <path d="M2 9h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`

function links(items) {
  return Object.entries(items)
    .filter(([, url]) => /^(https?:\/\/|\.?\.?\/(?!\/))/i.test(url))
    .map(([title, url]) => `<a class="loc-link" href="${esc(url)}">${esc(title)}${arrow('out')}</a>`)
    .join('')
}

function kicker(label, note = '') {
  return `<div class="loc-kicker" data-reveal>
    <span>${esc(label)}</span>${note ? `<span>${esc(note)}</span>` : ''}
  </div>`
}

function heading(label) {
  return `<h2 data-reveal>${esc(label)}<span aria-hidden="true">.</span></h2>`
}

function stop(index, id, body, cls = '') {
  return `<section id="${esc(id)}" class="location ${cls}" data-stop="${index}">
    ${index === 7 ? '' : diagram(index)}
    <div class="location-copy">${body}</div>
  </section>`
}

function entries(items) {
  return `<ol class="loc-list portfolio-entries">${items.map(p => `
    <li data-reveal>
      <details data-entry="${esc(p.id)}">
        <summary>
          <span class="entry-name">${esc(p.title)}</span>
          <span class="loc-meta">${esc(p.status)}</span>
          <span class="entry-summary">${esc(p.summary)}</span>
        </summary>
        <div class="entry-body">
          <p class="entry-focus">${esc(p.focus)}</p>
          <dl>${p.notes.map(([label,text])=>`<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>
        </div>
      </details>
      ${p.source ? links({'GitHub repository':p.source}) : ''}
    </li>`).join('')}</ol>`
}

function projects(items) {
  return items.map((p, i) => {
    const next = items[i + 1]
    return stop(i + 2, p.id, `
      ${kicker(`Projects ${number(i + 1)} / ${number(items.length)}`, p.category)}
      ${heading(p.title)}
      ${entries(p.entries)}
      <div class="loc-actions" data-reveal>
        <a class="loc-link" href="#${next ? esc(next.id) : 'research'}">${next ? 'Explore '+esc(next.title) : 'Explore research'}${arrow('down')}</a>
      </div>
    `, 'project collection')
  }).join('')
}

function contact(c) {
  const draft = `mailto:${c.email || ''}?subject=${encodeURIComponent('Portfolio inquiry for ' + c.name)}`
  const {GitHub, ...other} = c.contact
  const profiles = links(c.email ? c.contact : other)
  const github = !c.email && /^https:\/\/github\.com\//i.test(GitHub)
  return stop(7, 'contact', `
    ${kicker('Contact')}
    ${heading('Let’s talk')}
    <p class="loc-lead" data-reveal>${esc(c.availability)}</p>
    <div class="loc-actions" data-reveal>
      <a class="loc-write" href="${esc(github ? GitHub : draft)}" data-magnetic>${esc(c.email || (github ? 'Find me on GitHub' : 'Open email draft'))}${arrow('out')}</a>
      ${c.email ? `<button type="button" class="loc-link" data-copy="${esc(c.email)}" aria-live="polite">Copy email</button>` : ''}
    </div>
    ${!c.email && !github ? '<p class="loc-hint" data-reveal>Add the recipient in your email app.</p>' : ''}
    <div class="loc-actions" data-reveal>${profiles}</div>
  `, 'loc-contact')
}

export function locations(c) {
  const events = c.projects.flatMap(group => group.entries
    .filter(project => project.event)
    .map(project => `${project.event} (${project.title})`))
  return [
    stop(1, 'about', `
      ${kicker('Background', c.year)}
      ${heading('About me')}
      <p class="loc-lead" data-reveal>${esc(c.bio)}</p>
      <p class="loc-lead" data-reveal>${esc(c.goal)}</p>
      <dl class="loc-list loc-about">
        ${[['Experience', c.experience], ['Hackathons', [...events, ...c.otherHackathons]]]
          .filter(([, lines]) => lines.length)
          .map(([label, lines]) => `<div data-reveal><dt>${label}</dt>
            <dd>${lines.map(esc).join(' · ')}</dd></div>`).join('')}
      </dl>
    `),
    projects(c.projects),
    stop(5, 'research', `
      ${kicker('Academic research','In progress')}
      ${heading('Research')}
      ${entries(c.research)}
    `, 'collection'),
    stop(6, 'skills', `
      ${kicker('Tools & technologies')}
      ${heading('Skills')}
      <dl class="loc-list loc-skills">
        ${c.skills.map((skill, i) => `<div data-reveal>
          <dt><span aria-hidden="true">${number(i + 1)}</span>${esc(skill.title)}</dt>
          <dd>${esc(skill.description)}</dd>
        </div>`).join('')}
      </dl>
    `),
    contact(c)
  ].join('')
}

// Lightweight vector studies of the six instruments for static and reduced-motion mode.
function diagram(index) {
  const paths = [
    '',
    'M0 -118 A57 118 0 1 0 .01 -118Z',
    'M-84 -30 V-64 H-58 V-24 H-32 V-95 H-6 V-47 H20 V-76 H46 V-112 H72 V-30',
    'M-148 24 Q-115 14 -83 -22 T-22 -12 Q-10 -17 20 -70 T90 -45 Q124 16 148 19',
    'M-95 -45 V-95 H-45 M45 -95 H95 V-45 M95 45 V95 H45 M-45 95 H-95 V45',
    'M-155 0 C-85 0 -60 -140 0 0 S85 0 155 0',
    'M-125 0 L0 -51 125 0 0 51Z'
  ]
  const count = [0, 16, 18, 20, 26, 24, 5][index]
  const transforms = [
    null,
    i => `rotate(25) translate(${10*i} 0)`,
    i => `skewY(-18) translate(${i*4} ${i*7 + 65})`,
    i => `translate(0 ${i*6 + 20}) scale(${(1+i*.02).toFixed(2)})`,
    i => `rotate(${i*4}) scale(${(0.8+i*.03).toFixed(2)})`,
    i => `rotate(${i*2}) scale(1 ${(i*.11).toFixed(2)})`,
    i => `translate(0 ${i*40})`
  ]
  return `<svg class="loc-diagram" aria-hidden="true" viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
    <defs><path id="diagram-${index}" d="${paths[index]}"/></defs>
    <circle r="186" stroke-dasharray="1 7" opacity=".55"/>
    ${Array.from({length:count}, (_, i) => `<use href="#diagram-${index}" transform="${transforms[index](i - (count-1)/2)}" ${i === Math.floor(count/2) ? 'stroke="var(--accent)" stroke-width="2"' : ''}/>`).join('')}
  </svg>`
}
