import React from 'react';

const videoUrl =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'; // Example: Fashion showcase video
const audioUrl =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'; // Example: Store ambience music

const MediaGallery = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        Fashion Media Gallery
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fashion Video Section */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden shadow-md bg-white dark:bg-gray-800">
          <video
            src={videoUrl}
            controls
            className="w-full"
            preload="metadata"
          >
            Your browser does not support the video tag.
          </video>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Brand Lookbook Video
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Watch our latest fashion collection in action. Runway styles, model poses, and signature fabric details.
            </p>
          </div>
        </div>

        {/* Store Ambience Audio Section */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden shadow-md bg-white dark:bg-gray-800">
          <audio
            src={audioUrl}
            controls
            className="w-full"
            preload="metadata"
          >
            Your browser does not support the audio element.
          </audio>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Store Ambience Track
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Relaxing background music for your shopping experience—played in our physical stores and showrooms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaGallery;
