const canvas = document.getElementById('frame-canvas');
const context = canvas.getContext('2d');

const frameCount = 192;

// Helper to get image path based on index
const currentFrame = index => (
    `frames/frames/frame_${(index + 1).toString().padStart(4, '0')}.jpg`
);

const images = [];
let currentFrameIndex = 0;

function drawImage(img) {
    if (!img || !img.complete || img.naturalWidth === 0) return false;
    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0);
    return true;
}

function updateImage(index) {
    if (drawImage(images[index])) return;
    for (let offset = 1; offset < frameCount; offset++) {
        if (index - offset >= 0 && drawImage(images[index - offset])) return;
        if (index + offset < frameCount && drawImage(images[index + offset])) return;
    }
}

// Preload all images
for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    if (i === 0) {
        img.onload = () => drawImage(img);
    } else {
        img.onload = () => {
            if (currentFrameIndex === i) drawImage(img);
        };
    }
    images.push(img);
}

// Listen to scroll events
let rafId = null;
function handleScroll() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
        const scrollFraction = maxScrollTop > 0 ? Math.min(1, Math.max(0, scrollTop / maxScrollTop)) : 0;

        currentFrameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );
        updateImage(currentFrameIndex);
    });
}

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('resize', handleScroll, { passive: true });

// Certificate Modal Controls
const certModal = document.getElementById('cert-modal');
const openCertBtn = document.getElementById('open-cert-btn');
const closeCertBtn = document.getElementById('close-cert-btn');

if (certModal && openCertBtn && closeCertBtn) {
    const closeModal = () => {
        certModal.hidden = true;
    };

    openCertBtn.addEventListener('click', () => {
        certModal.hidden = false;
    });

    closeCertBtn.addEventListener('click', closeModal);

    certModal.addEventListener('click', (event) => {
        if (event.target === certModal) closeModal();
    });

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !certModal.hidden) closeModal();
    });
}
