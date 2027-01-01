const WHATSAPP_BUSINESS_NUMBER = '2348140616532';
const PRODUCTS_PER_PAGE = 6;

const CATEGORY_PAGE_DATA = {
  'living-room': {
    name: 'Living Room',
    description:
      'Discover thoughtfully selected sofas, lounge chairs, coffee tables and other furniture pieces designed to bring comfort and style to your living space.',
    bannerImage: 'Images/Livingroom.jpg',
    bannerAlt: 'Warm living room with a sofa, lounge chair and coffee table',
    products: [
      {
        id: 'contemporary-3-seater-sofa',
        name: 'Contemporary 3-Seater Sofa',
        price: 1200000,
        image: 'Images/Living Room Product Images/Contemporary 3-seater Sofa 1.png',
      },
      {
        id: 'noval-sofa-set',
        name: 'Noval Sofa Set',
        price: 3500000,
        image: 'Images/Living Room Product Images/Noval Sofa Set 1.jpg',
      },
      {
        id: 'casselbury-ottoman-with-storage',
        name: 'Casselbury Ottoman With Storage',
        price: 1500000,
        image: 'Images/Living Room Product Images/Casselbury Ottoman With Storage 1.png',
      },
      {
        id: 'banco-stool',
        name: 'Banco Stool',
        price: 900000,
        image: 'Images/Living Room Product Images/Banco stool.png',
      },
      {
        id: 'center-table',
        name: 'Center Table',
        price: 1100000,
        image: 'Images/Living Room Product Images/Center Table.png',
      },
      {
        id: 'marble-center-table',
        name: 'Marble Center Table',
        price: 1800000,
        image: 'Images/Living Room Product Images/Marble Center Table.png',
      },
      {
        id: 'coffee-table',
        name: 'Coffee Table',
        price: 950000,
        image: 'Images/Living Room Product Images/Coffee Table.png',
      },
      {
        id: 'daisy-tea-set',
        name: 'Daisy Tea Set',
        price: 900000,
        image: 'Images/Living Room Product Images/Daisy Tea Set.png',
      },
      {
        id: 'double-display-cabinet',
        name: 'Double Display Cabinet',
        price: 2800000,
        image: 'Images/Living Room Product Images/Double Display Cabinet 1.png',
      },
      {
        id: 'petra-side-tool',
        name: 'Petra Side Tool',
        price: 900000,
        image: 'Images/Living Room Product Images/Petra Side Tool.png',
      },
      {
        id: 'puma-tv-stand',
        name: 'Puma TV Stand',
        price: 2000000,
        image: 'Images/Living Room Product Images/Puma TV Stand.png',
      },
    ],
  },
};

const CATEGORY_TABS = [{ id: 'living-room', name: 'Living Room' }];
const requestedCategory = new URLSearchParams(window.location.search).get('category') || 'living-room';
const category = CATEGORY_PAGE_DATA[requestedCategory];
const categoryContent = document.getElementById('categoryContent');
const categoryUnavailable = document.getElementById('categoryUnavailable');

