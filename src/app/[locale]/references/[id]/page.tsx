import {
  type Metadata,
} from "next";
import {
  notFound,
} from "next/navigation";

import {
  LoadingSection,
} from "@/components/layout/loading-section";
import PageWrapper from "@/components/layout/page-wrapper";
import ReferenceList from "@/components/reference/reference-list";
import {
  ROUTE,
} from "@/constants/route";
import {
  getCachedReferenceById,
} from "@/db/dao/reference";
import initTranslations from "@/locales/i18n";
import {
  AsyncParams,
} from "@/types";
import {
  getPageMetadata,
  NOINDEX,
} from "@/utils/metadata";

interface ReferencePageProps {
  locale: string;
  id?: string;
}

export const generateMetadata = async ({
  params,
}: AsyncParams<ReferencePageProps>): Promise<Metadata> => {
  const {
    id,
  } = await params;
  const reference = id ? await getCachedReferenceById(id).catch(() => null) : null;

  const metadata = await getPageMetadata(params, ROUTE.REFERENCES, "references");

  return reference ? metadata : {
    ...metadata,
    ...NOINDEX,
  };
};

const ReferenceDetailPage = async ({
  params,
}: AsyncParams<ReferencePageProps>) => {
  const {
    id, locale,
  } = await params;

  if (!id) {
    return notFound();
  }

  const {
    t,
  } = await initTranslations(locale);

  const reference = await getCachedReferenceById(id);

  if (!reference) {
    notFound();
  }

  return (
    <PageWrapper
      title={t("references.title")}
      description={t("references.description")}
      className="pt-30"
    >
      <LoadingSection>
        <ReferenceList />
      </LoadingSection>
    </PageWrapper>
  );
};

export default ReferenceDetailPage;
