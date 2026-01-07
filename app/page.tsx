import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDD0]">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#3E2723] mb-4">
            MezmurHub
          </h1>
          <p className="text-2xl text-[#3E2723] opacity-80 mb-2">
            Ethiopian Orthodox Mezmur
          </p>
          <p className="text-lg text-[#3E2723] opacity-70 mt-4 max-w-2xl mx-auto">
            Your gateway to traditional Ethiopian Orthodox hymns. Listen, discover, and connect with centuries of spiritual music.
          </p>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-[#D4AF37]">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-semibold text-[#3E2723] mb-2">Rich Collection</h3>
            <p className="text-[#3E2723] opacity-80">
              Access a vast library of Ethiopian Orthodox Mezmur songs with beautiful lyrics and audio playback.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-[#D4AF37]">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-[#3E2723] mb-2">Mobile App</h3>
            <p className="text-[#3E2723] opacity-80">
              Download our mobile app for iOS and Android to enjoy Mezmur songs on the go with offline capabilities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-[#D4AF37]">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold text-[#3E2723] mb-2">Modern Experience</h3>
            <p className="text-[#3E2723] opacity-80">
              Enjoy a Spotify-like audio player experience with background playback and system media controls.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white p-8 rounded-lg shadow-md border-2 border-[#D4AF37]">
          <h2 className="text-2xl font-bold text-[#3E2723] mb-4 text-center">Quick Links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[#D4AF37] text-[#3E2723] font-semibold rounded-lg hover:bg-[#C9A030] transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/support"
              className="px-6 py-3 bg-[#D4AF37] text-[#3E2723] font-semibold rounded-lg hover:bg-[#C9A030] transition-colors"
            >
              Support
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 bg-[#D4AF37] text-[#3E2723] font-semibold rounded-lg hover:bg-[#C9A030] transition-colors"
            >
              About the App
            </Link>
            <Link
              href="/terms"
              className="px-6 py-3 bg-[#D4AF37] text-[#3E2723] font-semibold rounded-lg hover:bg-[#C9A030] transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="px-6 py-3 bg-[#D4AF37] text-[#3E2723] font-semibold rounded-lg hover:bg-[#C9A030] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3E2723] text-[#FFFDD0] py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm opacity-80">
            © {new Date().getFullYear()} MezmurHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
