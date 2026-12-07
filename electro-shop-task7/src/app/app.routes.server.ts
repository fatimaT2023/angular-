import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // الصفحات اللي فيها :id ما بتنعمل مسبقاً (Prerender)، فبتشتغل بالمتصفح
  { path: 'product-details/:id', renderMode: RenderMode.Client },
  // Task 9: صفحات الإدارة
  { path: 'admin/products', renderMode: RenderMode.Client },
  { path: 'admin/products/edit/:id', renderMode: RenderMode.Client },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
