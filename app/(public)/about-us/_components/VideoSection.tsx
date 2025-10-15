"use client";
import { videoFeatures } from "@/services/Constants";
import { Play } from "lucide-react";
import { useState } from "react";

// ============ VIDEO SECTION COMPONENT ============
const VideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [randomVideo] = useState(() => {
    const videos = [
      "https://www.w3schools.com/html/mov_bbb.mp4",
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    ];
    return videos[Math.floor(Math.random() * videos.length)];
  });

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          {/* Video or Placeholder */}
          <div className="relative h-[400px] md:h-[500px] bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 flex items-center justify-center">
            {/* Video Display */}
            {isPlaying ? (
              <video
                src={randomVideo}
                autoPlay
                controls
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 bg-teal-400 rounded-full blur-3xl"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-300 rounded-full blur-3xl"></div>
                </div>

                {/* Play Button */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="relative z-10 group"
                >
                  <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-600">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                  <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                </button>

                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-32">
                  <h2 className="text-3xl md:text-5xl font-bold text-white text-center px-4 mb-2">
                    Good Life Begins With
                  </h2>
                  <h2 className="text-3xl md:text-5xl font-bold text-white text-center px-4">
                    A Good Company
                  </h2>
                </div>
              </>
            )}
          </div>

          {/* Feature Pills (Hidden on Mobile) */}
          <div className="hidden md:block absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
              {videoFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-white">
                      {feature.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                        {feature.title}
                      </h3>
                      <p className="text-emerald-300 text-xs group-hover:underline">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
