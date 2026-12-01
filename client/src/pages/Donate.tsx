import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  BookOpen,
  CloudRain,
  ExternalLink,
  HeartHandshake,
  HeartPulse,
  Mail,
  PawPrint,
  Shield,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  buildDonationReferenceMailto,
  DONATION_PAYMENT,
} from "@shared/donationPayment";

type DonationCause =
  | "general"
  | "shiksha_sathi"
  | "elderly_care"
  | "medical_emergency"
  | "disaster_relief"
  | "animal_welfare";

const CAUSES: Array<{
  id: DonationCause;
  label: string;
  labelOd: string;
  description: string;
  descriptionOd: string;
  icon: typeof BookOpen;
}> = [
  {
    id: "general",
    label: "Abhiara Foundation General Fund",
    labelOd: "ଅଭିଆରା ଫାଉଣ୍ଡେସନ ସାଧାରଣ ପାଣ୍ଠି",
    description: "Approved charitable work where help is most needed.",
    descriptionOd: "ଯେଉଁଠି ସହାୟତାର ଆବଶ୍ୟକତା ଅଧିକ, ସେଠାରେ ଅନୁମୋଦିତ ଜନହିତକର କାମ।",
    icon: HeartHandshake,
  },
  {
    id: "shiksha_sathi",
    label: "Abhiara Shiksha Sathi",
    labelOd: "ଅଭିଆରା ଶିକ୍ଷା ସାଥୀ",
    description: "Verified tuition, books, school supplies and learning needs.",
    descriptionOd:
      "ଯାଞ୍ଚ ହୋଇଥିବା ଟ୍ୟୁସନ, ପୁସ୍ତକ, ସ୍କୁଲ ସାମଗ୍ରୀ ଓ ପଢ଼ା ଆବଶ୍ୟକତା।",
    icon: BookOpen,
  },
  {
    id: "elderly_care",
    label: "Elder Support",
    labelOd: "ବୟସ୍କ ସହାୟତା",
    description: "Food, medicines and urgent essentials in verified cases.",
    descriptionOd: "ଯାଞ୍ଚ ହୋଇଥିବା ମାମଲାରେ ଖାଦ୍ୟ, ଔଷଧ ଓ ଜରୁରୀ ସାମଗ୍ରୀ।",
    icon: Users,
  },
  {
    id: "medical_emergency",
    label: "Medical Emergency Help",
    labelOd: "ଚିକିତ୍ସା ଜରୁରୀ ସହାୟତା",
    description: "Verified urgent treatment needs for families in need.",
    descriptionOd:
      "ଆବଶ୍ୟକତାରେ ଥିବା ପରିବାରର ଯାଞ୍ଚ ହୋଇଥିବା ଜରୁରୀ ଚିକିତ୍ସା ଆବଶ୍ୟକତା।",
    icon: HeartPulse,
  },
  {
    id: "disaster_relief",
    label: "Disaster Relief",
    labelOd: "ବିପର୍ଯ୍ୟୟ ସହାୟତା",
    description:
      "Immediate supplies after floods, cyclones, fires or other local disasters.",
    descriptionOd:
      "ବନ୍ୟା, ବାତ୍ୟା, ଅଗ୍ନିକାଣ୍ଡ ବା ଅନ୍ୟ ସ୍ଥାନୀୟ ବିପର୍ଯ୍ୟୟ ପରେ ଜରୁରୀ ସାମଗ୍ରୀ।",
    icon: CloudRain,
  },
  {
    id: "animal_welfare",
    label: "Animal Welfare",
    labelOd: "ପଶୁ କଲ୍ୟାଣ",
    description: "Urgent feeding, treatment help and rescue coordination.",
    descriptionOd: "ଜରୁରୀ ଖାଦ୍ୟ, ଚିକିତ୍ସା ସହାୟତା ଓ ଉଦ୍ଧାର ସମନ୍ୱୟ।",
    icon: PawPrint,
  },
];

function getInitialCause(): DonationCause {
  if (typeof window === "undefined") return "general";
  const value = new URLSearchParams(window.location.search).get("cause");
  if (CAUSES.some(item => item.id === value)) return value as DonationCause;
  return window.location.pathname === "/donate-for-education"
    ? "shiksha_sathi"
    : "general";
}

