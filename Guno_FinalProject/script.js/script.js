document.addEventListener('DOMContentLoaded', () => {
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.classList.add('modal');
    modal.innerHTML = `
        <span class="close-btn">&times;</span>
        <img class="modal-content" id="modal-image">
    `;
    document.body.appendChild(modal);

    const modalImage = document.getElementById('modal-image');
    const closeBtn = document.querySelector('.close-btn');
    
    const galleryImages = document.querySelectorAll('.gallery img');

    galleryImages.forEach(image => {
        image.addEventListener('click', function() {
            modalImage.src = this.src;
            modal.style.display = 'block';
        });
    });
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    console.log("JavaScript Interactivity Added: Modal Gallery Enabled!");
});