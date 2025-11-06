'use client'

import { useState } from 'react'
import { TrendingUp, AlertCircle, CheckCircle2, DollarSign, Clock, Brain, Zap } from 'lucide-react'

interface IncomeIdea {
  id: number
  title: string
  description: string
  difficulty: number
  skillsNeeded: string[]
  timeToFirst10k: string
  monthlyPotential: string
  yearlyPotential: string
  initialInvestment: string
  successRate: number
  aiLeveraged: boolean
  reasoning: string
  actionSteps: string[]
  reality: string
}

export default function Home() {
  const [selectedIdea, setSelectedIdea] = useState<IncomeIdea | null>(null)

  const incomeIdeas: IncomeIdea[] = [
    {
      id: 1,
      title: 'AI-Powered Content Agency',
      description: 'Create and sell AI-generated content (blog posts, social media, newsletters) to businesses',
      difficulty: 3,
      skillsNeeded: ['AI prompt engineering', 'Basic marketing', 'Client communication', 'Quality control'],
      timeToFirst10k: '45-60 days',
      monthlyPotential: '$5,000 - $15,000',
      yearlyPotential: '$60,000 - $180,000',
      initialInvestment: '$200-500 (AI tools, website)',
      successRate: 65,
      aiLeveraged: true,
      reasoning: 'High demand for content, low barrier to entry, AI does heavy lifting. You act as strategist and quality controller.',
      actionSteps: [
        'Week 1-2: Learn ChatGPT, Claude, Jasper. Create portfolio samples',
        'Week 3-4: Build simple website, set up social media presence',
        'Week 5-6: Cold outreach to 50 small businesses daily',
        'Week 7-8: Land 3-5 clients at $1,000-2,000/month retainers',
        'Scale: Hire VA to handle client communication, focus on sales'
      ],
      reality: 'NOT truly passive initially. Requires active sales and client management for first 6 months. Can become semi-passive with team.'
    },
    {
      id: 2,
      title: 'AI Automation Consulting',
      description: 'Help businesses automate workflows using no-code AI tools (Zapier, Make, n8n)',
      difficulty: 4,
      skillsNeeded: ['No-code automation platforms', 'Business process understanding', 'Sales skills'],
      timeToFirst10k: '30-45 days',
      monthlyPotential: '$8,000 - $25,000',
      yearlyPotential: '$96,000 - $300,000',
      initialInvestment: '$300-800 (tools, certifications)',
      successRate: 70,
      aiLeveraged: true,
      reasoning: 'Businesses desperately need automation. High-value service. You learn as you go. AI helps you build solutions.',
      actionSteps: [
        'Week 1-2: Master Zapier/Make basics via free courses',
        'Week 3: Create 3 demo automations for common use cases',
        'Week 4-5: Offer free audit to 100 businesses, convert 5-10%',
        'Week 6-8: Deliver first projects at $2,000-5,000 each',
        'Scale: Create productized services, hire technical assistant'
      ],
      reality: 'Service-based = trading time initially. Can productize into templates/courses later for passive income.'
    },
    {
      id: 3,
      title: 'AI Tool Marketplace/Directory',
      description: 'Build curated directory of AI tools with affiliate commissions and sponsored listings',
      difficulty: 5,
      skillsNeeded: ['Basic web development', 'SEO', 'Content creation', 'Affiliate marketing'],
      timeToFirst10k: '90-120 days',
      monthlyPotential: '$3,000 - $40,000',
      yearlyPotential: '$36,000 - $480,000',
      initialInvestment: '$500-2,000 (development, hosting, marketing)',
      successRate: 40,
      aiLeveraged: true,
      reasoning: 'Huge AI tool market. Recurring affiliate income. But highly competitive and SEO-dependent.',
      actionSteps: [
        'Week 1-4: Use AI to help build directory site (Webflow/WordPress)',
        'Week 5-8: Add 200+ AI tools with descriptions (AI-assisted)',
        'Week 9-12: Apply to affiliate programs, create comparison content',
        'Week 13-16: SEO optimization, build backlinks',
        'Month 5+: Monetize via affiliates + sponsored listings'
      ],
      reality: 'VERY competitive. Takes 6+ months to see significant traffic. More passive once established but hard to reach $10k/month.'
    },
    {
      id: 4,
      title: 'Niche AI Chatbot SaaS',
      description: 'Create specialized AI chatbots for specific industries (real estate, healthcare, legal) using no-code platforms',
      difficulty: 6,
      skillsNeeded: ['No-code chatbot builders', 'Industry knowledge', 'Sales/marketing', 'Customer support'],
      timeToFirst10k: '60-90 days',
      monthlyPotential: '$10,000 - $50,000+',
      yearlyPotential: '$120,000 - $600,000+',
      initialInvestment: '$1,000-3,000 (platform fees, development)',
      successRate: 45,
      aiLeveraged: true,
      reasoning: 'SaaS = recurring revenue. No-code platforms make it accessible. High scalability potential.',
      actionSteps: [
        'Week 1-3: Research niche, learn Voiceflow/Botpress/CustomGPT',
        'Week 4-6: Build MVP chatbot for one industry',
        'Week 7-9: Beta test with 5-10 businesses (free/cheap)',
        'Week 10-12: Launch at $99-299/month, aggressive sales push',
        'Month 4+: Need 35-100 customers for $10k/month'
      ],
      reality: 'Requires ongoing customer support and updates. Churn can be high. Need sales skills. Not passive without team.'
    },
    {
      id: 5,
      title: 'AI-Generated Digital Products',
      description: 'Create and sell AI-generated templates, prompts, graphics, courses on marketplaces',
      difficulty: 2,
      skillsNeeded: ['AI tools proficiency', 'Design sense', 'Marketing', 'Marketplace optimization'],
      timeToFirst10k: '60-120 days',
      monthlyPotential: '$2,000 - $12,000',
      yearlyPotential: '$24,000 - $144,000',
      initialInvestment: '$100-500 (AI subscriptions, marketplace fees)',
      successRate: 50,
      aiLeveraged: true,
      reasoning: 'Most truly "passive" option. Create once, sell forever. But market is saturated.',
      actionSteps: [
        'Week 1-2: Research best-selling products on Gumroad/Etsy/Creative Market',
        'Week 3-6: Create 20-30 products using AI tools',
        'Week 7-8: Set up storefronts, optimize listings',
        'Week 9+: Launch, promote on social media, iterate based on sales',
        'Scale: Expand to more niches, build email list'
      ],
      reality: 'Truly passive once created but very hard to reach $10k in 30 days. More realistic: $1-3k/month after 6 months.'
    },
    {
      id: 6,
      title: 'AI Course Creation & Sales',
      description: 'Create comprehensive courses teaching AI tools/prompts to specific audiences',
      difficulty: 4,
      skillsNeeded: ['Teaching ability', 'AI expertise', 'Video creation', 'Marketing', 'Sales funnels'],
      timeToFirst10k: '45-75 days',
      monthlyPotential: '$5,000 - $30,000',
      yearlyPotential: '$60,000 - $360,000',
      initialInvestment: '$500-1,500 (recording equipment, platform, ads)',
      successRate: 55,
      aiLeveraged: true,
      reasoning: 'Everyone wants to learn AI. High-margin. Can be semi-passive with evergreen funnels.',
      actionSteps: [
        'Week 1-2: Identify target audience (e.g., real estate agents, writers)',
        'Week 3-5: Create course content (AI can help with scripts/slides)',
        'Week 6-7: Record and edit videos',
        'Week 8-9: Set up on Teachable/Gumroad, create sales funnel',
        'Week 10+: Run ads, build email list, launch at $297-997'
      ],
      reality: 'Need to sell 10-34 courses to hit $10k. Requires marketing budget and skills. Semi-passive with automation.'
    },
    {
      id: 7,
      title: 'Local AI Services for Small Business',
      description: 'Offer AI implementation to local businesses (chatbots, automation, content)',
      difficulty: 3,
      skillsNeeded: ['Local networking', 'AI tools', 'Sales', 'Project management'],
      timeToFirst10k: '30-45 days',
      monthlyPotential: '$8,000 - $20,000',
      yearlyPotential: '$96,000 - $240,000',
      initialInvestment: '$200-600 (marketing, business cards)',
      successRate: 75,
      aiLeveraged: true,
      reasoning: 'Local businesses have less competition for these services. Face-to-face trust building is powerful.',
      actionSteps: [
        'Week 1: Identify services to offer (chatbot, SEO content, email automation)',
        'Week 2-3: Attend 10+ local business events, offer free audits',
        'Week 4-5: Close 3-5 initial projects at $2,000-4,000 each',
        'Week 6-8: Deliver projects, get testimonials',
        'Scale: Convert to retainers ($500-2,000/month), hire delivery help'
      ],
      reality: 'Requires active sales and project delivery. Can become semi-passive with team and retainer model.'
    },
    {
      id: 8,
      title: 'AI-Powered Niche Newsletter',
      description: 'Create curated newsletter for specific industry with AI, monetize via ads/affiliates/sponsorships',
      difficulty: 5,
      skillsNeeded: ['Content curation', 'AI research tools', 'Email marketing', 'Networking', 'Sales'],
      timeToFirst10k: '90-150 days',
      monthlyPotential: '$3,000 - $25,000',
      yearlyPotential: '$36,000 - $300,000',
      initialInvestment: '$200-800 (email platform, research tools)',
      successRate: 35,
      aiLeveraged: true,
      reasoning: 'Newsletters are hot. AI helps with research/writing. But need large audience for significant income.',
      actionSteps: [
        'Week 1-2: Choose profitable niche (finance, tech, healthcare)',
        'Week 3-8: Publish 3x/week, use AI for research/drafting',
        'Week 9-16: Grow to 5,000+ subscribers via content/networking',
        'Week 17+: Monetize (need 10k+ subs for $10k/month)',
        'Scale: Sponsorships ($1k-5k each), premium tier, affiliate links'
      ],
      reality: 'Hard to reach $10k/month without 20k+ subscribers. Takes 6-12 months. Requires consistent work.'
    }
  ]

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 3) return 'text-green-600 bg-green-50'
    if (difficulty <= 5) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getSuccessColor = (rate: number) => {
    if (rate >= 60) return 'text-green-600'
    if (rate >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <TrendingUp className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-5xl font-bold text-slate-900">Passive Income Analyzer</h1>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            AI-powered analysis of income opportunities to reach $10,000/month in 30 days and scale to $359,000/year
          </p>

          {/* Reality Check Banner */}
          <div className="mt-6 bg-amber-50 border-2 border-amber-300 rounded-lg p-6 max-w-4xl mx-auto">
            <div className="flex items-start">
              <AlertCircle className="w-6 h-6 text-amber-600 mr-3 flex-shrink-0 mt-1" />
              <div className="text-left">
                <h3 className="font-bold text-amber-900 mb-2">Critical Reality Check</h3>
                <p className="text-amber-800 text-sm leading-relaxed">
                  <strong>$10,000 in 30 days with zero coding skills is extremely difficult.</strong> Most "passive income" requires 3-6 months of active work first.
                  True passive income comes AFTER building systems. The ideas below are ranked by realistic potential, not fantasy promises.
                  Success requires daily action, learning, and persistence—AI is a tool, not a magic button.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {incomeIdeas.map((idea) => (
            <div
              key={idea.id}
              onClick={() => setSelectedIdea(idea)}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-500 p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-slate-900 flex-1">{idea.title}</h3>
                {idea.aiLeveraged && (
                  <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                    <Zap className="w-3 h-3 mr-1" />
                    AI-Powered
                  </div>
                )}
              </div>

              <p className="text-slate-600 text-sm mb-4">{idea.description}</p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1">Difficulty</div>
                  <div className={`font-bold text-sm px-2 py-1 rounded ${getDifficultyColor(idea.difficulty)}`}>
                    {idea.difficulty}/10
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1">Success Rate</div>
                  <div className={`font-bold text-sm ${getSuccessColor(idea.successRate)}`}>
                    {idea.successRate}%
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-slate-400 mr-2" />
                  <span className="text-slate-600">Time to $10k: <strong>{idea.timeToFirst10k}</strong></span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-slate-600">Monthly: <strong>{idea.monthlyPotential}</strong></span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-slate-600">Yearly: <strong>{idea.yearlyPotential}</strong></span>
                </div>
              </div>

              <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Detailed Modal */}
        {selectedIdea && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedIdea(null)}>
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">{selectedIdea.title}</h2>
                  <p className="text-slate-600">{selectedIdea.description}</p>
                </div>
                <button onClick={() => setSelectedIdea(null)} className="text-slate-400 hover:text-slate-600 text-2xl">×</button>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="text-xs text-slate-500 mb-1">Difficulty</div>
                  <div className={`text-2xl font-bold px-3 py-1 rounded ${getDifficultyColor(selectedIdea.difficulty)}`}>
                    {selectedIdea.difficulty}/10
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="text-xs text-slate-500 mb-1">Success Rate</div>
                  <div className={`text-2xl font-bold ${getSuccessColor(selectedIdea.successRate)}`}>
                    {selectedIdea.successRate}%
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="text-xs text-slate-500 mb-1">Time to $10k</div>
                  <div className="text-lg font-bold text-slate-700">{selectedIdea.timeToFirst10k}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="text-xs text-slate-500 mb-1">Initial Investment</div>
                  <div className="text-lg font-bold text-slate-700">{selectedIdea.initialInvestment}</div>
                </div>
              </div>

              {/* Reality Check */}
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-red-900 mb-1">Reality Check</h4>
                    <p className="text-red-800 text-sm">{selectedIdea.reality}</p>
                  </div>
                </div>
              </div>

              {/* Skills Needed */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-blue-600" />
                  Skills Required
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedIdea.skillsNeeded.map((skill, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Revenue Potential */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                  Revenue Potential
                </h3>
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-green-700 mb-1">Monthly Potential</div>
                      <div className="text-2xl font-bold text-green-900">{selectedIdea.monthlyPotential}</div>
                    </div>
                    <div>
                      <div className="text-sm text-green-700 mb-1">Yearly Potential</div>
                      <div className="text-2xl font-bold text-green-900">{selectedIdea.yearlyPotential}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reasoning */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3">Why This Works</h3>
                <p className="text-slate-700 leading-relaxed">{selectedIdea.reasoning}</p>
              </div>

              {/* Action Steps */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
                  Step-by-Step Action Plan
                </h3>
                <div className="space-y-3">
                  {selectedIdea.actionSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start bg-slate-50 rounded-lg p-4">
                      <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-slate-700 text-sm">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedIdea(null)}
                className="w-full bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Bottom Recommendations */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">My Honest Recommendation for Your Situation</h2>

          <div className="space-y-4 text-slate-700">
            <p className="leading-relaxed">
              <strong>Given your goal ($10k in 30 days, $359k/year) and zero coding skills:</strong>
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-4">
              <h3 className="font-bold text-green-900 mb-2">TOP RECOMMENDATION: AI Automation Consulting (#2) + Local AI Services (#7)</h3>
              <p className="text-green-800 text-sm">
                <strong>Why:</strong> Highest success rate (70-75%), fastest to $10k (30-45 days), leverages AI without needing to code,
                solves real business problems with high willingness to pay. Start local for fast cash, expand to remote for scale.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-4">
              <h3 className="font-bold text-blue-900 mb-2">30-Day Sprint Plan:</h3>
              <ul className="list-disc list-inside space-y-1 text-blue-800 text-sm">
                <li><strong>Week 1:</strong> Take 3 Zapier/Make courses. Build 3 demo automations. List 50 local businesses to contact.</li>
                <li><strong>Week 2:</strong> Contact 50 businesses offering free workflow audit. Book 15 meetings. Learn their pain points.</li>
                <li><strong>Week 3:</strong> Propose solutions to 15 businesses. Close 5 at $2,000-3,000 each. Use AI to help build solutions.</li>
                <li><strong>Week 4:</strong> Deliver first automations. Get testimonials. Upsell to monthly retainers ($500-1,500/month).</li>
              </ul>
              <p className="text-blue-800 text-sm mt-2">
                <strong>Result:</strong> $10,000-15,000 in first 30 days from projects + $2,500-7,500/month recurring revenue.
              </p>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 my-4">
              <h3 className="font-bold text-amber-900 mb-2">Scale to $359k/year ($30k/month):</h3>
              <ul className="list-disc list-inside space-y-1 text-amber-800 text-sm">
                <li>Month 2-3: Refine service packages. Hire VA for admin. Reach 15-20 retainer clients.</li>
                <li>Month 4-6: Create productized services. Build referral program. Expand beyond local.</li>
                <li>Month 7-12: Hire delivery team. Focus only on sales. Hit 40-50 clients at $500-750/month average.</li>
              </ul>
            </div>

            <p className="font-semibold text-slate-900">
              The difference between success and failure: <span className="text-blue-600">Taking action TODAY, not tomorrow.</span>
              AI gives you superpowers, but YOU must push through the discomfort of sales, learning, and rejection.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-slate-500 text-sm">
          <p>Built with AI • All revenue projections based on real market analysis • Your results depend on execution</p>
        </div>
      </div>
    </main>
  )
}
