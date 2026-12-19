// damonrarey.com on Cloudflare: www.damonrarey.com is the main address, and an
// address without an ending (/bio) also finds the old .htm page (bio.htm),
// matching how the site behaved on Netlify.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'damonrarey.com') {
      url.hostname = 'www.damonrarey.com'
      return Response.redirect(url.toString(), 301)
    }
    const res = await env.ASSETS.fetch(request)
    if (res.status === 404 && !/\.[^/]+$/.test(url.pathname) && !url.pathname.endsWith('/')) {
      const htm = await env.ASSETS.fetch(new Request(new URL(url.pathname + '.htm', url), request))
      if (htm.ok) return htm
    }
    return res
  },
}
