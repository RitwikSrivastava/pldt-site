export default function decorate(block) {
  const [logo, content, artwork, badges] = [...block.children];
  if (!content || !artwork) return;

  const copy = document.createElement('div');
  copy.className = 'campaign-hero-copy';
  logo.classList.add('campaign-logo');
  content.classList.add('campaign-content');
  copy.append(logo, content);
  artwork.classList.add('campaign-artwork');
  const image = artwork.querySelector('img');
  if (image) {
    image.loading = 'eager';
    image.setAttribute('fetchpriority', 'high');
  }
  [...(badges?.querySelectorAll('p') || [])].forEach((row, index) => {
    if (row?.textContent.trim()) {
      row.classList.add('campaign-sticker', `campaign-sticker-${index + 1}`);
      artwork.append(row);
    }
  });
  block.replaceChildren(copy, artwork);
}
