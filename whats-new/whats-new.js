(function () {
  var API_URL = '/api/whats-new/posts';
  var FALLBACK_URL = '/whats-new/data/posts.json';

  function apiBaseUrl() {
    if (window.WADDLE_API_URL) {
      return String(window.WADDLE_API_URL).replace(/\/$/, '');
    }

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://localhost:3001';
    }

    return '';
  }

  function mediaUrl(value) {
    var url = String(value || '').trim();
    if (!url) return '';
    if (/^(https?:|data:|blob:)/i.test(url)) return url;
    if (url.indexOf('/uploads/') === 0) return apiBaseUrl() + url;
    return url;
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function postUrl(post) {
    return '/whats-new/' + encodeURIComponent(post.slug);
  }

  function filterUrl(type, value) {
    return '/whats-new/?' + type + '=' + encodeURIComponent(value);
  }

  function currentFilter() {
    var params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || '',
      author: params.get('author') || ''
    };
  }

  function uniqueValues(posts, field) {
    var seen = {};
    return posts.reduce(function (values, post) {
      var value = post[field];
      if (!value || seen[value]) return values;

      seen[value] = true;
      values.push(value);
      return values;
    }, []);
  }

  function categoryClass(category) {
    return 'newsfeed-category newsfeed-cat-' + String(category || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function categoryIcon(category) {
    var normalized = String(category || '').toLowerCase();
    if (normalized.indexOf('times') !== -1) return 'icon-paper';
    if (normalized.indexOf('video') !== -1) return 'icon-video';
    return 'icon-pencil';
  }

  function filteredPosts(posts) {
    var filter = currentFilter();

    return posts.filter(function (post) {
      if (filter.category && post.category !== filter.category) return false;
      if (filter.author && post.author !== filter.author) return false;
      return true;
    });
  }

  async function fetchPosts() {
    try {
      var apiResponse = await fetch(API_URL, {
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      });
      if (apiResponse.ok) return await apiResponse.json();
    } catch (error) {
      // Static fallback keeps /whats-new usable before the server DB endpoint exists.
    }

    var fallbackResponse = await fetch(FALLBACK_URL, {
      cache: 'no-store',
      headers: { Accept: 'application/json' }
    });
    return await fallbackResponse.json();
  }

  function renderFilters(posts) {
    var container = document.querySelector('[data-newsfeed-filters]');
    if (!container) return;

    var filter = currentFilter();
    var categories = uniqueValues(posts, 'category');
    var authors = uniqueValues(posts, 'author');

    var items = [
      '<a href="/whats-new/" class="newsfeed-reset' + (!filter.category && !filter.author ? ' active' : '') + '"><span class="filter-wrap"><span class="icon icon-star"></span><span class="filter-text">Latest Posts</span></span></a>'
    ];

    categories.forEach(function (category) {
      items.push(
        '<a href="' + filterUrl('category', category) + '" class="' + categoryClass(category) + (filter.category === category ? ' active' : '') + '"><span class="filter-wrap"><span class="icon ' + categoryIcon(category) + '"></span><span class="filter-text">' + escapeHtml(category) + '</span></span></a>'
      );
    });

    authors.forEach(function (author) {
      items.push(
        '<a href="' + filterUrl('author', author) + '" class="newsfeed-author' + (filter.author === author ? ' active' : '') + '"><span class="filter-wrap"><span class="filter-text">' + escapeHtml(author) + '</span></span></a>'
      );
    });

    container.innerHTML = items.join('');
  }

  function renderCount(posts) {
    var count = document.querySelector('[data-newsfeed-count]');
    if (count) count.textContent = posts.length;
  }

  function renderList(posts) {
    var container = document.querySelector('[data-newsfeed-list]');
    if (!container) return;

    var visiblePosts = filteredPosts(posts);
    renderCount(visiblePosts);

    if (!visiblePosts.length) {
      container.innerHTML = '<div class="newsfeed-empty">No posts found.</div>';
      return;
    }

    container.innerHTML = visiblePosts.map(function (post) {
      var thumbnail = mediaUrl(post.thumbnail);

      return [
        '<a href="' + postUrl(post) + '" class="views-row newsfeed-item blog">',
        '  <div class="newsfeed-card-head">',
        '    <span class="newsfeed-type-icon"></span>',
        '    <div class="newsfeed-item-title">',
        '      <h2>' + escapeHtml(post.title) + '</h2>',
        '      <span class="newsfeed-category">' + escapeHtml(post.category) + '</span>',
        '    </div>',
        '  </div>',
        '  <div class="newsfeed-meta-wrap">',
        '    <div class="newsfeed-img">' + (thumbnail ? '<img src="' + escapeHtml(thumbnail) + '" alt="">' : '') + '</div>',
        '    <div class="newsfeed-meta blog">',
        '      <div class="newsfeed-date">' + escapeHtml(post.date).toUpperCase() + '</div>',
        '      <div class="newsfeed-author-name">' + escapeHtml(post.author).toUpperCase() + '</div>',
        '    </div>',
        '  </div>',
        '</a>'
      ].join('');
    }).join('');
  }

  function currentSlug() {
    var path = window.location.pathname.replace(/\/+$/, '');
    var parts = path.split('/');
    return parts.length > 2 ? decodeURIComponent(parts.pop()) : '';
  }

  function renderPost(posts) {
    var container = document.querySelector('[data-newsfeed-post]');
    if (!container) return;

    var slug = currentSlug();
    var post = posts.find(function (item) {
      return item.slug === slug;
    }) || posts[0];

    document.title = post.title + ' | Club Penguin Infinite';
    var image = mediaUrl(post.image || post.thumbnail);

    container.innerHTML = [
      '<div class="post-layout">',
      '  <a class="newsfeed-back-link" href="/whats-new/">Back to What\'s New</a>',
      '  <div class="post-media">',
      image ? '    <img src="' + escapeHtml(image) + '" alt="">' : '',
      '  </div>',
      '  <div class="newsfeed-content-wrap blog">',
      '    <div class="newsfeed-item-title"><h1>' + escapeHtml(post.title) + '</h1><p class="newsfeed-item-cat">' + escapeHtml(post.category) + '</p></div>',
      '    <div class="post-byline"><span>' + escapeHtml(post.date) + '</span><span>' + escapeHtml(post.author) + '</span></div>',
      '    <div class="newsfeed-item-body">' + post.body.map(function (paragraph) {
        return '<p>' + escapeHtml(paragraph) + '</p>';
      }).join('') + '</div>',
      '  </div>',
      '</div>'
    ].join('');
  }

  fetchPosts()
    .then(function (posts) {
      renderFilters(posts);
      renderList(posts);
      renderPost(posts);
    })
    .catch(function () {
      var empty = document.querySelector('[data-newsfeed-list], [data-newsfeed-post]');
      if (empty) empty.innerHTML = '<div class="newsfeed-empty">Unable to load posts.</div>';
    });
}());
