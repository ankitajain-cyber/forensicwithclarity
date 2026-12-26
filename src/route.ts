import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

/** Every page uses the site's own index and reading bar in place of the sidebar and contents column. */
export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  route.hasSidebar = false;
  route.toc = undefined;
});
