import AboutMeCard from "@/components/about/about-me-card";
import ContactsCard from "@/components/about/contacts-card";
import PageWrapper from "@/components/layout/page-wrapper";
import initTranslations from "@/locales/i18n";
import {
  AsyncParams,
} from "@/types";

const AboutPage = async ({
  params,
}: AsyncParams) => {
  const {
    locale,
  } = await params;

  const {
    t,
  } = await initTranslations(locale);

  return (
    <PageWrapper
      as="h2"
      title={t("about.heading")}
      description={t("about.subtitle")}
      className="pt-30 mx-0!"
    >
      <div
        className="flex items-center justify-center gap-10 w-full flex-col lg:flex-row"
      >
        <ContactsCard />

        <AboutMeCard
          t={t}
        />
      </div>
    </PageWrapper>
  );
};

export default AboutPage;
