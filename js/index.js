// ── Page routing ──────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  const pageOrder = ['home', 'projects', 'docs'];
  const idx = pageOrder.indexOf(id);
  document.querySelectorAll('.nav-link')[idx]?.classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'projects') renderProjects();
  if (id === 'docs') renderDocs();
}

// ── Burger menu ───────────────────────────────────────────
function toggleBurger() {
  const btn = document.getElementById('burger-btn');
  const menu = document.getElementById('mobile-menu');
  btn.classList.toggle('open');
  menu.classList.toggle('open');
}

function mobileNav(id) {
  showPage(id);
  document.getElementById('burger-btn').classList.remove('open');
  document.getElementById('mobile-menu').classList.remove('open');
  document.querySelectorAll('.mobile-menu-link').forEach(l => l.classList.remove('active'));
  document.getElementById('mob-' + id)?.classList.add('active');
}

// ── Projects list ─────────────────────────────────────────
const projects = [
  {
    id: 'estenography',
    name: 'Hide & Show | Stenography',
    icon: 'HS',
    desc: 'A web-base stenography tool for bmp images.',
    tags: ['wasm', 'C', 'Stenography'],
    path: 'html/hide_show.html'
  },
  {
    id: 'matrixlab',
    name: 'MatrixLab',
    icon: 'ML',
    desc: 'Linear algebra engine (pure & modular) — determinant, inverse, adjugate, transposed, scalar and matrix multiplication, all mod-m variants.',
    tags: ['wasm', 'rust', 'linear-algebra', 'cryptography'],
    path: 'html/practica-3.html',
  },
  {
    id: 'modusoperandi',
    name: 'Modus Operandi',
    icon: 'MO',
    desc: 'An example application of cipher modes of operation like ECB, CBC, CFB, OFB, PCBC & CTR with Hill Cipher, all implemented with cipher and decipher.',
    tags: ['wasm', 'rust', 'cryptography'],
    path: 'html/modus_operandi.html',
  },
  {
    id: 'stm32',
    name: 'Exponenciación Modular en STM32',
    icon: '<i class="fa-solid fa-microchip"></i>',
    desc: 'Banco de pruebas bare-metal de 7 algoritmos de exponenciación modular rápida en un STM32F407VGT6 (Cortex-M4F) con operandos de 1024 a 4096 bits.',
    tags: ['C', 'ARM Cortex-M4', 'STM32', 'bare-metal', 'cryptography'],
    summary: [
      {
        title: 'Plataforma',
        items: [
          'STM32F407VGT6: ARM Cortex-M4F a 168 MHz, 192 KB de RAM (128 KB SRAM + 64 KB CCMRAM) y 1 MB de Flash.',
          'Firmware bare-metal con STM32 HAL / CMSIS, compilado con <code>arm-none-eabi-gcc</code> (C11, newlib-nano) y CMake en modo Release (-O3).',
          'Aritmética multiprecisión con <code>mini-gmp</code> en lugar de GMP completa por la restricción de SRAM.',
        ],
      },
      {
        title: 'Implementación',
        items: [
          'Firmware modular <code>aer_bench_impl</code>: algoritmos propios (<code>Libraries/me</code>), orquestador de métricas (<code>bench</code>), contador de ciclos de 64 bits (<code>dwt64</code>), monitor de RAM y drivers de corriente.',
          'Siete algoritmos: <code>mpz_powm</code> de mini-gmp, binario LtR y RtL, sliding-window (w = 4), NAF, wNAF (w = 4) y AZRM, una variante de Zeckendorf de baja memoria que usa solo tres enteros multiprecisión.',
          'Operandos de 1024, 2048, 3072 y 4096 bits; 110 iteraciones por algoritmo y tamaño (3080 ejecuciones), cada una validada contra <code>mpz_powm</code>.',
          'Resultados exportados en CSV por USART2 a 115200 bps.',
        ],
      },
      {
        title: 'Métricas e instrumentación',
        items: [
          'Ciclos de CPU con <code>DWT-&gt;CYCCNT</code> extendido a 64 bits y barreras <code>__DSB()</code>/<code>__ISB()</code>; tiempo y operaciones por segundo derivados de los ciclos.',
          'Temperatura interna del MCU y VREFINT vía ADC1 + DMA2 con los registros de calibración de fábrica.',
          'Energía estimada (5 V · 240 mA · t) y energía medida con un sensor Hall ACS712 (divisor resistivo y calibración Sleep/Run respecto a un INA219).',
          'Uso de RAM (estática, pico de heap, pico de stack y mínimo libre) mediante símbolos del linker, <code>sbrk(0)</code> y marcado de pila con <code>0xA5A5A5A5</code>.',
        ],
      },
      {
        title: 'Resultados',
        items: [
          'Sliding-window fue el más rápido en todos los tamaños: 481 ms a 1024 bits y 27.8 s a 4096 bits, alrededor de 19–20% menos que el binario y entre 1.35× y 1.44× más rápido que mini-gmp.',
          'wNAF fue el segundo más rápido; junto con sliding-window obtuvo el menor consumo energético (0.13 J medidos a 1024 bits).',
          'mini-gmp tuvo el menor uso de RAM (9 KB a 28 KB), seguido de los binarios; wNAF y AZRM fueron los más costosos (~36 KB a 4096 bits).',
          'AZRM fue el más lento (1.02 s a 1024 bits y 57.8 s a 4096 bits), consistente con lo observado en Raspberry Pi.',
        ],
      },
    ],
  },
  {
    id: 'raspberrypi',
    name: 'Exponenciación Modular en Raspberry Pi',
    icon: '<i class="fa-brands fa-raspberry-pi"></i>',
    desc: 'Benchmark de 7 algoritmos de exponenciación modular rápida para criptografía de llave pública en 5 placas Raspberry Pi (ARM).',
    tags: ['C', 'ARM', 'Raspberry Pi', 'cryptography'],
    summary: [
      {
        title: 'Implementación',
        items: [
          'Siete algoritmos escritos en C: <code>mpz_powm</code> de GMP, binario izquierda→derecha y derecha→izquierda, sliding-window, NAF, wNAF y Representación Alterna de Zeckendorf (AZR).',
          'Compilado con GCC 14.2; un script en bash ejecuta 1000 iteraciones por algoritmo y tamaño de operando (80, 128 y 256 bits).',
          'Cada iteración se guarda en SQLite; la media y desviación estándar se calculan mediante una vista de la base de datos.',
        ],
      },
      {
        title: 'Hardware',
        items: [
          'Raspberry Pi Zero W y Pi 1 Model B (ARMv6, 32 bits, 512 MB).',
          'Raspberry Pi 3, 4 y 5 (64 bits, 1–4 GB de RAM) con Raspberry Pi OS Lite.',
        ],
      },
      {
        title: 'Métricas',
        items: [
          'Tiempo de ejecución con <code>clock_gettime(CLOCK_MONOTONIC)</code> y operaciones por segundo.',
          'Ciclos de CPU vía <code>perf_event</code> (<code>PERF_COUNT_HW_CPU_CYCLES</code>), estimados con f·Δt donde no hay contador.',
          'Energía estimada E = V·I·Δt y RAM máxima con <code>getrusage()</code>.',
        ],
      },
      {
        title: 'Resultados',
        items: [
          'GMP fue el más rápido en todos los casos (1.7× a 6.4× sobre la mejor implementación propia).',
          'Sliding-window fue la mejor implementación propia: hasta 26% menos tiempo que el binario izquierda→derecha.',
          'AZR fue el más lento (1.75× a 2.57× el tiempo del binario).',
          'La Pi 5 fue de 12× a 19× más rápida que la Pi 1 y consumió de 1.6× a 2.9× menos energía por operación que la Zero W.',
        ],
      },
    ],
    link: { href: './html/doc-pages/paper_modexp_arm.html', label: 'Ver paper' },
  }
];

