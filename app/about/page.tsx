export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFDD0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#D4AF37] p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#3E2723] mb-6">About MezmurHub</h1>

          <div className="space-y-6 text-[#3E2723] leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">What is MezmurHub?</h2>
              <p>
                MezmurHub is a mobile application dedicated to preserving and sharing Ethiopian Orthodox Mezmur songs. 
                Our mission is to make traditional Ethiopian Orthodox hymns accessible to everyone, anywhere, anytime.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Features</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Extensive Song Library:</strong> Browse through a curated collection of Ethiopian Orthodox Mezmur songs</li>
                <li><strong>Rich Lyrics:</strong> View beautifully formatted lyrics with support for verses, choruses, and formatting</li>
                <li><strong>Audio Playback:</strong> Listen to high-quality audio recordings of Mezmur songs</li>
                <li><strong>Categories:</strong> Organize songs by categories for easy discovery</li>
                <li><strong>Background Playback:</strong> Continue listening even when the app is in the background</li>
                <li><strong>System Controls:</strong> Control playback from your device&apos;s notification panel and lock screen</li>
                <li><strong>Auto-play:</strong> Automatically play the next song based on popularity</li>
                <li><strong>Playback History:</strong> Keep track of recently played songs</li>
                <li><strong>Favorites:</strong> Save your favorite songs for quick access</li>
                <li><strong>Search:</strong> Quickly find songs by title or category</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Platforms</h2>
              <p>
                MezmurHub is available for both iOS and Android devices. The app is designed to work seamlessly 
                across different screen sizes and provides a consistent experience on all platforms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Our Mission</h2>
              <p>
                We are committed to preserving the rich tradition of Ethiopian Orthodox Mezmur music and making 
                it accessible to the global Ethiopian Orthodox community. Through modern technology, we aim to 
                bridge the gap between tradition and innovation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Content</h2>
              <p>
                All songs and content in MezmurHub are carefully curated and maintained. The app provides a 
                platform for Ethiopian Orthodox Mezmur songs, ensuring that this important cultural and 
                spiritual heritage is preserved for future generations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#D4AF37] mb-3">Updates</h2>
              <p>
                MezmurHub is regularly updated with new songs, features, and improvements. Users receive 
                notifications when new content is added to keep them informed about the latest additions 
                to the library.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

