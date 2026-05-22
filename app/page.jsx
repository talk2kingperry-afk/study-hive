import { Theme } from "@/components/Theme";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <main className="min-h-dvh bg-[url('/bg2.jpg')] bg-center bg-cover bg-no-repeat bg-fixed">
      {/* Hero Section */}
      <section className="min-h-dvh bg-black/75 flex flex-col items-center justify-center px-6">
        <div className="text-white lg:w-2/3 mx-auto flex flex-col items-center justify-center gap-8 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            Elevate Your Learning at <span style={{ color: Theme.primaryGreen }}>Study Hive</span>
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl leading-relaxed">
            The modern hub where students collaborate, share high-quality notes, 
            and unlock smarter study habits together.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 mt-4">
            <Link 
              href={"/signup"} 
              style={{ backgroundColor: Theme.primaryGreen }} 
              className="text-xl font-bold px-10 py-4 rounded-full hover:scale-105 transition-transform text-black"
            >
              Get Started for Free
            </Link>
            <Link 
              href={"/tips"} 
              className="text-xl font-semibold px-10 py-4 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all"
            >
              Explore Tips
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">How Study Hive Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div style={{ backgroundColor: Theme.primaryGreen }} className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-6 shadow-lg">1</div>
              <h3 className="text-2xl font-bold mb-3">Join the Colony</h3>
              <p className="text-gray-600">Create your profile and select your subjects of interest to customize your feed.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div style={{ backgroundColor: Theme.primaryGreen }} className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-6 shadow-lg">2</div>
              <h3 className="text-2xl font-bold mb-3">Share & Discover</h3>
              <p className="text-gray-600">Upload your best study notes or find expert resources shared by top students worldwide.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div style={{ backgroundColor: Theme.primaryGreen }} className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-6 shadow-lg">3</div>
              <h3 className="text-2xl font-bold mb-3">Ace Your Exams</h3>
              <p className="text-gray-600">Use collaborative tools and shared tips to master your curriculum in record time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tips / Benefits Section */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-black mb-6 leading-tight">
                Stop Studying Harder. <br/>
                <span style={{ color: Theme.secondaryGreen }}>Start Studying Smarter.</span>
              </h2>
              <ul className="space-y-4">
                {["Curated peer-reviewed notes", "Active recall & Pomodoro tips", "Subject-specific study groups"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium">
                    <span style={{ color: Theme.primaryGreen }} className="text-xl">✓</span> {item}
                  </li>
                ))}
              </ul>
              <button 
                style={{ backgroundColor: Theme.secondaryGreen }} 
                className="mt-8 px-8 py-3 rounded-lg text-white font-bold shadow-md hover:opacity-90 transition-opacity"
              >
                Learn More About Our Features
              </button>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4" style={{ borderColor: Theme.primaryGreen }}>
                <p className="font-bold text-gray-800 italic">"The resource library here saved my Finals week!"</p>
                <p className="text-sm mt-2 text-gray-500">- Sarah, Med Student</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 mt-8" style={{ borderColor: Theme.secondaryGreen }}>
                <p className="font-bold text-gray-800 italic">"Collaborating with others makes revision feel like a team sport."</p>
                <p className="text-sm mt-2 text-gray-500">- James, Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer Section */}
      <section style={{ backgroundColor: Theme.primaryGreen }} className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-6">Ready to join the hive?</h2>
        <p className="text-lg mb-8 opacity-90 max-w-xl mx-auto">Join thousands of students who are already sharing resources and improving their grades.</p>
        <Link 
          href="/signup" 
          className="bg-black text-white px-12 py-4 rounded-full text-xl font-bold hover:bg-zinc-800 transition-colors inline-block"
        >
          Create Your Free Account
        </Link>
      </section>
    </main>
  );
}