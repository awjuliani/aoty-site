const grid = document.getElementById('album-grid');

function createCard(albumData) {
    const card = document.createElement('div');
    card.className = 'album-card';

    card.innerHTML = `
        <div class="rank-badge">#${albumData.rank}</div>
        <div class="album-art-container">
            <img src="${albumData.art}" alt="${albumData.album} cover" class="album-art">
        </div>
        <div class="album-info">
            <h2>${albumData.album}</h2>
            <h3>${albumData.artist}</h3>
            <div class="meta-info">
                <span class="pill genre-pill">🎵 ${albumData.genre}</span>
                <span class="pill track-pill">🔥 ${albumData.fav_track}</span>
            </div>
        </div>
    `;

    grid.appendChild(card);
}

async function init() {
    try {
        const response = await fetch('albums.json');
        const albums = await response.json();
        for (const album of albums) {
            createCard(album);
        }
    } catch (error) {
        console.error('Error loading albums:', error);
    }
}

init();
