/** Visible + schema-aligned breadcrumb trails for each page type. */

const SPEC_HUB = {
  Chinese: { name: 'Chinese cars', path: '/chinese-car-service-dip/' },
  German: { name: 'German cars', path: '/german-car-specialist-dip/' },
  Japanese: { name: 'Japanese cars', path: '/japanese-car-service-dip/' },
  American: { name: 'American cars', path: '/american-car-repair-dip/' },
  European: { name: 'Specialize', path: '/specializations/' },
};

function groupFromSubtitle(subtitle = '') {
  const m = String(subtitle).match(/^(Chinese|German|Japanese|American|European)\b/i);
  return m ? m[1].replace(/^\w/, (c) => c.toUpperCase()) : null;
}

function label(page) {
  return page.nav_label || page.h1 || page.title || 'Page';
}

/** @returns {{ name: string, path?: string }[]} */
export function crumbsForPage(page) {
  if (!page?.path || page.path === '/') return [];
  const crumbs = [{ name: 'Home', path: '/' }];
  const type = page.type;

  if (type === 'service' || type === 'services_index') {
    if (page.path !== '/services/') crumbs.push({ name: 'Services', path: '/services/' });
  } else if (type === 'brand' || type === 'specialization' || type === 'specializations_index') {
    if (page.path !== '/specializations/') {
      crumbs.push({ name: 'Specialize', path: '/specializations/' });
    }
    const group = groupFromSubtitle(page.subtitle);
    const hub = group && SPEC_HUB[group];
    // Never repeat a crumb (European makes map to /specializations/, which is already in the trail).
    if (hub && page.path !== hub.path && type === 'brand' && !crumbs.some((c) => c.path === hub.path)) crumbs.push(hub);
  } else if (type === 'location') {
    crumbs.push({ name: 'Services', path: '/services/' });
  } else if (type === 'blog_index') {
    /* Home > Blog (current) */
  } else if (type === 'blog_category') {
    crumbs.push({ name: 'Blog', path: '/blog/' });
  } else if (type === 'careers_index') {
    /* Home > Careers */
  } else if (type === 'gallery') {
    /* Home > Gallery */
  } else if (type === 'faq') {
    /* Home > FAQ */
  } else if (type === 'contact' || page.path === '/contact/') {
    /* Home > Contact */
  } else if (type === 'booking' || page.path === '/booking/') {
    /* Home > Book */
  } else if (type === 'about' || page.path === '/about/') {
    /* Home > About */
  }

  crumbs.push({ name: label(page), path: page.path });
  return crumbs;
}

/** @returns {{ name: string, path?: string }[]} */
export function crumbsForPost(post) {
  if (!post) return [];
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
  ];
  if (post.category_slug && post.category_name) {
    crumbs.push({
      name: post.category_name,
      path: `/blog/category/${post.category_slug}/`,
    });
  }
  crumbs.push({ name: post.title, path: post.path });
  return crumbs;
}

/** @returns {{ name: string, path?: string }[]} */
export function crumbsForJob(job) {
  if (!job) return [];
  return [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers/' },
    { name: job.title, path: job.path },
  ];
}
