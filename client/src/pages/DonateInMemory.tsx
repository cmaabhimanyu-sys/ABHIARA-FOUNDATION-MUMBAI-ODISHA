/**
 * Abhiara Foundation, Donate in Memory of Someone You Love
 * Memorial context with QR-only donations and manual bank confirmation.
 */
import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Flame, Heart, Mail, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

const HERO_IMG = "/images/hero-dawn.webp";

export default function DonateInMemory() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SEO
        title={t(
          "Donate in Memory, Abhiara Foundation",
          "ସ୍ମୃତିରେ ଦାନ, ଅଭିଆରା ଫାଉଣ୍ଡେସନ୍"
        )}
        description={t(
          "Remember someone you loved by helping a child or an elder through Abhiara Foundation.",
          "ଅଭିଆରା ଫାଉଣ୍ଡେସନ୍‌କୁ ଶ୍ରଦ୍ଧାଞ୍ଜଳି ଦାନ ସହ ଏକ ପ୍ରିୟଜନଙ୍କ ସ୍ମୃତିକୁ ସମ୍ମାନ କରନ୍ତୁ।"
        )}
      />
      <Navbar />

      <main id="main-content">
        <section className="relative pt-28 pb-14 md:pt-32 md:pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#111111]/75" />
          </div>
          <div className="relative z-10 container text-center">
            <Flame size={36} className="text-[#F5A623] mx-auto mb-4" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              {t("Donate in Memory of", "ସ୍ମୃତିରେ ଦାନ କରନ୍ତୁ")}{" "}
              <span className="text-[#F5A623]">
                {t("Someone You Love", "ଆପଣଙ୍କ ପ୍ରିୟଜନଙ୍କ")}
              </span>
            </h1>
            <p className="font-sans text-white/80 max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-6">
              {t(
                "Honouring the memory of a loved one is a beautiful way to keep their spirit alive. Each donation becomes a lasting tribute, spreading kindness, hope, and opportunity in their name.",
                "ଏକ ପ୍ରିୟଜନଙ୍କ ସ୍ମୃତିକୁ ସମ୍ମାନ କରିବା ସେମାନଙ୍କ ଆତ୍ମାକୁ ଜୀବିତ ରଖିବାର ଏକ ସୁନ୍ଦର ଉପାୟ। ପ୍ରତ୍ୟେକ ଦାନ ଏକ ସ୍ଥାୟୀ ଶ୍ରଦ୍ଧାଞ୍ଜଳି ହୋଇଯାଏ।"
              )}
            </p>
            <p className="font-serif italic text-[#F5A623]/80 text-sm max-w-md mx-auto">
              &ldquo;
              {t(
                "Those we love do not go away, they walk beside us every day.",
                "ଯାହାଙ୍କୁ ଆମେ ଭଲ ପାଉ ସେମାନେ ଚାଲିଯାନ୍ତି ନାହିଁ, ସେମାନେ ପ୍ରତିଦିନ ଆମ ପାଖରେ ଚାଲନ୍ତି।"
              )}
              &rdquo;
            </p>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container max-w-3xl">
            <AnimatedSection>
              <div className="bg-white rounded-lg border border-[#F5A623]/20 p-6 md:p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-4">
                  {t("A Tribute Through Kindness", "ଦୟା ମାଧ୍ୟମରେ ଶ୍ରଦ୍ଧାଞ୍ଜଳି")}
                </h2>
                <p className="text-[#555] leading-relaxed mb-6">
                  {t(
                    "Memorial donations use the same official HDFC QR code as other donations. Open the donation page and scan the QR with your payment app. There is no online checkout on this website.",
                    "ସ୍ମୃତିରେ ଦାନ ପାଇଁ ମଧ୍ୟ ଅନ୍ୟ ଦାନ ପରି ସେହି ଅଧିକୃତ HDFC QR କୋଡ ବ୍ୟବହାର କରନ୍ତୁ। ଦାନ ପୃଷ୍ଠା ଖୋଲି ନିଜ ପେମେଣ୍ଟ ଆପ୍‌ରେ QR ସ୍କାନ କରନ୍ତୁ। ଏହି ୱେବସାଇଟରେ ଅନଲାଇନ ଚେକଆଉଟ ନାହିଁ।"
                  )}
                </p>
                <Link
                  href="/donate#donation-qr"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#F5A623] text-[#1A1A1A] font-semibold hover:bg-[#E8960E] transition-colors"
                >
                  {t("Open Donation QR", "ଦାନ QR ଖୋଲନ୍ତୁ")}{" "}
                  <ArrowRight size={18} />
                </Link>

                <div className="border-t border-gray-100 mt-8 pt-6">
                  <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-[#1A1A1A] mb-3">
                    <Mail size={20} className="text-[#F5A623]" />
                    {t(
                      "Share the Memorial Details by Email",
                      "ସ୍ମୃତି ସମ୍ବନ୍ଧୀୟ ବିବରଣୀ ଇମେଲ କରନ୍ତୁ"
                    )}
                  </h3>
                  <p className="text-[#555] leading-relaxed mb-3">
                    {t(
                      "After paying, email your name, donation amount, date, transaction reference, preferred cause and the name of the person you are remembering. You may include a short tribute message. Please share only details you have permission to share.",
                      "ପେମେଣ୍ଟ ପରେ ନିଜ ନାମ, ଦାନ ରାଶି, ତାରିଖ, ଲେଣଦେଣ ରେଫରେନ୍ସ, ପସନ୍ଦର କାରଣ ଓ ଯାହାଙ୍କ ସ୍ମୃତିରେ ଦାନ କରୁଛନ୍ତି ତାଙ୍କ ନାମ ଇମେଲ କରନ୍ତୁ। ଏକ ସଂକ୍ଷିପ୍ତ ଶ୍ରଦ୍ଧାଞ୍ଜଳି ବାର୍ତ୍ତା ମଧ୍ୟ ଦେଇପାରିବେ। କେବଳ ଅନୁମତି ଥିବା ବିବରଣୀ ସେୟାର କରନ୍ତୁ।"
                    )}
                  </p>
                  <a
                    href="mailto:info@abhiarafoundation.org?subject=Memorial%20donation"
                    className="text-[#765000] font-semibold underline break-all"
                  >
                    info@abhiarafoundation.org
                  </a>
                  <p className="text-[#555] leading-relaxed mt-4">
                    {t(
                      "The Foundation must manually verify receipt in its bank records before confirming the donation or providing a Donation Acknowledgement on request. This page does not confirm payment, generate a receipt, or automatically send tribute cards or family notifications.",
                      "ଦାନ ନିଶ୍ଚିତ କରିବା ବା ଅନୁରୋଧରେ ଦାନ ସ୍ୱୀକୃତି ପତ୍ର ଦେବା ପୂର୍ବରୁ ଫାଉଣ୍ଡେସନ ବ୍ୟାଙ୍କ ରେକର୍ଡରେ ରାଶି ପ୍ରାପ୍ତି ନିଜେ ଯାଞ୍ଚ କରିବ। ଏହି ପୃଷ୍ଠା ପେମେଣ୍ଟ ନିଶ୍ଚିତ କରେ ନାହିଁ, ରସିଦ ତିଆରି କରେ ନାହିଁ କିମ୍ବା ସ୍ୱୟଂଚାଳିତ ଭାବେ ଶ୍ରଦ୍ଧାଞ୍ଜଳି କାର୍ଡ ବା ପରିବାରକୁ ବିଜ୍ଞପ୍ତି ପଠାଏ ନାହିଁ।"
                    )}
                  </p>
                </div>

                <div className="mt-6 rounded-md bg-[#FFF8E1] p-4 text-sm text-[#555] leading-relaxed">
                  <Shield size={18} className="text-[#765000] mb-2" />
                  <p>
                    {t(
                      "80G approval is pending. Donations are not currently eligible for an 80G tax deduction. Foreign contributions are not accepted.",
                      "80G ଅନୁମୋଦନ ବିଚାରାଧୀନ। ବର୍ତ୍ତମାନ ଦାନ 80G କର ରିହାତି ପାଇଁ ଯୋଗ୍ୟ ନୁହେଁ। ବିଦେଶୀ ଅନୁଦାନ ଗ୍ରହଣ କରାଯାଏ ନାହିଁ।"
                    )}
                  </p>
                  <Link
                    href="/donation-and-refund-policy"
                    className="inline-block mt-3 text-[#765000] underline"
                  >
                    {t(
                      "Read the Donation and Refund Policy",
                      "ଦାନ ଓ ରିଫଣ୍ଡ ନୀତି ପଢ଼ନ୍ତୁ"
                    )}
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="pb-12">
          <div className="container max-w-3xl text-center">
            <Heart size={24} className="text-[#F5A623] mx-auto mb-3" />
            <Link
              href="/donate-for-occasion"
              className="text-[#765000] underline"
            >
              {t(
                "Celebrate a special occasion with purpose",
                "ଉଦ୍ଦେଶ୍ୟ ସହ ବିଶେଷ ଅବସର ପାଳନ କରନ୍ତୁ"
              )}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
