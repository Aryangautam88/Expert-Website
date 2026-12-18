// The hero, pinned scenes and card stack have their own choreography.
// Observe the content, leaving section backgrounds and sticky elements in place.
export function observeSections() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver || !Element.prototype.animate) return;

  const playing = new Set();
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      targets.delete(target);
      if (motion.matches) continue;
      if (target.matches('.record-spread,.bot-listing,.review-intro,.trade-slip,.cost-example,.platform-row,.studio-art,.sample-track')) {
        target.classList.add('in-view');
      }
      if (target.matches(':focus-within,.bot-listing,.platform-row,.studio-art,.sample-track')) continue;
      // Leave existing view-timeline effects and component transitions alone.
      const style = getComputedStyle(target);
      if (style.animationName !== 'none' || style.position === 'sticky' || style.translate !== 'none') continue;
      const heading = target.matches('h2,.sec-head,.lesson-heading,.record-heading,.review-intro');
      const distance = heading ? 36 : 28;
      const start = { opacity:0, translate:'0 '+distance+'px' };
      const end = { opacity:1, translate:'0 0' };
      if (heading) {
        start.clipPath='inset(0 -10% 100% -10%)';
        end.clipPath='inset(-12% -10% -16% -10%)';
      }
      const animation = target.animate(
        [start,end],
        { duration:850, delay:Math.min(order++,3)*90, easing:'cubic-bezier(.2,.72,.24,1)', fill:'backwards' }
      );
      playing.add(animation);
      animation.onfinish = () => playing.delete(animation);
    }
  }, { rootMargin:'0px 0px -32px 0px' });

  const targets = new Set(document.querySelectorAll(
    '#main [data-r], .bot-listing, .sample-track, .catalog-compare, .next-page .nextlink, .end-invite h2, .end-directory, .end-warning, .end-base'
  ));
  function collect(content) {
    for (const child of content.children) {
      if (child.matches('svg, script, style, table, section, [hidden]')) continue;
      if (child.matches('[data-stagger],.sh-grid,.partner-pair,.hosting-plans,.topic-options') ||
          child.querySelector(':scope > details, :scope > [data-r]')) {
        collect(child);
      } else {
        targets.add(child);
      }
    }
  }
  for (const section of document.querySelectorAll('#main section')) {
    if (section.matches('.cover:not(.response-flow),.scene,.sc-hero,.splitline,.deck,.catalog,#s-engine')) continue;
    collect(section.querySelector(':scope > .wrap') || section);
  }
  if (window.innerWidth<=740) {
    document.querySelectorAll('.collection .dragon-card').forEach(card=>targets.add(card));
  }
  function syncMotion() {
    if (motion.matches) stop();
    else for (const element of targets) observer.observe(element);
  }
  syncMotion();

  function stop() {
    observer.disconnect();
    for (const animation of playing) animation.cancel();
    playing.clear();
  }
  motion.addEventListener('change', syncMotion);
  return () => {
    motion.removeEventListener('change', syncMotion);
    stop();
  };
}
