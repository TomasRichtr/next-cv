import ContactsCard from "@/components/about/contacts-card";
import MessageForm from "@/components/forms/message-form";
import PageWrapper from "@/components/layout/page-wrapper";
import Card from "@/components/utils/card";
import {
  ROUTE,
} from "@/constants/route";
import {
  verifyAuthSession,
} from "@/db/auth";
import {
  getUserById,
} from "@/db/dao/user";
import initTranslations from "@/locales/i18n";
import {
  AsyncParams,
} from "@/types";
import {
  getPageMetadata,
} from "@/utils/metadata";

export const generateMetadata = ({
  params,
}: AsyncParams) => getPageMetadata(params, ROUTE.CONTACT, "contact");

const ContactPage = async ({
  params,
}: AsyncParams) => {
  const {
    locale,
  } = await params;

  const {
    t,
  } = await initTranslations(locale);

  const {
    user,
  } = await verifyAuthSession();

  let userEmail;
  if (user) {
    const dbUser = await getUserById(+user.id);
    userEmail = dbUser?.email;
  }

  return (
    <PageWrapper
      title={t("contact.title")}
      description={t("contact.description")}
      className="pt-30 mx-0!"
    >
      <div
        className="flex items-center justify-center gap-10 w-full flex-col lg:flex-row"
      >
        <ContactsCard />

        <Card>
          <MessageForm
            userEmail={userEmail}
            userId={user ? +user.id : undefined}
          />
        </Card>
      </div>
    </PageWrapper>
  );
};

export default ContactPage;
