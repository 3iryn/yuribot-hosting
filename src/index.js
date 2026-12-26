export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (response.status !== 404) {
      return response;
    }

    const fallback = await env.ASSETS.fetch(
      new URL("/404.gif", request.url)
    );

    if (!fallback.ok) {
      return new Response("GIF not found", { status: 404 });
    }

    return new Response(fallback.body, {
      status: 404,
      headers: {
        "Content-Type": "image/gif"
      }
    });
  }
};