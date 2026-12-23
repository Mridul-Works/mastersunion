"use client";

import { usePathname } from "next/navigation";
import { MobileSwipeDecks } from "@/components/site/MobileSwipeDecks";
import { SectionNav } from "@/components/site/SectionNav";
import { StudentChatSurface } from "@/components/site/StudentChatSurface";
import { UnionTopBar } from "@/components/site/UnionTopBar";

const muLogoDarkImage = `/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png`;

const bottomNavHiddenPaths = new Set([
  `/bloomberg`,
  `/pgd-human-resources-organisation-strategy`,
  `/pgc-in-entrepreneurship-business-acceleration`,
  `/d2c-brand-bootcamp`,
  `/executive-leadership-ai-and-gcc-transformation`,
  `/executive-presence-programme`,
  `/pg-in-ui-ux-and-product-design-applynow`,
  `/pgd-in-capital-markets-and-trading`,
  `/masters-in-ai`,
  `/masters-in-applied-ai`,
  `/masters-in-management`,
  `/phd`,
  `/pathways`,
]);
const bottomNavHiddenPrefixes = [`/pgp-`, `/ug-`, `/school-of-`];
const unionTopBarHiddenPaths = new Set([`/`, `/how-we-teach`, `/student-chat`, `/chatdashboard`]);
const bottomNavHiddenHelpPrefixes = [`/help`];

function showUnionTopBar(path: string): boolean {
  return path === `/admin` ||
    path.startsWith(`/admin/`) ||
    unionTopBarHiddenPaths.has(path) ||
    path === `/pathways` ||
    path === `/pathways/`
    ? false
    : !path.startsWith(`/school-of-`);
}

function showBottomNav(path: string): boolean {
  return path === `/placements` ||
    path === `/placements/` ||
    !showUnionTopBar(path) ||
    bottomNavHiddenPaths.has(path) ||
    bottomNavHiddenPrefixes.some((prefix) => path.startsWith(prefix))
    ? false
    : !bottomNavHiddenHelpPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function SiteChrome() {
  const pathname = usePathname();
  return (
    <>
      {showUnionTopBar(pathname) && (
        <div
          data-site-topnav
          className="site-chrome__top-bar-frame"
        >
          <div className="site-topnav home-dark site-chrome__top-bar">
            <UnionTopBar logoUrl={muLogoDarkImage} />
          </div>
        </div>
      )}
      {showBottomNav(pathname) && (
        <div className="site-bottomnav home-dark">
          <SectionNav
            items={[]}
            applyHref="/applications_center"
            darkTheme
            showApply={false}
            showOnMobile
            siteMenu
            siteBar
          />
        </div>
      )}
      <StudentChatSurface />
      <MobileSwipeDecks />
    </>
  );
}