export default function Donate() {
  const { t } = useLanguage();
  const [cause, setCause] = useState<DonationCause>(getInitialCause);
  const selectedCause = CAUSES.find(item => item.id === cause) ?? CAUSES[0];
  const referenceMailto = buildDonationReferenceMailto(selectedCause.label);

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A]">
      <SEO
        title={t("Donate | Abhiara Foundation", "ଦାନ | ଅଭିଆରା ଫାଉଣ୍ଡେସନ")}
        description={t(
          "Donate using Abhiara Foundation's official HDFC UPI QR or UPI ID. Verify the payee name and UPI ID, and optionally email your UTR / transaction reference for manual bank credit review.",
          "ଅଭିଆରା ଫାଉଣ୍ଡେସନର ଅଧିକୃତ HDFC UPI QR ବା UPI ID ଦ୍ୱାରା ଦାନ କରନ୍ତୁ। ପ୍ରାପ୍ତକର୍ତ୍ତାଙ୍କ ନାମ ଓ UPI ID ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ଚାହିଁଲେ ବ୍ୟାଙ୍କ ଜମାର ମାନୁଆଲ ସମୀକ୍ଷା ପାଇଁ UTR / ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ଇମେଲ କରନ୍ତୁ।"
        )}
        url="https://www.abhiarafoundation.org/donate"
      />
      <Navbar />

      <header className="bg-[#111111] pt-28 pb-8 md:pt-32 md:pb-10">
        <div className="container max-w-4xl text-center">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5A623]">
            {t("DONATE BY QR OR UPI ID", "QR ବା UPI ID ଦ୍ୱାରା ଦାନ କରନ୍ତୁ")}
          </p>
          <h1 className="mb-3 font-serif text-3xl font-bold text-white md:text-4xl">
            {t(
              "Support Abhiara Foundation",
              "ଅଭିଆରା ଫାଉଣ୍ଡେସନକୁ ସହାୟତା କରନ୍ତୁ"
            )}
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-white/75">
            {t(
              "Use the official QR or UPI ID below. Authorize payment through your own UPI app after checking the payee name and UPI ID. There is no online checkout on this page.",
              "ତଳେ ଥିବା ଅଧିକୃତ QR ବା UPI ID ବ୍ୟବହାର କରନ୍ତୁ। ପ୍ରାପ୍ତକର୍ତ୍ତାଙ୍କ ନାମ ଓ UPI ID ଯାଞ୍ଚ କରି ନିଜ UPI ଆପରେ ପେମେଣ୍ଟ ଅନୁମୋଦନ କରନ୍ତୁ। ଏହି ପୃଷ୍ଠାରେ ଅନଲାଇନ ଚେକଆଉଟ ନାହିଁ।"
            )}
          </p>
        </div>
      </header>

      <main>
        <section
          id="donation-qr"
          aria-labelledby="qr-heading"
          className="scroll-mt-24 py-8 md:py-10"
        >
          <div className="container max-w-5xl">
            <h2
              id="qr-heading"
              className="mb-6 text-center font-serif text-2xl font-bold md:text-3xl"
            >
              {t("Official donation QR and UPI ID", "ଅଧିକୃତ ଦାନ QR ଓ UPI ID")}
            </h2>
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-10">
              <figure className="mx-auto w-full max-w-[400px] sm:max-w-[440px]">
                <div className="rounded-xl border-8 border-white bg-white shadow-sm">
                  <img
                    src={DONATION_PAYMENT.qrImageUrl}
                    width={DONATION_PAYMENT.qrImageWidth}
                    height={DONATION_PAYMENT.qrImageHeight}
                    alt={t(
                      `Official HDFC donation QR for ${DONATION_PAYMENT.payeeName}, UPI ID ${DONATION_PAYMENT.upiId}`,
                      `${DONATION_PAYMENT.payeeName} ପାଇଁ ଅଧିକୃତ HDFC ଦାନ QR, UPI ID ${DONATION_PAYMENT.upiId}`
                    )}
                    className="block h-auto w-full object-contain"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="mt-4 text-center">
                  <a
                    href={DONATION_PAYMENT.qrImageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9C49F] bg-white px-5 py-3 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#9A6100]"
                  >
                    {t("Open / save QR", "QR ଖୋଲନ୍ତୁ / ସେଭ କରନ୍ତୁ")}
                    <ExternalLink size={15} aria-hidden="true" />
                    <span className="sr-only">
                      {t("(opens in a new tab)", "(ନୂଆ ଟ୍ୟାବରେ ଖୋଲିବ)")}
                    </span>
                  </a>
                  <p className="mt-3 text-xs leading-5 text-[#555]">
                    {t(
                      "On a mobile phone, open the full-size image and save it, then use your UPI app's scan-from-gallery option if supported. Or open the QR on another device and scan it. The complete original image is shown, without cropping.",
                      "ମୋବାଇଲରେ ପୂର୍ଣ୍ଣ ଆକାରର ଚିତ୍ର ଖୋଲି ସେଭ କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ UPI ଆପରେ ସୁବିଧା ଥିଲେ ଗ୍ୟାଲେରୀରୁ ସ୍କାନ କରନ୍ତୁ। କିମ୍ବା ଅନ୍ୟ ଡିଭାଇସରେ QR ଖୋଲି ସ୍କାନ କରନ୍ତୁ। ମୂଳ ଚିତ୍ରଟି କଟା ନଯାଇ ସମ୍ପୂର୍ଣ୍ଣ ଦେଖାଯାଇଛି।"
                    )}
                  </p>
                </figcaption>
              </figure>

              <div className="space-y-5">
                <div className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
                  <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A6100]">
                    <Shield size={16} aria-hidden="true" />
                    {t(
                      "CHECK BEFORE YOU AUTHORIZE",
                      "ଅନୁମୋଦନ ପୂର୍ବରୁ ଯାଞ୍ଚ କରନ୍ତୁ"
                    )}
                  </p>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-xs text-[#666]">
                        {t("Payee name", "ପ୍ରାପ୍ତକର୍ତ୍ତାଙ୍କ ନାମ")}
                      </dt>
                      <dd className="mt-1 text-lg font-bold">
                        {DONATION_PAYMENT.payeeName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#666]">
                        {t("UPI ID", "UPI ID")}
                      </dt>
                      <dd className="mt-1 break-all font-mono text-sm">
                        {DONATION_PAYMENT.upiId}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-5 border-t border-gray-100 pt-4 text-sm font-semibold leading-6">
                    {t(
                      "Verify the payee name and UPI ID in your bank app before authorizing payment. If they do not match the details above, stop and contact us.",
                      "ପେମେଣ୍ଟ ଅନୁମୋଦନ ପୂର୍ବରୁ ବ୍ୟାଙ୍କ ଆପରେ ପ୍ରାପ୍ତକର୍ତ୍ତାଙ୍କ ନାମ ଓ UPI ID ଯାଞ୍ଚ କରନ୍ତୁ। ଉପର ବିବରଣୀ ସହ ମେଳ ନହେଲେ ଅଟକି ଆମ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।"
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#F5A623]/40 bg-[#FFF8E8] p-5 text-sm leading-6 text-[#594319]">
                  <h3 className="mb-2 font-semibold">
                    {t("After QR / UPI payment", "QR / UPI ପେମେଣ୍ଟ ପରେ")}
                  </h3>
                  <p>
                    {t(
                      "After QR / UPI payment, keep your UTR / transaction reference. Email the transaction reference and chosen cause for manual confirmation against our bank records using the optional aid below. We manually review bank credit before issuing a Donation Acknowledgement. This page cannot confirm payment or issue an automatic acknowledgement or receipt.",
                      "QR / UPI ପେମେଣ୍ଟ ପରେ ଆପଣଙ୍କ UTR / ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ରଖନ୍ତୁ। ଆମ ବ୍ୟାଙ୍କ ରେକର୍ଡ ସହ ମେଳ କରି ମାନୁଆଲ ନିଶ୍ଚିତକରଣ ପାଇଁ ତଳର ଐଚ୍ଛିକ ସୁବିଧାରେ ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ଓ ବାଛିଥିବା କାରଣ ଇମେଲ କରନ୍ତୁ। ଦାନ ସ୍ୱୀକୃତି ପତ୍ର ଦେବା ପୂର୍ବରୁ ଆମେ ବ୍ୟାଙ୍କରେ ଧନ ଜମା ହୋଇଛି କି ମାନୁଆଲ ଯାଞ୍ଚ କରୁ। ଏହି ପୃଷ୍ଠା ପେମେଣ୍ଟ ନିଶ୍ଚିତ କରେ ନାହିଁ ବା ସ୍ୱୟଂଚାଳିତ ସ୍ୱୀକୃତି ପତ୍ର କିମ୍ବା ରସିଦ ଦିଏ ନାହିଁ।"
                    )}
                  </p>
                </div>
                <div className="space-y-3 text-sm leading-6 text-[#555]">
                  <p>
                    {t(
                      "Indian citizens using their own Indian funds only. No foreign contributions are accepted at present.",
                      "କେବଳ ଭାରତୀୟ ନାଗରିକଙ୍କ ନିଜ ଭାରତୀୟ ଧନରୁ ଦାନ ଗ୍ରହଣ କରାଯାଏ। ବର୍ତ୍ତମାନ ବିଦେଶୀ ଅନୁଦାନ ଗ୍ରହଣ କରାଯାଉ ନାହିଁ।"
                    )}
                  </p>
                  <p>
                    {t(
                      "12AB and 80G applications are pending; approval is not claimed. Donations made now are not eligible for an 80G tax deduction. A Donation Acknowledgement is not an 80G tax receipt.",
                      "12AB ଓ 80G ଆବେଦନ ବିଚାରାଧୀନ; ଅନୁମୋଦନ ଦାବି କରାଯାଉ ନାହିଁ। ବର୍ତ୍ତମାନର ଦାନ 80G କର ରିହାତି ପାଇଁ ଯୋଗ୍ୟ ନୁହେଁ। ଦାନ ସ୍ୱୀକୃତି ପତ୍ର 80G କର ରସିଦ ନୁହେଁ।"
                    )}
                  </p>
                  <p>
                    {t(
                      "We do not accept cash or use agents to collect donations. Never pay into private or personal accounts. Use only the official QR or UPI ID shown here; never share a UPI PIN or OTP by email.",
                      "ଆମେ ନଗଦ ଦାନ ଗ୍ରହଣ କରୁନାହୁଁ ବା ଦାନ ସଂଗ୍ରହ ପାଇଁ ଏଜେଣ୍ଟ ବ୍ୟବହାର କରୁନାହୁଁ। ବ୍ୟକ୍ତିଗତ ଖାତାକୁ ଧନ ପଠାନ୍ତୁ ନାହିଁ। କେବଳ ଏଠାରେ ଥିବା ଅଧିକୃତ QR ବା UPI ID ବ୍ୟବହାର କରନ୍ତୁ; ଇମେଲରେ UPI PIN ବା OTP ପଠାନ୍ତୁ ନାହିଁ।"
                    )}
                  </p>
                  <Link
                    href="/donation-and-refund-policy"
                    className="inline-block font-semibold text-[#76501B] underline underline-offset-4"
                  >
                    {t("Donation and refund policy", "ଦାନ ଓ ରିଫଣ୍ଡ ନୀତି")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="cause-heading"
          className="border-y border-gray-200 bg-white py-9 md:py-12"
        >
          <div className="container max-w-4xl">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A6100]">
              {t("OPTIONAL EMAIL REFERENCE", "ଐଚ୍ଛିକ ଇମେଲ ରେଫରେନ୍ସ")}
            </p>
            <h2
              id="cause-heading"
              className="mb-3 font-serif text-2xl font-bold"
            >
              {t("Tell us your chosen cause", "ଆପଣଙ୍କ ବାଛିଥିବା କାରଣ ଜଣାନ୍ତୁ")}
            </h2>
            <p
              id="cause-explanation"
              className="mb-5 text-sm leading-6 text-[#555]"
            >
              {t(
                "Selecting a cause here alone does not tag or earmark the QR / UPI donation. This optional selection only fills your email draft. Email your transaction reference and chosen cause so we can match the bank credit and record your instructions. Include your chosen cause when sending your reference, so we can record any restriction correctly.",
                "ଏଠାରେ କେବଳ କାରଣ ବାଛିଲେ QR / UPI ଦାନ ସେହି କାରଣ ସହ ଯୋଡ଼ାଯାଏ ନାହିଁ ବା ସଂରକ୍ଷିତ ହୁଏ ନାହିଁ। ଏହି ଐଚ୍ଛିକ ଚୟନ କେବଳ ଇମେଲ ଡ୍ରାଫ୍ଟ ପୂରଣ କରେ। ବ୍ୟାଙ୍କରେ ଜମା ସହ ମେଳ କରି ଆପଣଙ୍କ ନିର୍ଦ୍ଦେଶ ରେକର୍ଡ କରିବା ପାଇଁ ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ଓ ବାଛିଥିବା କାରଣ ଇମେଲ କରନ୍ତୁ। ଆପଣଙ୍କ ରେଫରେନ୍ସ ପଠାଇବା ସମୟରେ ବାଛିଥିବା କାରଣ ଉଲ୍ଲେଖ କରନ୍ତୁ, ଯାହାଦ୍ୱାରା ଆମେ ଦାନ ବ୍ୟବହାର ସମ୍ବନ୍ଧୀୟ ଯେକୌଣସି ସୀମାବଦ୍ଧତା ସଠିକ ଭାବେ ରେକର୍ଡ କରିପାରିବୁ।"
              )}
            </p>
            <div
              role="group"
              aria-labelledby="cause-heading"
              aria-describedby="cause-explanation"
              className="grid gap-3 sm:grid-cols-2"
            >
              {CAUSES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCause(item.id)}
                  aria-pressed={cause === item.id}
                  className={`flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6100] ${cause === item.id ? "border-[#F5A623] bg-[#FFF8E8]" : "border-gray-200 hover:border-[#F5A623]/60"}`}
                >
                  <item.icon
                    size={19}
                    className="mt-0.5 shrink-0 text-[#9A6100]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-semibold">
                      {t(item.label, item.labelOd)}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#666]">
                      {t(item.description, item.descriptionOd)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div
              aria-live="polite"
              className="mt-5 rounded-lg bg-[#FAFAFA] p-4 text-sm leading-6 text-[#555]"
            >
              <p className="mb-2 font-semibold text-[#1A1A1A]">
                {t("Cause for your email:", "ଇମେଲ ପାଇଁ କାରଣ:")}{" "}
                {t(selectedCause.label, selectedCause.labelOd)}
              </p>
              <p>
                {cause === "general"
                  ? t(
                      "Your General Fund donation may be used across any approved Abhiara programme, based on verified need and an approved budget.",
                      "ଆପଣଙ୍କ ସାଧାରଣ ପାଣ୍ଠି ଦାନ ଯାଞ୍ଚ ହୋଇଥିବା ଆବଶ୍ୟକତା ଓ ଅନୁମୋଦିତ ବଜେଟ ଅନୁଯାୟୀ ଯେକୌଣସି ଅନୁମୋଦିତ ଅଭିଆରା କାର୍ଯ୍ୟକ୍ରମରେ ବ୍ୟବହୃତ ହୋଇପାରେ।"
                    )
                  : t(
                      "A cause-specific donation is used only for verified needs and programme costs within that selected cause. It will not be moved to another cause. Email your reference and restriction so we can record it after manual review; this selection alone does not earmark the payment.",
                      "ନିର୍ଦ୍ଦିଷ୍ଟ କାରଣର ଦାନ କେବଳ ବାଛିଥିବା ସେହି କ୍ଷେତ୍ରର ଯାଞ୍ଚ ହୋଇଥିବା ଆବଶ୍ୟକତା ଓ କାର୍ଯ୍ୟକ୍ରମ ଖର୍ଚ୍ଚରେ ବ୍ୟବହୃତ ହୁଏ। ଏହା ଅନ୍ୟ କାରଣକୁ ସ୍ଥାନାନ୍ତର ହେବ ନାହିଁ। ମାନୁଆଲ ସମୀକ୍ଷା ପରେ ରେକର୍ଡ କରିବା ପାଇଁ ରେଫରେନ୍ସ ଓ ଆପଣଙ୍କ ନିର୍ଦ୍ଦେଶ ଇମେଲ କରନ୍ତୁ; କେବଳ ଏହି ଚୟନ ପେମେଣ୍ଟକୁ ସଂରକ୍ଷିତ କରେ ନାହିଁ।"
                    )}
              </p>
            </div>
            <a
              href={referenceMailto}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-5 py-3 text-sm font-bold text-[#1A1A1A] hover:bg-[#E8960E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6100]"
            >
              <Mail size={17} aria-hidden="true" />
              {t(
                "Email transaction reference & cause",
                "ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ଓ କାରଣ ଇମେଲ କରନ୍ତୁ"
              )}
            </a>
            <p className="mt-3 text-xs leading-5 text-[#666]">
              {t(
                "Opens your email app, not a payment window. Fill in your donor name, amount, payment date and UTR / transaction reference before sending. If no email app opens, send these details and your chosen cause to",
                "ଏହା ଆପଣଙ୍କ ଇମେଲ ଆପ ଖୋଲେ, ପେମେଣ୍ଟ ୱିଣ୍ଡୋ ନୁହେଁ। ପଠାଇବା ପୂର୍ବରୁ ଦାତାଙ୍କ ନାମ, ରାଶି, ପେମେଣ୍ଟ ତାରିଖ ଓ UTR / ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ପୂରଣ କରନ୍ତୁ। ଇମେଲ ଆପ ନଖୋଲିଲେ ଏହି ବିବରଣୀ ଓ ବାଛିଥିବା କାରଣ ଏଠାକୁ ପଠାନ୍ତୁ:"
              )}{" "}
              <a
                href={referenceMailto}
                className="break-all underline underline-offset-2"
              >
                {DONATION_PAYMENT.contactEmail}
              </a>
              .
            </p>
            <p className="mt-4 text-xs leading-5 text-[#666]">
              {t(
                "Education donations stay with education. The same rule applies to elder support, medical help, disaster relief and animal welfare.",
                "ଶିକ୍ଷା ପାଇଁ ଦାନ ଶିକ୍ଷାରେ ହିଁ ବ୍ୟବହୃତ ହୁଏ। ବୟସ୍କ ସହାୟତା, ଚିକିତ୍ସା ସହାୟତା, ବିପର୍ଯ୍ୟୟ ସହାୟତା ଓ ପଶୁ କଲ୍ୟାଣ ପାଇଁ ମଧ୍ୟ ସେହି ନିୟମ ଲାଗୁ ହୁଏ।"
              )}
            </p>
          </div>
        </section>

        <section
          aria-label={t("Foundation information", "ଫାଉଣ୍ଡେସନ ବିବରଣୀ")}
          className="py-8"
        >
          <div className="container max-w-3xl">
            <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white">
              <div className="grid grid-cols-2 gap-1 bg-[#F1E9DC] p-1">
                <img
                  src="/illustrations/donate-learning-under-tree.webp"
                  alt={t(
                    "Illustration of children learning with a teacher outdoors",
                    "ଶିକ୍ଷକଙ୍କ ସହ ବାହାରେ ପଢ଼ୁଥିବା ଶିଶୁମାନଙ୍କ କଳ୍ପିତ ଚିତ୍ର"
                  )}
                  className="aspect-[4/3] w-full object-contain"
                  loading="lazy"
                />
                <img
                  src="/illustrations/donate-rural-classroom.webp"
                  alt={t(
                    "Illustration of children studying in a classroom",
                    "ଶ୍ରେଣୀକକ୍ଷରେ ପଢ଼ୁଥିବା ଶିଶୁମାନଙ୍କ କଳ୍ପିତ ଚିତ୍ର"
                  )}
                  className="aspect-[4/3] w-full object-contain"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-3 text-xs leading-5 text-[#666]">
                {t(
                  "AI illustrations of learning, not photographs of Abhiara programme children or evidence of a donation's use.",
                  "ଏଗୁଡ଼ିକ ପାଠପଢ଼ାର AI କଳ୍ପିତ ଚିତ୍ର। ଅଭିଆରା କାର୍ଯ୍ୟକ୍ରମର ଶିଶୁଙ୍କ ଫଟୋ ବା ଦାନ ବ୍ୟବହାରର ପ୍ରମାଣ ନୁହେଁ।"
                )}
              </figcaption>
            </figure>
            <div className="mt-5 grid gap-3 text-xs text-[#555] sm:grid-cols-2">
              <p className="rounded-lg border border-gray-200 bg-white p-4">
                <span className="mb-1 block font-semibold">
                  {t("Section 8 Company", "ସେକ୍ସନ 8 କମ୍ପାନୀ")}
                </span>
                CIN U87300MH2026NPL471397
              </p>
              <p className="rounded-lg border border-gray-200 bg-white p-4">
                <span className="mb-1 block font-semibold">NGO Darpan</span>
                MH/2026/1110513
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
