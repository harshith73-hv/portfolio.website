const canvas = document.getElementById('frame-canvas');
const context = canvas.getContext('2d');

const frameCount = 192;
// We remove the fixed body height and let the content dictate the scrolling.
// The animation will map across the entire scrollable area of the page.

// Helper to get image path based on index
const currentFrame = index => (
    `frames/frames/frame_${(index + 1).toString().padStart(4, '0')}.jpg`
);

const images = [];

// Preload all images
for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
}

// Draw first frame once loaded
images[0].onload = () => {
    // Set internal canvas resolution to match the image dimensions
    canvas.width = images[0].naturalWidth || images[0].width;
    canvas.height = images[0].naturalHeight || images[0].height;
    
    context.drawImage(images[0], 0, 0);
};

// Listen to scroll events
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    
    // Calculate scroll fraction
    const scrollFraction = scrollTop / maxScrollTop;
    
    // Map scroll fraction to a frame index
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
    );
    
    // Use requestAnimationFrame for smooth drawing
    requestAnimationFrame(() => updateImage(frameIndex));
});

function updateImage(index) {
    if (images[index] && images[index].complete) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(images[index], 0, 0);
    }
}

// Handle resize so canvas coordinate space can be recalculated if needed
// Actually, object-fit: cover handles visually sizing the canvas, 
// so the internal coordinate resolution just needs to match the source image.
