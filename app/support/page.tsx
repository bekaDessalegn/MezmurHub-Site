export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#FFFDD0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#D4AF37] p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#3E2723] mb-6">Support</h1>

          <div className="space-y-6 text-[#3E2723] leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Getting Help</h2>
              <p>
                We&apos;re here to help you get the most out of MezmurHub. If you have questions, 
                encounter issues, or need assistance, please review the information below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Frequently Asked Questions</h2>
              
              <div className="space-y-4 mt-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">How do I play a song?</h3>
                  <p>
                    Simply tap on any song from the home screen or search results. The audio player 
                    will open, and you can control playback using the play/pause, previous, and next buttons.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">Can I listen to songs offline?</h3>
                  <p>
                    Songs are streamed from our servers. For the best experience, please ensure you 
                    have an active internet connection while using the app.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">How do I search for songs?</h3>
                  <p>
                    Use the search icon in the top right corner of the home screen. You can search 
                    by song title or browse songs by category.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">The app shows a blank screen. What should I do?</h3>
                  <p>
                    If you see a blank screen when opening the app, please try the following:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                    <li>Check your internet connection</li>
                    <li>Close the app completely and reopen it</li>
                    <li>Restart your device</li>
                    <li>Update the app to the latest version</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">How do I get notified about new songs?</h3>
                  <p>
                    Make sure push notifications are enabled for MezmurHub in your device settings. 
                    You&apos;ll receive notifications when new songs are added to the library.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">Can I control playback from the lock screen?</h3>
                  <p>
                    Yes! MezmurHub supports system media controls. You can play, pause, skip tracks, 
                    and control volume directly from your device&apos;s lock screen or notification panel.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Troubleshooting</h2>
              
              <div className="space-y-4 mt-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Audio not playing</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Check your device volume settings</li>
                    <li>Ensure your device is not in silent mode</li>
                    <li>Verify your internet connection is stable</li>
                    <li>Try closing and reopening the app</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">Songs not loading</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Check your internet connection</li>
                    <li>Pull down on the home screen to refresh</li>
                    <li>Restart the app</li>
                    <li>Update to the latest version of the app</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">App crashes or freezes</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Close the app completely and reopen it</li>
                    <li>Restart your device</li>
                    <li>Update to the latest version of the app</li>
                    <li>Check if your device has enough storage space</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">System Requirements</h2>
              <p>
                MezmurHub requires:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>iOS 13.0 or later for iPhone and iPad</li>
                <li>Android 5.0 (API level 21) or later</li>
                <li>Active internet connection</li>
                <li>Sufficient storage space for app installation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Reporting Issues</h2>
              <p>
                If you encounter a bug or issue that isn&apos;t resolved by the troubleshooting steps above, 
                please note the following information when reporting:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Your device model and operating system version</li>
                <li>The version of MezmurHub you&apos;re using</li>
                <li>Steps to reproduce the issue</li>
                <li>Any error messages you see</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Additional Resources</h2>
              <p>
                For more information about MezmurHub, please visit:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li><a href="/about" className="text-[#D4AF37] hover:underline">About the App</a></li>
                <li><a href="/terms" className="text-[#D4AF37] hover:underline">Terms & Conditions</a></li>
                <li><a href="/privacy" className="text-[#D4AF37] hover:underline">Privacy Policy</a></li>
              </ul>
            </section>

            <section className="bg-[#FFF8DC] p-6 rounded-lg border border-[#D4AF37]">
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Need More Help?</h2>
              <p>
                We continuously work to improve MezmurHub and appreciate your feedback. For the best 
                experience, please ensure you&apos;re using the latest version of the app and have a 
                stable internet connection.
              </p>
              <p className="mt-4">
                Thank you for using MezmurHub!
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
