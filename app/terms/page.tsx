export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FFFDD0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#D4AF37] p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#3E2723] mb-6">Terms and Conditions</h1>
          <p className="text-sm text-[#3E2723] opacity-70 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-6 text-[#3E2723] leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using MezmurHub (&quot;the App&quot;), you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to these Terms and Conditions, please do not use the App.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of MezmurHub for personal, non-commercial 
                transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained in the App</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">3. Content</h2>
              <p>
                All content, including but not limited to songs, lyrics, images, and audio files, provided in MezmurHub 
                is for personal, non-commercial use only. The content is protected by copyright and other intellectual 
                property laws. You may not reproduce, distribute, modify, create derivative works of, publicly display, 
                publicly perform, republish, download, store, or transmit any of the material on our App without prior 
                written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">4. User Accounts</h2>
              <p>
                Some features of the App may require you to create an account. You are responsible for maintaining 
                the confidentiality of your account credentials and for all activities that occur under your account. 
                You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">5. Prohibited Uses</h2>
              <p>You may not use the App:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>In any way that violates any applicable national or international law or regulation</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material</li>
                <li>To impersonate or attempt to impersonate the company, a company employee, another user, or any other person or entity</li>
                <li>In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful</li>
                <li>To engage in any other conduct that restricts or inhibits anyone&apos;s use or enjoyment of the App</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">6. Disclaimer</h2>
              <p>
                The materials on MezmurHub are provided on an &apos;as is&apos; basis. MezmurHub makes no warranties, 
                expressed or implied, and hereby disclaims and negates all other warranties including without limitation, 
                implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement 
                of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">7. Limitations</h2>
              <p>
                In no event shall MezmurHub or its suppliers be liable for any damages (including, without limitation, 
                damages for loss of data or profit, or due to business interruption) arising out of the use or inability 
                to use the materials on MezmurHub, even if MezmurHub or a MezmurHub authorized representative has been 
                notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">8. Accuracy of Materials</h2>
              <p>
                The materials appearing on MezmurHub could include technical, typographical, or photographic errors. 
                MezmurHub does not warrant that any of the materials on its App are accurate, complete, or current. 
                MezmurHub may make changes to the materials contained on its App at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">9. Links</h2>
              <p>
                MezmurHub has not reviewed all of the sites linked to its App and is not responsible for the contents 
                of any such linked site. The inclusion of any link does not imply endorsement by MezmurHub of the site. 
                Use of any such linked website is at the user&apos;s own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">10. Modifications</h2>
              <p>
                MezmurHub may revise these terms of service for its App at any time without notice. By using this App 
                you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">11. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with applicable laws. Any disputes 
                relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of the 
                applicable jurisdiction.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

