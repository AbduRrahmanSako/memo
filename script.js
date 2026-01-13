const hifzPro = {
    "Xhuzi 27": {
        "Edh-Dharijat": [520, 523], "Et-Tur": [523, 525], "En-Nexhm": [526, 528],
        "El-Kamer": [528, 531], "Er-Rahman": [531, 534], "El-Waki'ah": [534, 537], "El-Hadid": [537, 541]
    }
};

function init() {
    const container = document.getElementById('juz-container');
    container.innerHTML = "";
    for (let juz in hifzPro) {
        container.innerHTML += `<div class="juz-title">${juz}</div>`;
        for (let surah in hifzPro[juz]) {
            const isDone = localStorage.getItem(`status-${surah}`) === 'done';
            container.innerHTML += `
                <div class="surah-card ${isDone ? 'completed' : ''}" id="card-${surah}">
                    <div class="surah-name" onclick="openSurah('${juz}', '${surah}')">${surah}</div>
                    <button onclick="toggleSurah('${surah}')" style="background:none; border: 2px solid #d4af37; color: white; border-radius: 8px; width: 35px; height:35px; cursor:pointer;">${isDone ? '✓' : ''}</button>
                </div>`;
        }
    }
}

function openSurah(juz, surah) {
    const [start, end] = hifzPro[juz][surah];
    document.getElementById('panel-title').innerText = surah;
    const list = document.getElementById('pages-list');
    list.innerHTML = "";
    for (let i = start; i <= end; i++) {
        const count = localStorage.getItem(`p-${i}`) || 0;
        list.innerHTML += `
            <div class="page-row">
                <button class="btn-read" onclick="openReader(${i})">📖 Lexo Faqjen ${i}</button>
                <div class="counter">
                    <button class="btn-c" onclick="updateCount(${i}, -1)">-</button>
                    <span id="cn-${i}" style="font-weight:bold; width:25px; text-align:center;">${count}</span>
                    <button class="btn-c" onclick="updateCount(${i}, 1)">+</button>
                </div>
            </div>`;
    }
    document.getElementById('surah-panel').classList.add('active');
}

function openReader(page) {
    const viewer = document.getElementById('mushaf-view');
    // Përdorim PDF zyrtar të Quran.com që hapet si dokument, jo si imazh i thjeshtë
    // Kjo metodë shfaq faqen e plotë dhe mund të bësh Zoom me gisht
    viewer.innerHTML = `
        <iframe src="https://quran.com/page/${page}" 
                style="width:100%; height:100%; border:none;" 
                allow="autoplay"></iframe>`;
    
    document.getElementById('page-num-display').innerText = `Faqja ${page}`;
    document.getElementById('reader-panel').classList.add('active');
}

function updateCount(page, val) {
    let current = parseInt(localStorage.getItem(`p-${page}`) || 0);
    current = Math.max(0, current + val);
    localStorage.setItem(`p-${page}`, current);
    document.getElementById(`cn-${page}`).innerText = current;
}

function toggleSurah(surah) {
    const current = localStorage.getItem(`status-${surah}`);
    localStorage.setItem(`status-${surah}`, current === 'done' ? 'pending' : 'done');
    init();
}

function closePanel(id) { 
    document.getElementById(id).classList.remove('active');
    if(id === 'reader-panel') document.getElementById('mushaf-view').innerHTML = ""; 
}

init();