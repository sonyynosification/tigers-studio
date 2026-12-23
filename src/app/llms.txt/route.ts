import { focusStack, formattedAddress, site, tigersStoreUrl } from "@/content/site";
import { localeNames, locales } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { TIGERS_STORE_PATH } from "@/lib/tigers-store-case-study";

// /llms.txt: a short Markdown summary of the studio for AI assistants (https://llmstxt.org).
// Built from the English Focus mode copy, which is plain and factual, so it follows the site.
export function GET() {
  const { focus, caseStudy } = en;
  const { services, process, about, contact } = focus;
  const store = caseStudy.tigersStore;
  const telegram = `https://t.me/${site.telegram}`;

  const body = `# ${site.name}

> ${focus.hero.body}

${about.body}

## ${services.eyebrow}

${[...services.items, services.products].map((s) => `- **${s.title}**: ${s.body}`).join("\n")}

${services.stackLabel}: ${focusStack.join(", ")}

## ${process.eyebrow}

${process.steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.body}`).join("\n")}

## ${focus.work.eyebrow}

- [${store.meta.title}](${site.url}/en${TIGERS_STORE_PATH}): ${store.meta.description}
- [${focus.work.items.tigersStore.name}](${tigersStoreUrl}): ${focus.work.items.tigersStore.blurb}

## Pages

${locales.map((l) => `- [Homepage (${localeNames[l]})](${site.url}/${l})`).join("\n")}
${locales.map((l) => `- [Tigers Store case study (${localeNames[l]})](${site.url}/${l}${TIGERS_STORE_PATH})`).join("\n")}

## ${contact.eyebrow}

${contact.body}

- Email: [${site.email}](mailto:${site.email})
- ${en.contact.methods.phone}: ${site.phone}
- Telegram: [@${site.telegram}](${telegram})
- Address: ${formattedAddress}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
