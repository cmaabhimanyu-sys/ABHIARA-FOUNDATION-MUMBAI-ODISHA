/**
 * Abhiara Foundation, Donate for a Birthday / Special Occasion
 * Celebrate with purpose through QR-only donations and manual bank confirmation.
 */
import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Gift, Heart, Mail, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

const HERO_IMG = "/images/education-outdoor-session.jpeg";

export default function DonateForOccasion() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SEO
        title={t(
          "Donate for a Special Occasion, Abhiara Foundation",
          "ବିଶେଷ ଅବସର ପାଇଁ ଦାନ, ଅଭିଆରା ଫାଉଣ୍ଡେସନ୍"
        )}
        description={t(
          "Celebrate birthdays, anniversaries, and special days with a donation to Abhiara Foundation.",
          "ଅଭିଆରା ଫାଉଣ୍ଡେସନ୍‌କୁ ଅର୍ଥପୂର୍ଣ୍ଣ ଦାନ ସହ ଜନ୍ମଦିନ, ବାର୍ଷିକୀ ଓ ମାଇଲଖୁଣ୍ଟ ଉତ୍ସବ ପାଳନ କରନ୍ତୁ।"
        )}
      />
      <Navbar />

      <main id="main-content">
        <section className="relative pt-28 pb-12 md:pt-32 md:pb-14 overflow-hidden">
          <div className="absolute inset-0">
            <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#111111]/75" />
          </div>
          <div className="relative z-10 container text-center">
            <Gift size={40} className="text-[#F5A623] mx-auto mb-4" />
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-3">
              {t("Celebrate With Purpose", "ଉଦ୍ଦେଶ୍ୟ ସହ ଉତ୍ସବ ପାଳନ କରନ୍ତୁ")}
            </h1>
            <p className="font-sans text-white/80 text-lg max-w-xl mx-auto leading-relaxed">
              {t(
                "Every milestone—be it a birthday, anniversary, promotion, or festival—carries a joy that's meant to be shared. Gift a child's education. Gift an elder's dignity.",
                "ପ୍ରତ୍ୟେକ ମାଇଲଖୁଣ୍ଟ—ଜନ୍ମଦିନ, ବାର୍ଷିକୀ, ପଦୋନ୍ନତି, କିମ୍ବା ପର୍ବ—ଏକ ଆନନ୍ଦ ବହନ କରେ ଯାହା ଅଂଶୀଦାର ହେବା ପାଇଁ ଅର୍ଥପୂର୍ଣ୍ଣ।"
              )}
            </p>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container max-w-3xl">
            <AnimatedSection>
              <div className="bg-white rounded-lg border border-[#F5A623]/20 p-6 md:p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-4">
                  {t(
                    "Make Your Special Day Meaningful",
                    "ଆପଣଙ୍କ ବିଶେଷ ଦିନକୁ ଅର୍ଥପୂର୍ଣ୍ଣ କରନ୍ତୁ"
                  )}
                </h2>
                <p className="text-[#555] leading-relaxed mb-6">
                  {t(
                    "For a birthday, anniversary, wedding, festival, graduation or other achievement, donate using the official HDFC QR code on our donation page. Scan it with your payment app. There is no online checkout on this website.",
                    "ଜନ୍ମଦିନ, ବାର୍ଷିକୀ, ବିବାହ, ପର୍ବ, ସ୍ନାତକ ବା ଅନ୍ୟ ସଫଳତା ପାଇଁ ଆମ ଦାନ ପୃଷ୍ଠାରେ ଥିବା ଅଧିକୃତ HDFC QR କୋଡ ବ୍ୟବହାର କରନ୍ତୁ। ନିଜ ପେମେଣ୍ଟ ଆପ୍‌ରେ ଏହାକୁ ସ୍କାନ କରନ୍ତୁ। ଏହି ୱେବସାଇଟରେ ଅନଲାଇନ ଚେକଆଉଟ ନାହିଁ।"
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
                      "Tell Us About the Occasion",
                      "ଅବସର ବିଷୟରେ ଆମକୁ ଜଣାନ୍ତୁ"
                    )}
                  </h3>
                  <p className="text-[#555] leading-relaxed mb-3">
                    {t(
                      "After paying, email your name, donation amount, date, transaction reference, preferred cause and the occasion. If you wish, include the celebrant's name, occasion date and a short wishing message. Share another person's details only with their permission.",
                      "ପେମେଣ୍ଟ ପରେ ନିଜ ନାମ, ଦାନ ରାଶି, ତାରିଖ, ଲେଣଦେଣ ରେଫରେନ୍ସ, ପସନ୍ଦର କାରଣ ଓ ଅବସର ବିଷୟରେ ଇମେଲ କରନ୍ତୁ। ଚାହିଁଲେ ଉତ୍ସବକାରୀଙ୍କ ନାମ, ଅବସର ତାରିଖ ଓ ଏକ ସଂକ୍ଷିପ୍ତ ଶୁଭେଚ୍ଛା ବାର୍ତ୍ତା ଦିଅନ୍ତୁ। ଅନ୍ୟ ବ୍ୟକ୍ତିଙ୍କ ବିବରଣୀ କେବଳ ତାଙ୍କ ଅନୁମତିରେ ସେୟାର କରନ୍ତୁ।"
                    )}
                  </p>
                  <a
                    href="mailto:info@abhiarafoundation.org?subject=Occasion%20donation"
                    className="text-[#765000] font-semibold underline break-all"
                  >
                    info@abhiarafoundation.org
                  </a>
                  <p className="text-[#555] leading-relaxed mt-4">
                    {t(
                      "The Foundation must manually verify receipt in its bank records before confirming the donation or providing a Donation Acknowledgement on request. This page does not confirm payment, generate a receipt, send an e-card, publish a tribute or schedule a reminder automatically.",
                      "ଦାନ ନିଶ୍ଚିତ କରିବା ବା ଅନୁରୋଧରେ ଦାନ ସ୍ୱୀକୃତି ପତ୍ର ଦେବା ପୂର୍ବରୁ ଫାଉଣ୍ଡେସନ ବ୍ୟାଙ୍କ ରେକର୍ଡରେ ରାଶି ପ୍ରାପ୍ତି ନିଜେ ଯାଞ୍ଚ କରିବ। ଏହି ପୃଷ୍ଠା ସ୍ୱୟଂଚାଳିତ ଭାବେ ପେମେଣ୍ଟ ନିଶ୍ଚିତ କରେ ନାହିଁ, ରସିଦ ତିଆରି କରେ ନାହିଁ, ଇ-କାର୍ଡ ପଠାଏ ନାହିଁ, ଶ୍ରଦ୍ଧାଞ୍ଜଳି ପ୍ରକାଶ କରେ ନାହିଁ କିମ୍ବା ସ୍ମାରକ ନିର୍ଦ୍ଧାରଣ କରେ ନାହିଁ।"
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
            <Link href="/donate-in-memory" className="text-[#765000] underline">
              {t(
                "Honour a loved one's memory",
                "ଏକ ପ୍ରିୟଜନଙ୍କ ସ୍ମୃତିକୁ ସମ୍ମାନ କରନ୍ତୁ"
              )}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
