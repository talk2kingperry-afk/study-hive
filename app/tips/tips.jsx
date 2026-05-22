"use client"

import React from "react";
import { Theme } from "@/components/Theme"; // Assuming this contains your primaryGreen/secondaryGreen
import Image from "next/image";
import Link from "next/link";
import { FiTrash2 } from "react-icons/fi";
import { collection, deleteDoc, getDocs, doc } from "firebase/firestore";
import { db } from '@/config/firebase';


const StudyHiveResources = ({session}) => {

    const [initialTips, setInitialTips] = useState([])

    const handleFetch = async () => {
        const ideas = []
        try {
            const querySnapshot = await getDocs(collection(db, "study-tips"));
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                // console.log(doc.id, " => ", doc.data());
                const data = {
                    postId: doc.id,
                    ...doc.data()
                }
                // console.log(data);

                ideas.push(data)
                // console.log(ideas);                
            });
            setInitialTips(ideas)
            // console.log(initialTips);
            
        } catch (error) {
            console.error("An error occurred", error)
            alert("Something went wrong")
        }
    }

    useEffect(()=>{
        handleFetch()
    }, [initialTips])

        const handleDelete = async (id) => {
      try {
        if (confirm("Are you sure you want to delete this tip?")) {
            await deleteDoc(doc(db, "study-tips", id));
        }
      } catch (error) {
        console.error("An error occured", error);
        alert("Oops, something went wrong!")
      }
  
    };


  return (
    <main className="min-h-dvh bg-slate-50">
      {/* Hero Header */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-12 px-6">
        <div className="max-w-5xl mx-auto text-center md:text-left">
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">
            Study <span style={{ color: Theme.primaryGreen }}>Hive</span> Insights
          </h1>
          <p className="text-slate-600 text-xl max-w-2xl leading-relaxed">
            Elevate your academic journey with evidence-based strategies and subject-specific guides from top educators.
          </p>
        </div>
      </section>

      {/* Insights Feed */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <div className="grid gap-10">
          {studyInsights.map((insight) => (
            <article 
              key={tip.postId} 
              className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="p-8 md:p-10">

                    {/* Delete Button - Top Right */}
                    {
                        session?.user?.id == tip.postId ?
                        <button
                            onClick={() => handleDelete(tip.id)}
                            className="absolute top-6 right-6 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            title="Delete Tip"
                                >
                                        <FiTrash2 size={20} />
                                </button> : null
                                }

                {/* Meta Header */}
                <div className="flex justify-between items-center mb-6">
                  <span 
                    className="px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white"
                    style={{ backgroundColor: Theme.primaryGreen }}
                  >
                    {insight.category}
                  </span>
                  <span className="text-slate-400 font-bold text-xs uppercase tracking-tighter">
                    {insight.readTime}
                  </span>
                </div>

                {/* Title & Body */}
                <h2 className="text-3xl font-black text-slate-900 mb-5 group-hover:text-emerald-600 transition-colors cursor-pointer">
                  {insight.title}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {insight.content}
                </p>

                {/* Pro-Tip Box: Using a "Hive" yellow/green aesthetic */}
                <div 
                  className="bg-emerald-50 border-l-8 p-6 rounded-2xl mb-8" 
                  style={{ borderColor: Theme.secondaryGreen }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">💡</span>
                    <h4 className="text-sm font-black text-emerald-900 uppercase tracking-tight">Study Hive Pro-Tip</h4>
                  </div>
                  <p className="text-emerald-800 font-medium italic">
                    {insight.proTip}
                  </p>
                </div>

                {/* Footer: Contributor Info */}
                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-2xl rotate-3 overflow-hidden border-2 border-white shadow-md">
                      <Image 
                        src={insight.contributorImg} 
                        alt={insight.contributor} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-md font-black text-slate-900">{insight.contributor}</p>
                      <p className="text-xs text-slate-500 font-medium">Verified Academic Contributor</p>
                    </div>
                  </div>
                  
                  <Link 
                    href={`/insights/${insight.id}`}
                    style={{ color: Theme.primaryGreen }}
                    className="flex items-center gap-2 font-black text-sm uppercase tracking-wider hover:translate-x-2 transition-transform"
                  >
                    Explore Deep Dive <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default StudyHiveResources;