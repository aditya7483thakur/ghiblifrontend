"use client";
import React, { useState } from "react";
import { Sparkles, Palette, Zap, Users, Brain } from "lucide-react";
import Image from "next/image";
import ImageUploader from "../components/ImageUploader";

export default function GhibliArtLanding() {
  const [activeTab, setActiveTab] = useState("quality");

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-gray-900">GhibliGen</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-amber-600 transition"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-amber-600 transition"
            >
              About
            </a>
            <a
              href="#features"
              className="text-gray-700 hover:text-amber-600 transition"
            >
              Features
            </a>
            <a
              href="#technology"
              className="text-gray-700 hover:text-amber-600 transition"
            >
              Technology
            </a>
          </nav>
          <button className="bg-amber-400 text-white border-2 border-black px-6 py-2 rounded hover:bg-amber-700 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-amber-400 text-black py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Personalized Ghibli-Style Art Generation
            </h1>
            <p className="text-xl mb-8 text-black">
              Transform your photos into stunning Studio Ghibli-inspired artwork
              using advanced Conditional Generative Adversarial Networks
              (cGANs).
            </p>
            <button className="bg-white text-amber-500 border-2 border-black px-8 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition">
              Start Creating
            </button>
          </div>
          <div className=" rounded-lg   flex items-center justify-center h-96">
            <div className="relative w-full h-96 text-center text-gray-400">
              <Image
                src="/hero3.webp"
                alt="Hero Image"
                fill
                className="object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            How It Works
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our simple three-step process transforms your images into beautiful
            Ghibli-style artwork
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Upload Your Image
              </h3>
              <p className="text-gray-600">
                Select and upload any photo you want to transform into
                Ghibli-style art
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                AI Processing
              </h3>
              <p className="text-gray-600">
                Our cGAN model analyzes and transforms your image with Studio
                Ghibli aesthetics
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Download Result
              </h3>
              <p className="text-gray-600">
                Receive your personalized Ghibli-style artwork ready to share
                and enjoy
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <button className="bg-amber-400 text-white border-2 border-black  px-8 py-3 rounded font-semibold hover:bg-amber-700 transition">
              Try It Now
            </button>
          </div>
        </div>
      </section>

      <ImageUploader></ImageUploader>

      {/* About Project */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-amber-100 rounded-lg p-8 h-96 flex items-center justify-center">
            <div className="text-center text-amber-600">
              <Palette className="w-32 h-32 mx-auto mb-4" />
              <p className="text-lg">Project Visualization</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              About Our Project
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              GhibliGen is a minor project developed to explore the capabilities
              of Conditional Generative Adversarial Networks (cGANs) in artistic
              style transfer. Unlike traditional GANs, our approach uses
              conditional inputs to generate more controlled and personalized
              outputs.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              The project aims to recreate the distinctive visual style of
              Studio Ghibli films, known for their hand-drawn aesthetics,
              vibrant colors, and dreamlike quality. By leveraging deep learning
              techniques, we enable users to transform ordinary photographs into
              artwork that captures the essence of Ghibli animation.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This project demonstrates the practical application of advanced
              machine learning concepts in creative domains, bridging the gap
              between artificial intelligence and artistic expression.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Key Features</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Discover what makes our Ghibli art generator unique and powerful
          </p>

          {/* Priority Tabs */}
          <div className="bg-white rounded-lg p-8 mb-8">
            <div className="flex flex-wrap gap-4 mb-6">
              <button
                onClick={() => setActiveTab("quality")}
                className={`px-6 py-3 rounded font-semibold transition ${
                  activeTab === "quality"
                    ? "bg-amber-400 text-white border-2 border-black "
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                High Quality Output
              </button>
              <button
                onClick={() => setActiveTab("personalization")}
                className={`px-6 py-3 rounded font-semibold transition ${
                  activeTab === "personalization"
                    ? "bg-amber-400 text-white border-2 border-black"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Personalization
              </button>
              <button
                onClick={() => setActiveTab("speed")}
                className={`px-6 py-3 rounded font-semibold transition ${
                  activeTab === "speed"
                    ? "bg-amber-400 text-white border-2 border-black"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Fast Processing
              </button>
            </div>

            <div className="text-gray-700">
              {activeTab === "quality" && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">
                    High Quality Output
                  </h3>
                  <p className="mb-4">
                    Our cGAN architecture produces high-resolution artwork that
                    maintains the intricate details and characteristic style of
                    Studio Ghibli animations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Preserves fine details and textures from original images
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>Authentic Ghibli color palette and aesthetic</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>Sharp, clean outputs suitable for printing</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === "personalization" && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Personalization</h3>
                  <p className="mb-4">
                    Unlike standard GANs, our conditional approach allows for
                    greater control over the artistic transformation process.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Tailored outputs based on input image characteristics
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Maintains subject identity while applying style transfer
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Consistent results across multiple generations
                      </span>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === "speed" && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Fast Processing</h3>
                  <p className="mb-4">
                    Optimized model architecture ensures quick generation times
                    without compromising quality.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Average processing time under 5 seconds per image
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>
                        Efficient GPU utilization for batch processing
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">✓</span>
                      <span>Real-time preview capabilities</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white text-gray-900 p-6 rounded-lg">
              <Zap className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
              <p className="text-gray-600">
                Simple interface designed for users of all technical levels
              </p>
            </div>

            <div className="bg-white text-gray-900 p-6 rounded-lg">
              <Users className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Batch Processing</h3>
              <p className="text-gray-600">
                Process multiple images simultaneously for efficiency
              </p>
            </div>

            <div className="bg-white text-gray-900 p-6 rounded-lg">
              <Palette className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Style Preservation</h3>
              <p className="text-gray-600">
                Maintains the iconic visual elements of Ghibli aesthetics
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Technology Behind GhibliGen
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Understanding the advanced machine learning techniques powering our
            art generator
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Conditional GANs (cGANs)
              </h3>
              <p className="text-gray-600 mb-4">
                Our project utilizes Conditional Generative Adversarial
                Networks, an advanced variant of traditional GANs. The key
                difference is the addition of conditional information to both
                the generator and discriminator networks.
              </p>
              <p className="text-gray-600">
                This conditioning allows the model to generate outputs based on
                specific input constraints, resulting in more controlled and
                predictable artistic transformations compared to standard GAN
                architectures.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                MinMax Algorithm
              </h3>
              <p className="text-gray-600 mb-4">
                The training process employs the minimax optimization algorithm,
                where the generator and discriminator engage in a two-player
                game. The generator aims to create realistic Ghibli-style
                images, while the discriminator tries to distinguish between
                real and generated artwork.
              </p>
              <p className="text-gray-600">
                This adversarial training approach leads to progressively better
                results as both networks improve through competition.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              Why cGANs Over Traditional GANs?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  Better Control
                </h4>
                <p className="text-gray-600">
                  Conditional inputs provide precise control over the style
                  transfer process, ensuring consistent and predictable outputs.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  Improved Quality
                </h4>
                <p className="text-gray-600">
                  Guided generation process reduces artifacts and produces
                  higher quality artistic transformations.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  Faster Convergence
                </h4>
                <p className="text-gray-600">
                  Conditional architecture typically requires fewer training
                  iterations to achieve optimal results.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  Versatility
                </h4>
                <p className="text-gray-600">
                  Can be extended to support multiple style variations and
                  customization options in future iterations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Ready to Create Your Ghibli Art?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Transform your photos into stunning Studio Ghibli-inspired artwork
            in seconds
          </p>
          <button className="bg-amber-400 text-white border-2 border-black px-10 py-4 rounded text-lg font-semibold hover:bg-amber-700 transition">
            Start Creating Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-amber-600" />
                <span className="text-xl font-bold">GhibliGen</span>
              </div>
              <p className="text-gray-400">
                A minor project exploring the creative potential of Conditional
                GANs in artistic style transfer.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#home" className="hover:text-amber-600 transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-amber-600 transition">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="hover:text-amber-600 transition"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#technology"
                    className="hover:text-amber-600 transition"
                  >
                    Technology
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Project Info</h4>
              <p className="text-gray-400 mb-2">College Minor Project</p>
              <p className="text-gray-400">Academic Year 2024-2025</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 GhibliGen. Created for educational purposes.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