function renderProjects() {
  const grid = document.getElementById('proj-grid');
  if (!projects.length) {
    grid.innerHTML = '<div class="proj-empty">No projects yet.<br>Add entries to the projects array in the script.</div>';
    return;
  }
  grid.innerHTML = projects.map(p => p.summary ? projExpandHTML(p) : `
    <a class="proj-card" href="${p.path}">
      <div class="proj-icon">${p.icon}</div>
      <div class="proj-info">
        <div class="proj-name">${p.name}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-tags">
          ${p.tags.map(t => `<span class="proj-tag${t==='wasm'?' wasm':''}">${t}</span>`).join('')}
        </div>
      </div>
      <div class="proj-arrow">→</div>
    </a>
  `).join('');
}

function projExpandHTML(p) {
  return `
    <div class="proj-card proj-expand" id="proj-${p.id}">
      <button class="proj-expand-head" type="button" aria-expanded="false" onclick="toggleProject('${p.id}')">
        <div class="proj-icon">${p.icon}</div>
        <div class="proj-info">
          <div class="proj-name">${p.name}</div>
          <div class="proj-desc">${p.desc}</div>
          <div class="proj-tags">
            ${p.tags.map(t => `<span class="proj-tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="proj-arrow proj-chevron"><i class="fa-solid fa-chevron-down"></i></div>
      </button>
      <div class="proj-summary">
        <div class="proj-summary-inner">
          ${p.summary.map(s => `
            <div class="proj-summary-block">
              <div class="proj-summary-title">${s.title}</div>
              <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>
          `).join('')}
          ${p.link ? `<a class="proj-summary-link" href="${p.link.href}" target="_blank">${p.link.label} ↗</a>` : ''}
        </div>
      </div>
    </div>
  `;
}

function toggleProject(id) {
  const card = document.getElementById('proj-' + id);
  const open = card.classList.toggle('open');
  card.querySelector('.proj-expand-head').setAttribute('aria-expanded', open);
}

// ── Docs / Certifications ─────────────────────────────────
const langCerts = [
  /*
  {
    name: 'English Certificate B2',
    logo: './docs/png/certs/english.png',
    logoFallback: 'EN',
    desc: 'Cambridge B2 First Certificate in English — demonstrates upper-intermediate proficiency in reading, writing, listening and speaking.',
    tags: ['English', 'B2', 'Cambridge'],
    pdf: './docs/pdf/certs/english-b2.pdf',
  },
  */
];

const techCerts = [
  {
    name: 'Talent Land',
    logo: '../docs/png/cert_talentland.png',
    logoFallback: 'TL',
    desc: 'Participation certificate for attending as a Volunteer in the Contents area on the year 2026',
    tags: ['Soft Skills', 'Volunteer'],
    pdf: '../html/doc-pages/cert_talentland.html',
  }
];

function certCardHTML(cert) {
  return `
    <a class="cert-card" href="${cert.pdf}" target="_blank">
      <div class="cert-logo-wrap">
        <img class="cert-logo" src="${cert.logo}" alt="${cert.name}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block'"/>
        <div class="cert-logo-fallback" style="display:none">${cert.logoFallback}</div>
      </div>
      <div class="cert-info">
        <div class="cert-name">${cert.name}</div>
        <div class="cert-desc">${cert.desc}</div>
        <div class="cert-meta">
          ${cert.tags.map((t,i) => `<span class="cert-tag${i===0?' hi':''}">${t}</span>`).join('')}
        </div>
      </div>
      <div class="cert-arrow">↗</div>
    </a>
  `;
}

function renderDocs() {
  const langGrid = document.getElementById('lang-cert-grid');
  const techGrid = document.getElementById('tech-cert-grid');

  langGrid.innerHTML = langCerts.length
    ? langCerts.map(certCardHTML).join('')
    : '<div class="cert-empty">No language certificates added yet.</div>';

  techGrid.innerHTML = techCerts.length
    ? techCerts.map(certCardHTML).join('')
    : '<div class="cert-empty">No certifications added yet.</div>';
}

// ── Nav link intercepts ───────────────────────────────────
document.querySelectorAll('.nav-link').forEach((l, i) => {
  if (i < 3) l.addEventListener('click', e => {
    e.preventDefault();
    const pages = ['home', 'projects', 'docs'];
    showPage(pages[i]);
  });
});