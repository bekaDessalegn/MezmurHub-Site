export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FFFDD0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#D4AF37] p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#3E2723] mb-6">Privacy Policy</h1>
          <p className="text-sm text-[#3E2723] opacity-70 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-6 text-[#3E2723] leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">1. Introduction</h2>
              <p>
                MezmurHub (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you 
                use our mobile application (&quot;the App&quot;). Please read this privacy policy carefully. If you do 
                not agree with the terms of this privacy policy, please do not access the App.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">2. Information We Collect</h2>
              <h3 className="text-xl font-semibold mb-2 mt-4">2.1 Information You Provide</h3>
              <p>We may collect information that you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Account information (email address, display name) if you create an account</li>
                <li>User preferences and settings</li>
                <li>Favorites and playlists you create</li>
              </ul>

              <h3 className="text-xl font-semibold mb-2 mt-4">2.2 Automatically Collected Information</h3>
              <p>When you use the App, we may automatically collect certain information, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Device information (device type, operating system, unique device identifiers)</li>
                <li>Usage data (songs played, play count, recently played songs)</li>
                <li>App performance and crash reports</li>
                <li>Network information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Provide, maintain, and improve the App and its features</li>
                <li>Personalize your experience and provide content recommendations</li>
                <li>Track song popularity and usage statistics</li>
                <li>Send you push notifications about new songs (with your consent)</li>
                <li>Analyze usage patterns to improve the App</li>
                <li>Detect, prevent, and address technical issues</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">4. Data Storage and Security</h2>
              <p>
                Your information is stored securely using Firebase services, which provide industry-standard security 
                measures. We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p className="mt-2">
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we 
                strive to use commercially acceptable means to protect your information, we cannot guarantee its 
                absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">5. Third-Party Services</h2>
              <p>
                The App uses third-party services that may collect information used to identify you. We use the 
                following third-party services:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li><strong>Firebase:</strong> For authentication, database storage, file storage, and push notifications</li>
                <li><strong>Google Analytics:</strong> For app analytics and usage statistics</li>
              </ul>
              <p className="mt-2">
                These third-party service providers have their own privacy policies addressing how they use such information. 
                We encourage you to review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">6. Push Notifications</h2>
              <p>
                With your permission, we may send you push notifications to inform you about new songs, updates, or 
                other relevant information. You can opt out of receiving push notifications by adjusting your device 
                settings or app preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">7. Children&apos;s Privacy</h2>
              <p>
                The App is not intended for children under the age of 13. We do not knowingly collect personal 
                information from children under 13. If you are a parent or guardian and believe your child has 
                provided us with personal information, please contact us so we can delete such information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">8. Your Rights</h2>
              <p>Depending on your location, you may have certain rights regarding your personal information, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>The right to access your personal information</li>
                <li>The right to correct inaccurate information</li>
                <li>The right to delete your personal information</li>
                <li>The right to object to processing of your personal information</li>
                <li>The right to data portability</li>
              </ul>
              <p className="mt-2">
                To exercise these rights, you can manage your account settings within the App or delete your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">9. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to provide you with the App and fulfill 
                the purposes outlined in this Privacy Policy, unless a longer retention period is required or 
                permitted by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">10. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
                the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. You are advised 
                to review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">11. Consent</h2>
              <p>
                By using the App, you consent to our Privacy Policy and agree to its terms. If you do not agree 
                with this policy, please do not use the App.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

