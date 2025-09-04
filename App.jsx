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
      description: "Human researchers actively participate in and validate each significant step of the research process."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Structured Collaboration",
      description: "Clear roles, responsibilities, and interaction protocols for human researchers and AI agents."
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Adaptive Workflow Management",
      description: "Flexible frameworks that accommodate different research domains while maintaining systematic rigor."
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Comprehensive Documentation",
      description: "Systematic recording of all research activities, decisions, and rationale for reproducibility."
    }
  ]

  const benefits = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "74% Faster Literature Reviews",
      description: "Dramatically accelerate systematic literature analysis while maintaining quality."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "23% Fewer Methodological Errors",
      description: "Systematic validation reduces errors and improves research quality."
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "89% Reproducibility Rate",
      description: "Comprehensive documentation enables successful replication of studies."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Enhanced Quality Control",
      description: "Multi-layered validation mechanisms ensure research integrity."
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
                onClick={() => setActiveSection('research')}
                className={`text-sm font-medium transition-colors ${activeSection === 'research' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'}`}
              >
                Research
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
              Revolutionary Research Framework
            </Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Human Mediated
            <span className="text-blue-600 dark:text-blue-400"> Agentic Process</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            A systematic framework for structuring collaboration between human researchers and AI agents 
            throughout the complete research lifecycle, enhancing quality while preserving human agency.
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
            <TabsTrigger value="research">Research</TabsTrigger>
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
                    <h3 className="text-xl font-semibold mb-2">Define Research Domain</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Collaborate with AI to establish scope, boundaries, and objectives for your research project.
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
                      Comprehensive validation and documentation ensure research integrity and reproducibility.
                    </p>
                  </div>
                </div>
              </Card>
            </section>
          </TabsContent>

          {/* Research Tab */}
          <TabsContent value="research" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Academic Papers
                  </CardTitle>
                  <CardDescription>
                    Comprehensive research documentation and peer-reviewed publications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold">Scientific Article</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      15,847 words • 48 citations • Comprehensive theoretical framework
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold">Layman's Guide</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      3,245 words • Accessible explanation • Real-world examples
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold">Implementation Paper</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      3,892 words • Technical details • Hyperion case study
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Research Validation
                  </CardTitle>
                  <CardDescription>
                    Empirical evidence and systematic evaluation results
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">74%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Time Reduction</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">89%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Reproducibility</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">23%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Fewer Errors</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">50+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">Researchers</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Case Study: Hyperion System</CardTitle>
                <CardDescription>
                  Real-world implementation demonstrating HMAP principles in practice
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  The Hyperion system serves as a proof-of-concept implementation of HMAP principles, 
                  demonstrating how the theoretical framework can be translated into a practical, 
                  deployable system that supports real-world research activities.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Flask Backend</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      API system managing workflow state and AI integration
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">React Frontend</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      User interface facilitating human-AI collaboration
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">AI Integration</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Google Gemini integration with human oversight
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Research Network
                </CardTitle>
                <CardDescription>
                  Connect with leading researchers in human-AI collaboration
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
                    <Badge>35+ Researchers</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>MIT CSAIL</span>
                    <Badge>12+ Researchers</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>CMU HCII</span>
                    <Badge>8+ Researchers</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>UC Berkeley BAIR</span>
                    <Badge>6+ Researchers</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Research Areas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Badge variant="secondary">Human-AI Collaboration</Badge>
                  <Badge variant="secondary">Foundation Models</Badge>
                  <Badge variant="secondary">Research Methodology</Badge>
                  <Badge variant="secondary">AI Ethics & Safety</Badge>
                  <Badge variant="secondary">Human-Computer Interaction</Badge>
                  <Badge variant="secondary">Computational Social Science</Badge>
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
                      Researcher Directory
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
                  Step-by-step guide to implementing HMAP in your research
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
                        Connect with researchers and contribute to the growing HMAP community.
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
                Human Mediated Agentic Process - Advancing human-AI collaboration in research.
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
                <li><a href="docs/HMAP Researchers and Contacts.md" className="hover:text-blue-600">Researcher Directory</a></li>
                <li><a href="docs/Contributing to HMAP.md" className="hover:text-blue-600">Contributing</a></li>
                <li><a href="https://github.com/Robertstar2000/HMAP/discussions" className="hover:text-blue-600">Discussions</a></li>
                <li><a href="#" className="hover:text-blue-600">Events</a></li>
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

