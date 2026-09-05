"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Tag,
  TrendingUp,
  Briefcase,
  Building2,
  Heart,
  Scale,
  Users,
  BarChart3,
  Zap,
  Shield,
} from "lucide-react";

const caseStudies = [
  {
    id: 1,
    slug: "global-construction-firm-esignature",
    title: "How a Global Construction Firm Cut Document Approval Time by 74% with SpaceSign",
    excerpt:
      "A leading construction company with 12,000+ employees deployed SpaceSign across 200+ project sites, reducing document approval cycles from 5.2 days to 1.3 days and saving $2.4M annually.",
    category: "Construction",
    categoryColor: "bg-amber-100 text-amber-700",
    client: "Turner & Howard Construction Group",
    industry: "Construction",
    date: "August 12, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    icon: Building2,
    tags: ["Construction", "Document Automation", "Enterprise", "ROI", "Workflow Efficiency"],
    keyResults: [
      { value: "74%", label: "Faster Approvals" },
      { value: "$2.4M", label: "Annual Savings" },
      { value: "89%", label: "Fewer Errors" },
    ],
  },
  {
    id: 2,
    slug: "midwest-healthcare-network-hipaa",
    title: "Midwest Healthcare Network Achieves 100% HIPAA Compliance with SpaceSign",
    excerpt:
      "A 45-facility healthcare network deployed SpaceSign to digitize patient consent forms, reducing consent completion time by 68% and achieving zero audit findings.",
    category: "Healthcare",
    categoryColor: "bg-pink-100 text-pink-700",
    client: "Heartland Regional Health Network",
    industry: "Healthcare",
    date: "July 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    icon: Heart,
    tags: ["Healthcare", "HIPAA Compliance", "Patient Consent", "Digital Transformation", "AI Analysis"],
    keyResults: [
      { value: "100%", label: "HIPAA Compliance" },
      { value: "68%", label: "Faster Consent" },
      { value: "$1.8M", label: "Cost Avoidance" },
    ],
  },
  {
    id: 3,
    slug: "law-firm-contract-analysis-ai",
    title: "How a 200-Attorney Law Firm Reduced Contract Review Time by 82%",
    excerpt:
      "A mid-size law firm deployed SpaceSign's AI-powered contract analysis, reducing review time from 4.2 hours to 45 minutes per contract and saving 3,200 billable hours annually.",
    category: "Legal",
    categoryColor: "bg-indigo-100 text-indigo-700",
    client: "Whitfield, Nakamura & Associates",
    industry: "Legal",
    date: "June 15, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    icon: Scale,
    tags: ["Legal", "AI Contract Analysis", "Law Firm", "Document Intelligence", "Productivity"],
    keyResults: [
      { value: "82%", label: "Faster Reviews" },
      { value: "3,200", label: "Hours Saved/Year" },
      { value: "97.3%", label: "AI Accuracy" },
    ],
  },
  {
    id: 4,
    slug: "regional-bank-esignature-compliance",
    title: "How a Regional Bank Cut Loan Closing Time by 63% with AI-Validated Closings",
    excerpt:
      "A $12B regional bank deployed SpaceSign across its lending divisions, reducing loan closing cycles from 11 days to 4 days and achieving zero compliance findings in their next regulatory audit.",
    category: "Financial Services",
    categoryColor: "bg-emerald-100 text-emerald-700",
    client: "Pinnacle Community Bank",
    industry: "Financial Services",
    date: "May 20, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    icon: BarChart3,
    tags: ["Financial Services", "Banking", "Compliance", "Loan Automation", "E-Signature"],
    keyResults: [
      { value: "63%", label: "Faster Closings" },
      { value: "Zero", label: "Audit Findings" },
      { value: "$1.6M", label: "Annual Savings" },
    ],
  },
  {
    id: 5,
    slug: "commercial-real-estate-firm-esignature",
    title: "How a National Real Estate Firm Closed 40% More Deals Per Quarter",
    excerpt:
      "A commercial real estate firm with 35 offices deployed SpaceSign to digitize lease execution, reducing lease cycle time from 21 days to 12 days and enabling agents to manage 40% more deals.",
    category: "Real Estate",
    categoryColor: "bg-orange-100 text-orange-700",
    client: "Meridian Commercial Realty",
    industry: "Real Estate",
    date: "April 10, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    icon: Building2,
    tags: ["Real Estate", "Commercial Leasing", "Document Automation", "Agent Productivity", "E-Signature"],
    keyResults: [
      { value: "40%", label: "More Deals" },
      { value: "43%", label: "Faster Leases" },
      { value: "$3.8M", label: "Revenue Impact" },
    ],
  },
];

