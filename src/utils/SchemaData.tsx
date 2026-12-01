export default function SchemaData() {
  return (
    <script
      type="application/ld+json"
      id="organization-schema"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Afterprime",
          url: "https://afterprime.com",
          logo: "https://cdn.afterprime.com/images/ap-logo-blk.svg",
          sameAs: [
      "https://www.linkedin.com/company/afterprime",
      "https://x.com/afterprime_com",
      "https://www.facebook.com/afterprime.official",
      "https://www.instagram.com/afterprime.official",
      "https://discord.gg/afterprime",
      "https://t.me/afterprime_official",
      "https://www.trustpilot.com/review/afterprime.com",
      "https://discord.com/invite/NKBcxyWzdM",
          ],
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+61 02 9138 0640",
              contactType: "Customer Support",
              areaServed: "Global",
              availableLanguage: ["English"],
            },
          ],
        }),
      }}
    />
  );
}
