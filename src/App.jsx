import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  BookOpen, 
  Users, 
  Brain, 
  Zap, 
  Target, 
  CheckCircle, 
  Download, 
  Github, 
  Mail, 
  ExternalLink,
  FileText,
  Lightbulb,
  Settings,
  Shield
} from 'lucide-react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('overview')

  const features = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Systematic Mediation",
      description: "Human experts actively participate in and validate each significant step of the process."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Structured Collaboration",
      description: "Clear roles, responsibilities, and interaction protocols for human experts and AI agents."
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Adaptive Workflow Management",
      description: "Flexible frameworks that accommodate different domains while maintaining systematic rigor."
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Comprehensive Documentation",
      description: "Systematic recording of all activities, decisions, and rationale for reproducibility."
    }
  ]

  const benefits = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Accelerated Timelines",
      description: "Dramatically accelerate complex tasks like literature reviews and data analysis."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Reduced Errors",
      description: "Systematic validation and oversight reduce errors and improve overall quality."
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Improved Reproducibility",
      description: "Comprehensive documentation enables successful replication of processes and outcomes."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Enhanced Quality Control",
      description: "Multi-layered validation mechanisms ensure process integrity and high-quality results."
    }
  ]

  const researchers = [
    { name: "Percy Liang", institution: "Stanford University", area: "Foundation Models" },
    { name: "Fei-Fei Li", institution: "Stanford University", area: "Human-Centered AI" },
    { name: "Chelsea Finn", institution: "Stanford University", area: "Human-Robot Interaction" },
    { name: "Michael Bernstein", institution: "Stanford University", area: "Human-Computer Interaction" },
    { name: "Jeffrey Bigham", institution: "Carnegie Mellon University", area: "Human-AI Collaboration" },
    { name: "Aniket Kittur", institution: "Carnegie Mellon University", area: "Collective Intelligence" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">HMAP</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => setActiveSection('overview')}
                className={`text-sm font-medium transition-colors ${activeSection === 'overview' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveSection('use-cases')}
                className={`text-sm font-medium transition-colors ${activeSection === 'use-cases' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'}`}
              >
                Use Cases
              </button>
              <button 
                onClick={() => setActiveSection('community')}
                className={`text-sm font-medium transition-colors ${activeSection === 'community' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'}`}
              >
                Community
              </button>
              <button 
                onClick={() => setActiveSection('resources')}
                className={`text-sm font-medium transition-colors ${activeSection === 'resources' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'}`}
              >
                Resources
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <a href="https://github.com/Robertstar2000/HMAP" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              <Lightbulb className="h-4 w-4 mr-2" />
              A Revolutionary Framework for Complex Problem-Solving
            </Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Human Mediated
            <span className="text-blue-600 dark:text-blue-400"> Agentic Process</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            A systematic framework for structuring collaboration between human experts and AI agents
            throughout the complete lifecycle of complex tasks, enhancing quality while preserving human agency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
              <a href="https://github.com/Robertstar2000/HMAP/archive/refs/heads/main.zip">
                <Download className="h-5 w-5 mr-2" />
                Download Repository
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="README.md">
                <BookOpen className="h-5 w-5 mr-2" />
                Read Documentation
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="use-cases">Use Cases</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-12">
            {/* Core Principles */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Core Principles
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mx-auto text-blue-600 dark:text-blue-400 mb-4">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Benefits */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Proven Benefits
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-2">
                        <div className="text-green-600 dark:text-green-400">
                          {benefit.icon}
                        </div>
                        <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{benefit.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* How It Works */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                How HMAP Works
              </h2>
              <Card className="p-8">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="text-center">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">1</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Define Domain</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Collaborate with AI to establish scope, boundaries, and objectives for your project.
                    </p>
                  </div>
                  <div className="text-center text-5xl font-thin text-gray-400 dark:text-gray-500">
                    →
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">2</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Systematic Collaboration</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Work through structured workflows with AI assistance while maintaining human oversight at key decision points.
                    </p>
                  </div>
                </div>
                <div className="text-center text-5xl font-thin text-gray-400 dark:text-gray-500 my-4">
                  ↓
                </div>
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="text-center col-start-2">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">3</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Comprehensive validation and documentation ensure integrity and reproducibility.
                    </p>
                  </div>
                </div>
              </Card>
            </section>
          </TabsContent>

          {/* Use Cases Tab */}
          <TabsContent value="use-cases" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Scientific Research</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Accelerate literature reviews, hypothesis generation, and data analysis while ensuring rigor.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Engineering & Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Systematically explore design spaces, manage complex project requirements, and automate documentation.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Drug Discovery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Analyze molecular data, design experiments, and synthesize findings from vast datasets.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Legal & Policy Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Conduct comprehensive case law reviews, analyze regulatory changes, and draft policy documents.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Financial Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Perform systematic market analysis, generate investment theses, and ensure compliance.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Software Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Assist in code review, test case generation, and documentation to improve software quality.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Professional Network
                </CardTitle>
                <CardDescription>
                  Connect with leading experts in human-AI collaboration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {researchers.map((researcher, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <h4 className="font-semibold">{researcher.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{researcher.institution}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {researcher.area}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Complete Directory
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Key Institutions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Stanford HAI</span>
                    <Badge>35+ Experts</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>MIT CSAIL</span>
                    <Badge>12+ Experts</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>CMU HCII</span>
                    <Badge>8+ Experts</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>UC Berkeley BAIR</span>
                    <Badge>6+ Experts</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Application Areas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Badge variant="secondary">Human-AI Collaboration</Badge>
                  <Badge variant="secondary">Foundation Models</Badge>
                  <Badge variant="secondary">Systematic Processes</Badge>
                  <Badge variant="secondary">AI Ethics & Safety</Badge>
                  <Badge variant="secondary">Human-Computer Interaction</Badge>
                  <Badge variant="secondary">Knowledge Work Automation</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Download className="h-5 w-5 mr-2" />
                    Downloads
                  </CardTitle>
                  <CardDescription>
                    Get started with HMAP implementation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="https://github.com/Robertstar2000/HMAP/archive/refs/heads/main.zip">
                      <Github className="h-4 w-4 mr-2" />
                      Complete Repository ZIP
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="papers/scientific-article.md" download>
                      <FileText className="h-4 w-4 mr-2" />
                      Scientific Paper
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="docs/getting-started.md" download>
                      <BookOpen className="h-4 w-4 mr-2" />
                      Implementation Guide
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="docs/HMAP Researchers and Contacts.md" download>
                      <Users className="h-4 w-4 mr-2" />
                      Expert Directory
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <ExternalLink className="h-5 w-5 mr-2" />
                    External Links
                  </CardTitle>
                  <CardDescription>
                    Related resources and references
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="https://github.com/Robertstar2000/Hyperion" target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Hyperion System
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="https://hai.stanford.edu" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Stanford HAI
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="https://crfm.stanford.edu" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Stanford CRFM
                    </a>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <a href="https://www.partnershiponai.org" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Partnership on AI
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Getting Started</CardTitle>
                <CardDescription>
                  Step-by-step guide to implementing HMAP in your work
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Download Repository</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Get the complete HMAP repository with documentation, examples, and implementation guides.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Read Documentation</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Study the theoretical framework and practical implementation guidelines.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 dark:bg-blue-900 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Join Community</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Connect with other professionals and contribute to the growing HMAP community.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-bold">HMAP</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Human Mediated Agentic Process - Advancing human-AI collaboration.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li><a href="README.md" className="hover:text-blue-600">Documentation</a></li>
                <li><a href="papers/scientific-article.md" className="hover:text-blue-600">Research Papers</a></li>
                <li><a href="docs/getting-started.md" className="hover:text-blue-600">Implementation Guide</a></li>
                <li><a href="docs/hyperion_analysis.md" className="hover:text-blue-600">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li><a href="docs/HMAP Researchers and Contacts.md" className="hover:text-blue-600">Expert Directory</a></li>
                <li><a href="docs/Contributing to HMAP.md" className="hover:text-blue-600">Contributing</a></li>
                <li><a href="https://github.com/Robertstar2000/HMAP/discussions" className="hover:text-blue-600">Discussions</a></li>
                <li><a href="https://github.com/Robertstar2000/HMAP/discussions" className="hover:text-blue-600">Events</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <Github className="h-4 w-4 mr-2" />
                  <a href="https://github.com/Robertstar2000/HMAP" className="hover:text-blue-600">GitHub</a>
                </li>
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <a href="mailto:research@hmap.org" className="hover:text-blue-600">research@hmap.org</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-300">
            <p>&copy; 2025 HMAP Research Initiative. Licensed under MIT License.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

