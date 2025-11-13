document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audioPlayer');
    const songList = document.getElementById('songList');
    const currentSongTitle = document.getElementById('currentSongTitle');
    const volumeControl = document.getElementById('volume');

    // Function to play the selected song
    function playSong(songElement) {
        const songSrc = songElement.getAttribute('data-src');
        audioPlayer.src = songSrc;
        audioPlayer.play();
        currentSongTitle.textContent = songElement.textContent;

        // Highlight the active song
        document.querySelectorAll('li').forEach(li => li.classList.remove('active'));
        songElement.classList.add('active');
    }

    // Add event listener to song list items
    songList.addEventListener('click', (e) => {
        if (e.target && e.target.nodeName === 'LI') {
            playSong(e.target);
        }
    });

    // Volume control
    volumeControl.addEventListener('input', () => {
        audioPlayer.volume = volumeControl.value;
    });
});
