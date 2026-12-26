import { CompanyDetails } from "@/components/site/CompanyDetails";
import { nav, site } from "@/content/site";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { FocusLogo } from "./FocusHeader";

export async function FocusFooter() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <footer className="border-t border-bt-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-5">
          <FocusLogo className="self-start" />
          <CompanyDetails
            className="text-bt-muted"
            nameClassName="font-medium text-bt-ink"
            linkClassName="underline underline-offset-4 hover:text-bt-ink"
          />
        </div>
        <ul className="flex flex-wrap gap-6 font-medium text-bt-muted">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={`/${locale}${item.href}`} className="hover:text-bt-ink">
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-sm text-bt-muted sm:px-6">
        <p>
          © {site.company.legalName}. {t.focus.footer.rights}
        </p>
      </div>
    </footer>
  );
}
