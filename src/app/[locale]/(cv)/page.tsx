import CenteredAvatar from "@/components/home/centered-avatar";
import HomeContent from "@/components/home/home-content";
import HeroBackground from "@/components/layout/hero-background";
import PageWrapper from "@/components/layout/page-wrapper";
import {
  NAME,
  SITE_URL,
} from "@/constants";
import {
  CONTACTS_INFO,
  EXPERIENCES,
} from "@/constants/cv";
import initTranslations from "@/locales/i18n";
import {
  AsyncParams,
} from "@/types";

const EXPERTISE = [
  "Vue.js",
  "Nuxt",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
];

const HomePage = async ({
  params,
}: AsyncParams) => {
  const {
    locale,
  } = await params;

  const {
    t,
  } = await initTranslations(locale);

  const [
    employer, city,
  ] = t("cv.experiences.fortuna.place").split(" / ");
  const isProfileLink = (href?: string): href is string =>
    [
      "https://linkedin.com",
      "https://github.com",
    ].some((host) => href?.startsWith(host));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: NAME,
      jobTitle: t("cv.experiences.fortuna.position"),
      description: t("about.subtitle"),
      url: SITE_URL,
      image: `${SITE_URL}/tomas-richtr.jpg`,
      knowsAbout: EXPERTISE,
      knowsLanguage: [
        "Czech",
        "English",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressCountry: "CZ",
      },
      worksFor: {
        "@type": "Organization",
        name: employer,
        url: EXPERIENCES[0].link,
      },
      sameAs: CONTACTS_INFO.flatMap(({
        href,
      }) => (isProfileLink(href) ? [href] : [])),
    },
  };

  return (
    <PageWrapper
      className="relative"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <HeroBackground
        className="h-[50vh]"
      >
        <div
          className="absolute bottom-0 border-t-4 border-base-content w-full"
        />
      </HeroBackground>
      <CenteredAvatar />
      <HomeContent
        roleText={t("home.role")}
        statusText={t("home.status")}
      />
    </PageWrapper>
  );
};

export default HomePage;
