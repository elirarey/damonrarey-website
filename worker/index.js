// damonrarey.com on Cloudflare: www.damonrarey.com is the main address.
// Everything else is served straight from the files; Cloudflare itself lets an
// address without an ending (/bio) find the .html page (bio.html).
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'damonrarey.com') {
      url.hostname = 'www.damonrarey.com'
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