const industries = [
  { name: "All Industries", icon: Briefcase, count: caseStudies.length },
  {
    name: "Construction",
    icon: Building2,
    count: caseStudies.filter((c) => c.industry === "Construction").length,
  },
  {
    name: "Financial Services",
    icon: BarChart3,
    count: caseStudies.filter((c) => c.industry === "Financial Services").length,
  },
  {
    name: "Healthcare",
    icon: Heart,
    count: caseStudies.filter((c) => c.industry === "Healthcare").length,
  },
  {
    name: "Legal",
    icon: Scale,
    count: caseStudies.filter((c) => c.industry === "Legal").length,
  },
  {
    name: "Real Estate",
    icon: Building2,
    count: caseStudies.filter((c) => c.industry === "Real Estate").length,
  },
];

export default function CaseStudyListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");

  const filteredStudies = caseStudies.filter((study) => {
    const matchesSearch =
      study.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    const matchesIndustry =
      selectedIndustry === "All Industries" ||
      study.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <BarChart3 className="h-4 w-4" />
              <span>Case Studies</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Real Results from Real Customers
            </h1>

            <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
              See how organizations across construction, healthcare, and legal
              industries are achieving measurable outcomes with SpaceSign's
              AI-powered document intelligence.
            </p>

            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search case studies by industry, company, or metric..."
                  aria-label="Search case studies"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {industries.map((industry) => (
              <button
                key={industry.name}
                onClick={() => setSelectedIndustry(industry.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedIndustry === industry.name
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700"
                }`}
              >
                <industry.icon className="h-4 w-4" />
                {industry.name}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    selectedIndustry === industry.name
                      ? "bg-white/20"
                      : "bg-gray-200"
                  }`}
                >
                  {industry.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedIndustry === "All Industries"
                ? "All Case Studies"
                : selectedIndustry}
              <span className="text-gray-500 font-normal text-lg ml-2">
                ({filteredStudies.length})
              </span>
            </h2>
          </div>

          {filteredStudies.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {filteredStudies.map((study) => (
                <Link
                  key={study.id}
                  href={`/case-studies/${study.slug}`}
                  className="group"
                >
                  <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={study.image}
                        alt={study.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <span
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${study.categoryColor} backdrop-blur-sm`}
                      >
                        {study.category}
                      </span>
                      <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                        {study.icon && (
                          <study.icon className="h-5 w-5 text-purple-600" />
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <p className="text-sm text-purple-600 font-medium mb-2">
                        {study.client}
                      </p>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                        {study.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                        {study.excerpt}
                      </p>

                      {/* Key Results */}
                      <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
                        {study.keyResults.map((result) => (
                          <div key={result.label} className="text-center">
                            <p className="text-lg font-bold text-purple-600">
                              {result.value}
                            </p>
                            <p className="text-xs text-gray-500">
                              {result.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Meta */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {study.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {study.readTime}
                          </span>
                        </div>
                        <span className="text-purple-600 text-sm font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
                          Read <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No case studies found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filter to find what you&apos;re
                looking for.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedIndustry("All Industries");
                }}
                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
            <Zap className="h-4 w-4" />
            <span>Get Started</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Achieve Similar Results?
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            Join hundreds of organizations using SpaceSign to automate document
            workflows, reduce review time, and achieve full compliance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-a-demo"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Book a Demo
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