if (!category) {
  categoryContent.hidden = true;
  categoryUnavailable.hidden = false;
} else {
  document.title = `${category.name} Furniture | Havn Living`;
  document.querySelector('meta[name="description"]').content = category.description;
  document.getElementById('categoryBreadcrumb').textContent = category.name;
  document.getElementById('categoryHeading').textContent = `${category.name} Furniture`;
  document.getElementById('categoryDescription').textContent = category.description;

  const bannerImage = document.getElementById('categoryBannerImage');
  bannerImage.src = category.bannerImage;
  bannerImage.alt = category.bannerAlt;

  const categoryTabs = document.getElementById('categoryTabs');
  CATEGORY_TABS.forEach((tab) => {
    const link = document.createElement('a');
    link.className = 'category-tab';
    link.href = `category.html?category=${encodeURIComponent(tab.id)}`;
    link.textContent = tab.name;
    if (tab.id === requestedCategory) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
    categoryTabs.append(link);
  });

  const productCount = document.getElementById('productCount');
  productCount.textContent = `${category.products.length} ${
    category.products.length === 1 ? 'product' : 'products'
  }`;

  const productGrid = document.getElementById('categoryProductGrid');
  const currencyFormatter = new Intl.NumberFormat('en-NG', {
    maximumFractionDigits: 0,
  });

  const totalPages = Math.ceil(category.products.length / PRODUCTS_PER_PAGE);
  const pagination = document.getElementById('categoryPagination');
  const pageNumbers = document.getElementById('categoryPageNumbers');
  const previousPage = document.getElementById('previousPage');
  const nextPage = document.getElementById('nextPage');
  const currentPageLabel = document.getElementById('currentPage');
  const currentPageSummary = document.getElementById('currentPageSummary');
  const totalPagesLabel = document.getElementById('totalPages');
  const paginationStatus = document.getElementById('paginationStatus');
  const pageButtons = [];
  let currentPage = 1;

  pagination.hidden = totalPages <= 1;
  totalPagesLabel.textContent = String(totalPages);

  function createProductCard(product) {
    const detailsUrl = `product.html?product=${encodeURIComponent(product.id)}`;
    const productCard = document.createElement('article');
    productCard.className = 'category-product-card';

    const imageLink = document.createElement('a');
    imageLink.className = 'category-product-image-link';
    imageLink.href = detailsUrl;
    imageLink.setAttribute('aria-label', `View ${product.name} details`);

    const image = document.createElement('img');
    image.className = 'category-product-image';
    image.src = product.image;
    image.alt = product.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    imageLink.append(image);

    const productBody = document.createElement('div');
    productBody.className = 'category-product-body';

    const nameLink = document.createElement('a');
    nameLink.className = 'category-product-name';
    nameLink.href = detailsUrl;
    nameLink.textContent = product.name;

    const price = document.createElement('p');
    price.className = 'category-product-price';
    price.textContent = `₦${currencyFormatter.format(product.price)}`;

    const enquiryLink = document.createElement('a');
    const message = `Hello Havn Living, I would like to enquire about the ${product.name}.`;
    const query = new URLSearchParams({ text: message });
    enquiryLink.className = 'btn btn-espresso category-enquiry-link';
    enquiryLink.href = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?${query.toString()}`;
    enquiryLink.target = '_blank';
    enquiryLink.rel = 'noopener noreferrer';
    enquiryLink.setAttribute('aria-label', `Enquire about ${product.name} on WhatsApp`);
    enquiryLink.innerHTML =
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.49 0 .15 5.34.15 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.32-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.06 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" fill="currentColor"/></svg><span>Enquire on WhatsApp</span>';

    productBody.append(nameLink, price, enquiryLink);
    productCard.append(imageLink, productBody);
    return productCard;
  }

  function renderPage(page) {
    currentPage = page;
    const firstProduct = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const pageProducts = category.products.slice(firstProduct, firstProduct + PRODUCTS_PER_PAGE);
    productGrid.replaceChildren(...pageProducts.map(createProductCard));
    currentPageLabel.textContent = String(currentPage);
    currentPageSummary.textContent = String(currentPage);
    previousPage.disabled = currentPage === 1;
    nextPage.disabled = currentPage === totalPages;

    pageButtons.forEach((button, index) => {
      if (index + 1 === currentPage) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });

    paginationStatus.setAttribute(
      'aria-label',
      `Page ${currentPage}. Showing page ${currentPage} of ${totalPages} total.`
    );
  }

  function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) return;
    renderPage(page);
    document.querySelector('.category-products').scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  for (let page = 1; page <= totalPages; page += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-page-control category-page-number';
    button.textContent = String(page);
    button.setAttribute('aria-label', `Page ${page}`);
    button.addEventListener('click', () => goToPage(page));
    pageNumbers.append(button);
    pageButtons.push(button);
  }

  previousPage.addEventListener('click', () => goToPage(currentPage - 1));
  nextPage.addEventListener('click', () => goToPage(currentPage + 1));
  renderPage(currentPage);
}
