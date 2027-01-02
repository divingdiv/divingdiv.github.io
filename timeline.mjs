// Each checkpoint is placed by calendar month. Stagger the stems in crowded years.
const milestones = [
  {
    month: '2024-03', stem: -74, name: 'Outlier', sub: 'Training data', art: 'network',
    title: 'Training data for AI',
    note: 'I wrote problems in maths, chemistry and astrophysics to train multimodal models.'
  },
  {
    month: '2024-11', stem: 40, name: 'GSoC ’24', sub: 'JuliaHealth', art: 'slices',
    title: 'Medical image viewers',
    note: 'I used Julia channels to stop images from flickering when users scroll through a scan.',
    url: 'https://juliahealth.org/JuliaHealthBlog/posts/divyansh-gsoc/gsoc-2024-fellows.html', link: 'Read my report'
  },
  {
    month: '2025-03', stem: 140, name: 'CAMEL AI', sub: 'DevRel intern', art: 'search',
    title: 'Searching 3D images',
    note: 'I built an agent that searches the CryoET Data Portal for 3D images using natural language.',
    url: 'https://github.com/divingdiv/cryoet-tomogram-search-agent', link: 'View the code'
  },
  {
    month: '2025-05', stem: -74, name: 'SciML', sub: 'ML intern', art: 'flow',
    title: 'Scientific computing',
    note: 'I separated an operator’s state from the vector it acts on in SciMLOperators.jl.',
    url: 'https://github.com/SciML/SciMLOperators.jl/pull/269', link: 'View the change'
  },
  {
    month: '2025-07', stem: 63, name: 'JuliaHEP', sub: 'HSF India', art: 'tracks',
    title: 'Particle physics in Julia',
    note: 'At Princeton, I presented a Julia interface for reading particle collision records from HepMC3.',
    url: 'https://indico.cern.ch/event/1488852/contributions/6534573/', link: 'View the talk'
  },
  {
    month: '2025-11', stem: -69, name: 'GSoC ’25', sub: 'JuliaHealth', art: 'voxels',
    title: '3D segmentation',
    note: 'I grouped voxels into 3D regions and built tools to compare them across CT and PET scans.',
    url: 'https://juliahealth.org/JuliaHealthBlog/posts/divyansh-gsoc-2025/gsoc-2025-fellows.html', link: 'Read my report'
  },
  {
    month: '2026-01', stem: 66, name: 'Symbolic Mind', sub: 'Technical staff', art: 'neuron',
    title: 'World models on CPUs',
    note: 'I study how agents use active inference to update their beliefs as new observations arrive.',
    url: '#questions', link: 'Research questions'
  },
  {
    month: '2026-01', sameMonth: true, stem: 12, name: 'Apart Research', sub: 'AI Safety Research', art: 'witness',
    title: 'Sandbagging detection',
    note: 'We checked the weights of small neural networks for signs of hidden capabilities.',
    url: 'https://apartresearch.com/sprints/projects/sandbagging-detection-via-static-analysis-87ip', link: 'Apart listing', poster: 'posters/sandbagging.pdf'
  },
  {
    month: '2026-03', stem: -89, name: 'JuliaHealth', sub: 'Paper', art: 'slices',
    title: 'Bringing Julia to Health',
    note: 'I coauthored an overview of JuliaHealth and its open source tools for health research.',
    url: 'https://proceedings.juliacon.org/papers/10.21105/jcon.00194', link: 'Read the paper'
  },
  {
    month: '2026-08', stem: 63, name: 'MedCapsNet', sub: 'Deep learning', art: 'network',
    title: 'Learning with few labels',
    note: 'I used Flux.jl to compare capsule networks with convolutional models on small datasets.',
    url: 'https://github.com/divingdiv/MedCapsNet', link: 'Explore MedCapsNet'
  },
  {
    month: '2027-01', stem: -64, name: 'BroadFire', sub: 'Founder', art: 'maze',
    title: 'Learning and memory',
    note: 'At BroadFire I use a maze to ask how an agent remembers a shortcut after a long detour.',
    url: 'https://broadfire.onrender.com/research/', link: 'Visit BroadFire AI Lab'
  }
];

