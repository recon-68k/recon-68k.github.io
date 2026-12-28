function fixRetinaImage(img) {
  // Images are assumed to be 2x unless the filename says @1x
  const scale = /@1x\.\w+$/.test(img.src) ? 1 : 2;
  function setDisplaySize() {
    if (img.naturalWidth) {
      img.style.maxWidth = (img.naturalWidth / scale) + 'px';
      img.style.maxHeight = (img.naturalHeight / scale) + 'px';
    }
  }
  if (img.complete && img.naturalWidth) {
    setDisplaySize();
  } else {
    img.addEventListener('load', setDisplaySize);
  }
}

// Watch for any images GLightbox inserts into the DOM
const observer = new MutationObserver(function(mutations) {
  mutations.forEach(function(mutation) {
    mutation.addedNodes.forEach(function(node) {
      if (node.nodeType === 1) {
        if (node.tagName === 'IMG' && node.closest('.gslide-image')) {
          fixRetinaImage(node);
        }
        node.querySelectorAll && node.querySelectorAll('.gslide-image img').forEach(fixRetinaImage);
      }
    });
  });
});
observer.observe(document.body, { childList: true, subtree: true });

const lightbox = GLightbox({
  touchNavigation: true,
  loop: true,
  zoomable: false
});
