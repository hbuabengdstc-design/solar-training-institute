const NEWS = [
  {
    tag: 'Admissions',
    date: 'July 2026',
    title: 'New intake now open for both solar tracks',
    body: 'Applications are open for our Standalone PV and Grid-Connected programs. Secure your place and start building real installation skills.',
  },
  {
    tag: 'Practical',
    date: 'June 2026',
    title: 'Students complete rooftop installation project',
    body: 'Our latest cohort designed, wired, and commissioned a full solar array on a community building — hands-on learning at its best.',
  },
  {
    tag: 'Community',
    date: 'May 2026',
    title: 'Free energy-saving workshop for local households',
    body: 'DSTI hosted a community education session on solar basics and energy efficiency, part of our mission to expand access to clean power.',
  },
];

function renderNews() {
  const grid = document.getElementById('news-grid');
  grid.innerHTML = NEWS.map(item => `
    <article class="news-card">
      <div class="photo-slot news-photo">
        <span class="news-tag">${item.tag}</span>
      </div>
      <div class="news-body">
        <div class="news-date">${item.date}</div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </div>
    </article>
  `).join('');
}

function initApplyForm() {
  const form = document.getElementById('apply-form');
  const confirmEl = document.getElementById('submit-confirm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (k) => (data.get(k) || '').toString().trim();

    const line = (label, value) => (value ? `${label}: ${value}\n` : '');
    const body =
      'New application from the DSTI website\n\n' +
      line('Full name', get('fullname')) +
      line('Email', get('email')) +
      line('Phone', get('phone')) +
      line('Address / location', get('address')) +
      line('Gender', get('gender')) +
      line('Highest education level', get('education')) +
      line('Program of interest', get('program')) +
      line('How they heard about us', get('referral'));

    const program = get('program');
    const subject = `Application: ${get('fullname') || 'New applicant'}${program ? ' — ' + program : ''}`;
    const url = `mailto:hbuabeng.dstc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = url;
    confirmEl.hidden = false;
  });
}

renderNews();
initApplyForm();
