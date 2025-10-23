// https://unsplash.com/documentation

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  gallery: document.querySelector('.js-gallery'),
};

console.log(refs);

const createGalleryCardTemplate = imgInfo => {
  /*
    <li class="gallery-card"
        <img class="gallery-image" src="" alt="" />
    </li>
  */

  return `
    <li class="gallery-card">
        <img class="gallery-image" src="${imgInfo.urls.regular}" alt="${imgInfo.alt_description}" />
    </li>
    `;
};

const onSearchFormSubmit = event => {
  event.preventDefault();

  const { target: searchForm } = event;

  const searchedQuery = searchForm.elements.user_query.value.trim();

  if (searchedQuery.length === 0) {
    alert('Поле для ведення не має бути порожнім');

    return;
  }

  fetch(
    `https://api.unsplash.com/search/photos?query=${searchedQuery}&color=black_and_white&orientation=portrait&per_page=20&client_id=oKmMV-eTTiKSUwn40A4zcKe6PKNHhvUpZoYN_vxK418`
  )
    .then(response => {
      if (!response.ok) {
        throw new Error(response.status);
      }

      return response.json();
    })
    .then(data => {
      const galleryCardsTemplate = data.results
        .map(pictureInfo => createGalleryCardTemplate(pictureInfo))
        .join('');

      refs.gallery.innerHTML = galleryCardsTemplate;
    })
    .catch(err => {
      console.log(err);
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
