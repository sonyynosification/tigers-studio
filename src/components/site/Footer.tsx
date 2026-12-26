import { CompanyDetails } from "./CompanyDetails";
import { Logo } from "./Header";
import { nav, site } from "@/content/site";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export async function Footer() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <footer className="border-t-[2.5px] border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-5">
          <Logo className="self-start" />
          <CompanyDetails
            className="font-medium"
            nameClassName="font-bold"
            linkClassName="underline underline-offset-4 hover:text-tiger-dark"
          />
        </div>
        <ul className="flex flex-wrap gap-6 font-bold">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={`/${locale}${item.href}`} className="hover:text-tiger-dark">
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <p className="text-sm font-medium">
          {t.footer.madeWith} © {site.company.legalName}
        </p>
      </div>
    </footer>
  );
}
