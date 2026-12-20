// CloudFront Function (viewer request, cloudfront-js-2.0) for fareez.dev.
// Fixes Search Console "Duplicate without user-selected canonical" and
// "Alternate page" noise by 301-ing moved tools and duplicate URLs.
function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: { location: { value: location }, 'cache-control': { value: 'max-age=86400' } },
  };
}

function handler(event) {
  var req = event.request;
  var host = (req.headers.host && req.headers.host.value) || '';
  var uri = req.uri;

  // Meeras moved to its own domain (single-page app).
  if (uri === '/meeras' || uri.indexOf('/meeras/') === 0) {
    return redirect('https://meeras.com.au/');
  }

  // Al-Mawarith calculator moved to almawarith.com with the same paths.
  if (uri === '/mcalc' || uri.indexOf('/mcalc/') === 0) {
    var rest = uri.substring('/mcalc'.length) || '/';
    return redirect('https://almawarith.com' + rest);
  }

  // Old mistyped link seen by Google.
  if (uri === '/askicv' || uri === '/askicv/') {
    return redirect('https://fareez.dev/');
  }

  // Folder index duplicates: /zakat/index.html -> /zakat/
  if (uri.length > 11 && uri.slice(-11) === '/index.html') {
    return redirect('https://fareez.dev' + uri.slice(0, -10));
  }

  // www -> apex (query string kept off on purpose: drops junk UTM duplicates).
  if (host === 'www.fareez.dev') {
    return redirect('https://fareez.dev' + uri);
  }

  return req;
}
