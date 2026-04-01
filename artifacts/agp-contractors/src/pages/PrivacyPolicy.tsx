import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";

export function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | AGP Contractors";
  }, []);

  return (
    <Layout>
      <section className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Privacy Policy</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-gray-300 text-lg">Effective Date: January 1, 2025</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-10">

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">1. Introduction</h2>
              <p>
                AGP Contractors ("Company," "we," "us," or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or contact us about our services.
              </p>
              <p>
                Please read this policy carefully. If you do not agree with its terms, please discontinue use of our site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">2. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Contact Information:</strong> Name, email address, phone number, and company name provided when you submit a contact or bid request form.</li>
                <li><strong>Project Information:</strong> Details about your construction project, building location, and service needs.</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent on the site, browser type, and IP address collected automatically through standard web server logs or analytics tools.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Respond to inquiries and provide project estimates</li>
                <li>Communicate about active or prospective projects</li>
                <li>Improve our website content and user experience</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p className="mt-4">
                We do not sell, rent, or trade your personal information to third parties for marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">4. Cookies & Tracking Technologies</h2>
              <p>
                Our website may use cookies or similar tracking technologies to improve functionality and analyze site traffic. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some portions of our site may not function properly without cookies.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">5. Third-Party Services</h2>
              <p>
                We may use third-party services such as form submission platforms (e.g., Formspree) and analytics providers. These services have their own privacy policies and we encourage you to review them. We are not responsible for the privacy practices of third-party providers.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">6. Data Security</h2>
              <p>
                We implement reasonable administrative and technical security measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">7. Children's Privacy</h2>
              <p>
                Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us so we can promptly delete it.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">8. Changes to This Policy</h2>
              <p>
                We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated effective date. Your continued use of the website following any changes constitutes acceptance of the revised policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">9. Contact Us</h2>
              <p>
                If you have questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="mt-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="font-semibold text-[#253252]">AGP Contractors</p>
                <p>3620 Pelham Rd., Suite 5-302</p>
                <p>Greenville, SC 29615</p>
                <p className="mt-2">
                  <a href="mailto:agp@agpcontractors.com" className="text-primary hover:underline">agp@agpcontractors.com</a>
                </p>
                <p>
                  <a href="tel:864-625-3788" className="text-primary hover:underline">864-625-3788</a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
