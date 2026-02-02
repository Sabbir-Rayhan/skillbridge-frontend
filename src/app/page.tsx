"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Users, Award, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (search.trim()) {
      router.push(`/tutors?searchTerm=${search}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* SECTION 1: HERO */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Master Any Subject with <span className="text-yellow-300">Expert Tutors</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Find the perfect tutor for 1-on-1 lessons. From Mathematics to Music, 
            unlock your potential today.
          </p>
          
          {/* Search Bar */}
          <div className="bg-white p-2 rounded-full max-w-lg mx-auto flex items-center shadow-2xl">
            <Search className="ml-3 text-gray-400 w-5 h-5" />
            <Input 
              placeholder="What do you want to learn?" 
              className="border-none shadow-none focus-visible:ring-0 text-black h-12 text-md"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button size="lg" className="rounded-full px-8" onClick={handleSearch}>
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS / TRUST */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-primary">5,000+</h3>
            <p className="text-muted-foreground">Active Students</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-primary">1,200+</h3>
            <p className="text-muted-foreground">Expert Tutors</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-primary">4.8/5</h3>
            <p className="text-muted-foreground">Average Rating</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-primary">150+</h3>
            <p className="text-muted-foreground">Subjects</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: POPULAR CATEGORIES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Explore Top Categories</h2>
            <p className="text-muted-foreground">Find expert guidance in the most in-demand subjects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <Link href="/tutors?category=Mathematics" className="group">
              <div className="border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary cursor-pointer bg-white h-full">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Mathematics</h3>
                <p className="text-gray-500 text-sm">Algebra, Calculus, Geometry, and more.</p>
              </div>
            </Link>

            {/* Card 2 */}
            <Link href="/tutors?category=Languages" className="group">
              <div className="border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary cursor-pointer bg-white h-full">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <Users className="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Languages</h3>
                <p className="text-gray-500 text-sm">English, Spanish, French, German.</p>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/tutors?category=Science" className="group">
              <div className="border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary cursor-pointer bg-white h-full">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Award className="w-6 h-6 text-purple-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Science</h3>
                <p className="text-gray-500 text-sm">Physics, Chemistry, Biology.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start learning?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of students and tutors on the world's most trusted learning platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tutors">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
                Find a Tutor
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-black">
                Become a Tutor <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}