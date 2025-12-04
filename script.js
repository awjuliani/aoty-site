const albums = [
    { rank: 1, artist: "Huremic", album: "Seeking Darkness", genre: "Noise Rock", fav_track: "ALL TRACKS", art: "album_art/huremic-seeking-darkness-Cover-Art.webp" },
    { rank: 2, artist: "Jane Remover", album: "Revengeseekerz", genre: "Digicore", fav_track: "JRJRJR", art: "album_art/jane-remover-revengeseekerz-Cover-Art.webp" },
    { rank: 3, artist: "Geese", album: "Getting Killed", genre: "Indie Rock", fav_track: "Half Real", art: "album_art/geese-getting-killed-Cover-Art.webp" },
    { rank: 4, artist: "Rosalia", album: "LUX", genre: "Art Pop", fav_track: "Divinize", art: "album_art/rosalia-lux-Cover-Art.webp" },
    { rank: 5, artist: "Quadeca", album: "Vanisher, Horizon Scraper", genre: "Art Pop", fav_track: "Monday", art: "album_art/quadeca-vanisher-horizon-scraper-Cover-Art.webp" },
    { rank: 6, artist: "After", album: "After EP 1 + 2", genre: "90s Pop", fav_track: "Outbound", art: "album_art/after-after-ep-2-Cover-Art.webp" },
    { rank: 7, artist: "Ethel Cain", album: "Willoughby Tucker, I'll Always Love You", genre: "Slowcore", fav_track: "Nettles", art: "album_art/ethel-cain-willoughby-tucker-ill-always-love-you-Cover-Art.webp" },
    { rank: 8, artist: "Ninajirachi", album: "I Love My Computer", genre: "EDM", fav_track: "iPod Toch", art: "album_art/ninajirachi-i-love-my-computer-Cover-Art.webp" },
    { rank: 9, artist: "Big Thief", album: "Double Infinity", genre: "Folk Rock", fav_track: "Los Angeles", art: "album_art/big-thief-double-infinity-Cover-Art.webp" },
    { rank: 10, artist: "Lily Allen", album: "West End Girl", genre: "Pop", fav_track: "Pussy Palace", art: "album_art/lily-allen-west-end-girl-Cover-Art.webp" },
    { rank: 11, artist: "Oklou", album: "Choke Enough", genre: "Ambient Pop", fav_track: "blade bird", art: "album_art/oklou-choke-enough-Cover-Art.webp" },
    { rank: 12, artist: "Clipse", album: "Let God Sort Em Out", genre: "Hip Hop", fav_track: "So Be It", art: "album_art/clipse-let-god-sort-em-out-Cover-Art.webp" },
    { rank: 13, artist: "FKA Twigs", album: "Eusexua", genre: "Dance Pop", fav_track: "Perfect Stranger", art: "album_art/fka-twigs-eusexua-Cover-Art.webp" },
    { rank: 14, artist: "BCNR", album: "Forever Howlong", genre: "Indie Rock", fav_track: "Two Horses", art: "album_art/black-country-new-road-forever-howlong-Cover-Art.webp" },
    { rank: 15, artist: "saoirse dream", album: "saoirse dream", genre: "Glitch Pop", fav_track: "down in flames", art: "album_art/saoirse-dream-saoirse-dream-Cover-Art.webp" },
    { rank: 16, artist: "Erika De Casier", album: "Lifetime", genre: "Downtempo", fav_track: "Delusional", art: "album_art/erika-de-casier-lifetime-Cover-Art.webp" },
    { rank: 17, artist: "Car Seat Headrest", album: "The Scholars", genre: "Indie Rock", fav_track: "The Catastrophe", art: "album_art/car-seat-headrest-the-scholars-Cover-Art.webp" },
    { rank: 18, artist: "Darkside", album: "Nothing", genre: "Electronic", fav_track: "SNC", art: "album_art/darkside-nothing-Cover-Art.webp" },
    { rank: 19, artist: "Sudan Archives", album: "The BPM", genre: "EDM", fav_track: "Dead", art: "album_art/sudan-archives-the-bpm-Cover-Art.webp" },
    { rank: 20, artist: "Ghost Mountain", album: "October Country", genre: "Witch House", fav_track: "Hovel", art: "album_art/ghost-mountain-october-country-Cover-Art.webp" }
];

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

function init() {
    for (const album of albums) {
        createCard(album);
    }
}

init();
