import { formattedAddress, site } from "@/content/site";
import { getDictionary } from "@/i18n/get-dictionary";

/** The company's legal details and contacts, one labelled line each. Shared by both footers, which pass their own colours. */
export async function CompanyDetails({
  className = "",
  nameClassName = "",
  linkClassName = "",
}: {
  className?: string;
  nameClassName?: string;
  linkClassName?: string;
}) {
  const { footer } = await getDictionary();
  const lines: { label: string; value: string; href?: string }[] = [
    { label: footer.taxId, value: site.company.taxId },
    { label: footer.address, value: formattedAddress },
    { label: footer.email, value: site.email, href: `mailto:${site.email}` },
    { label: footer.phone, value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: footer.telegram, value: `@${site.telegram}`, href: `https://t.me/${site.telegram}` },
  ];
  return (
    <div className={`text-sm ${className}`}>
      <p className={nameClassName}>{site.company.legalName}</p>
      <dl className="mt-2 space-y-1.5">
        {lines.map(({ label, value, href }) => (
          <div key={label}>
            <dt className="inline">{label}: </dt>
            <dd className="inline break-words">
              {href ? (
                <a href={href} className={linkClassName}>
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
