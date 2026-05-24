//File name: index.js
//Ooi Chong Hao DIT/FT/1A/04 P2523330

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear(); /* getMonth */



// Video modal
const videoURL = 'https://www.youtube.com/embed/Jyvffr3aCp0?si=rjLYB2GKZu39PUXK';
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
videoModal.addEventListener('show.bs.modal', () => { videoFrame.src = videoURL; });
videoModal.addEventListener('hide.bs.modal', () => { videoFrame.src = ''; });