const firstYear = 2024;
const finalMonth = milestones.at(-1).month;
const lastYear = Number(finalMonth.slice(0, 4)) + (finalMonth.endsWith('-01') ? 0 : 1);
const months = 12 * (lastYear - firstYear);
const perMonth = 10;

// Illustrative training trace. A fixed seed keeps the printed and live figures identical.
function trace() {
  const raw = [], average = [];
  let seed = 2024, ema = 334;
  // Sample the simulated signal at a higher frequency than the SVG uses.
  const stride = 8;
  const count = months * perMonth * stride;
  for (let i = 0; i <= count; i++) {
    const x = i / count;
    seed = seed * 48271 % 2147483647;
    const trend = 334 - 311 * (1 - Math.exp(-2.65 * x)) - 6.4 * Math.sin(87 * x);
    const sample = trend + (seed / 2147483647 - 0.5) * 11;
    ema += 0.055 * (sample - ema);
    if (i % stride === 0) {
      raw.push(sample);
      average.push(ema);
    }
  }
  return {raw, average};
}

function path(samples, kind) {
  const points = samples.map((y,i) => (1000 * i / (samples.length - 1)).toFixed(1) + ',' + y.toFixed(1));
  return `<path class="${kind}" vector-effect="non-scaling-stroke" d="M${points.join(' ')}"/>`;
}

function checkpoint(item, average) {
  const {month, name, sub, stem, title, note, art, link, url} = item;
  const [year, m] = month.split('-').map(Number);
  const index = ((year - firstYear) * 12 + m - 1) * perMonth;
  const date = new Date(Date.UTC(year, m - 1)).toLocaleDateString('en', {
    month: 'short', year: 'numeric', timeZone: 'UTC'
  });
  const ratio = (average[index] / 360).toFixed(5);
  return `<details name="milestone" class="checkpoint ${item.sameMonth ? 'continuation ' : ''}${stem < 0 ? 'above' : 'below'}" style="--ratio-x:${(index / (average.length - 1)).toFixed(5)};--ratio:${ratio};--stem:${Math.abs(stem)}px">
    <summary aria-label="${name}, ${sub}, ${date}"><span class="pin" aria-hidden="true"></span><span class="event">${name}<small>${sub}</small></span></summary>
    <div class="annotation">
      <div><time datetime="${month}">${date}</time><h3>${title}</h3>
      <p>${note}</p>${url ? `<a href="${url}">${link} ↗</a>` : ''}${item.poster ? ` <a href="${item.poster}">Poster PDF ↗</a>` : ''}</div>
      <img src="art/${art}.svg" width="122" height="122" alt="">
    </div>
  </details>`;
}

export function timeline() {
  const {raw, average} = trace();
  const ticks = [];
  for (let m = 0; m <= months; m+=3) {
    ticks.push(`<span style="left:${m/months*100}%">${m % 12 === 0 ? firstYear + m / 12 : ''}</span>`);
  }
  return `<section id="experience" aria-labelledby="experience-title">
  <h2 id="experience-title" class="sr-only">Experience</h2>
  <div class="legend" aria-hidden="true">
    <span>reward (raw)</span><span>reward (EMA)</span>
    <span class="run">run: div · step = 1 month · still training</span>
  </div>
  <figure class="history">
    <div class="pan" role="group" aria-label="Career timeline by year">
      <div class="chart">
        <div class="trajectory" aria-hidden="true">
          <span class="axis">episode reward</span>
          <svg viewBox="0 0 1000 360" preserveAspectRatio="none">
            ${path(raw,'signal')}${path(average,'smoothed')}
          </svg>
          <div class="ticks">${ticks.join('')}</div>
        </div>
        ${milestones.map(item => checkpoint(item, average)).join('\n        ')}
      </div>
    </div>
    <figcaption class="sr-only">Figure 1. A schematic learning curve. Focus or tap a milestone to learn more.</figcaption>
  </figure>
</section>`;
}
