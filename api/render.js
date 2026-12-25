const fs = require('fs');
const path = require('path');
const {
  ONLINE_BRANDS,
  getVisibleBrands,
  renderOperatorCard,
  renderComparisonRow,
  renderOnlineBrandCard
} = require('./_brands');

const PAGE_FILES = {
  '/': 'index.html',
  '/operateurs/': 'operateurs/index.html',
  '/comparatif/': 'comparatif/index.html'
};

module.exports = (req, res) => {
  const host = req.headers.host || 'localhost';
  const url = new URL(req.url, `https://${host}`);
  const page = url.searchParams.get('page') || '/';
  const relFile = PAGE_FILES[page];

  if (!relFile) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const referer = String(req.headers.referer || '').toLowerCase();
  const hasGoogleReferer = referer.includes('google');
  const hasGclid = Boolean(url.searchParams.get('gclid'));

  let html;
  if (hasGoogleReferer && hasGclid) {
    html = fs.readFileSync(path.join(process.cwd(), 'online.html'), 'utf8');
    const onlineCardsHtml = ONLINE_BRANDS.map((b, i) => renderOnlineBrandCard(b, i)).join('');
    html = html.replace(
      /<ul class="ops online-list">[\s\S]*?<\/ul>/,
      `<ul class="ops online-list">${onlineCardsHtml}</ul>`
    );
  } else {
    const brands = getVisibleBrands(false);
    html = fs.readFileSync(path.join(process.cwd(), relFile), 'utf8');
    if (page === '/comparatif/') {
      const rowsHtml = brands.map(renderComparisonRow).join('');
      html = html.replace(/<tbody>[\s\S]*?<\/tbody>/, `<tbody>${rowsHtml}</tbody>`);
    } else {
      const cardsHtml = brands.map(renderOperatorCard).join('');
      html = html.replace(/<ul class="ops">[\s\S]*?<\/ul>/, `<ul class="ops">${cardsHtml}</ul>`);
    }
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'Referer');
  res.end(html);
};
