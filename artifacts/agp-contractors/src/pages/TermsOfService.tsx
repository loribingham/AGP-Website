import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";

export function TermsOfService() {
  useEffect(() => {
    document.title = "Terms of Service | AGP Contractors";
  }, []);

  return (
    <Layout>
      <section className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Terms of Service</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-gray-300 text-lg">Effective Date: January 1, 2025</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-10">

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the AGP Contractors website (the "Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">2. Use of the Site</h2>
              <p>You agree to use this Site only for lawful purposes and in a manner that does not infringe the rights of others. You may not:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Use the Site in any way that violates applicable federal, state, or local laws</li>
                <li>Transmit unsolicited or unauthorized advertising or promotional material</li>
                <li>Attempt to gain unauthorized access to any portion of the Site or its related systems</li>
                <li>Use automated tools to scrape or harvest content from the Site without our written consent</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">3. Informational Purpose Only</h2>
              <p>
                The content on this Site is provided for general informational purposes only. Nothing on this Site constitutes a binding contract, warranty, or guarantee of services. Actual service agreements, scopes of work, and pricing are established through separate written contracts between AGP Contractors and its clients.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">4. Intellectual Property</h2>
              <p>
                All content on this Site — including text, images, logos, graphics, and design elements — is the property of AGP Contractors or its content licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this Site without our prior written permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">5. Disclaimer of Warranties</h2>
              <p>
                This Site is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. AGP Contractors does not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">6. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, AGP Contractors shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use this Site, even if we have been advised of the possibility of such damages.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">7. Third-Party Links</h2>
              <p>
                This Site may contain links to third-party websites for your convenience. AGP Contractors does not endorse, control, or assume responsibility for the content or privacy practices of any third-party sites. Accessing linked sites is done at your own risk.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">8. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of South Carolina, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Greenville County, South Carolina.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">9. Changes to These Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Updated Terms will be posted on this page with a revised effective date. Your continued use of the Site after any changes constitutes your acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#253252] mb-4">10. Contact Us</h2>
              <p>
                If you have questions about these Terms of Service, please contact us:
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
