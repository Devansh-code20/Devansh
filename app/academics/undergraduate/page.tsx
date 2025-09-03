import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Clock, Users, Award, BookOpen, ArrowRight, Star, CheckCircle } from "lucide-react"
import Link from "next/link"

const undergraduatePrograms = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    students: "120",
    rating: "4.8",
    description: "Comprehensive program covering software development, AI, machine learning, and cybersecurity.",
    highlights: ["AI & Machine Learning", "Software Engineering", "Cybersecurity", "Data Structures"],
    careers: ["Software Developer", "Data Scientist", "Cybersecurity Analyst", "AI Engineer"],
  },
  {
    title: "Business Administration",
    duration: "4 Years",
    students: "95",
    rating: "4.7",
    description: "Strategic business education with focus on leadership, finance, marketing, and entrepreneurship.",
    highlights: ["Strategic Management", "Financial Analysis", "Digital Marketing", "Entrepreneurship"],
    careers: ["Business Analyst", "Marketing Manager", "Financial Advisor", "Entrepreneur"],
  },
  {
    title: "Electrical Engineering",
    duration: "4 Years",
    students: "80",
    rating: "4.6",
    description: "Advanced electrical systems, power engineering, and electronics with hands-on laboratory experience.",
    highlights: ["Power Systems", "Electronics", "Control Systems", "Renewable Energy"],
    careers: ["Electrical Engineer", "Power Systems Engineer", "Electronics Designer", "Project Manager"],
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    students: "75",
    rating: "4.5",
    description: "Infrastructure design, construction management, and sustainable building practices.",
    highlights: ["Structural Design", "Construction Management", "Environmental Engineering", "CAD/BIM"],
    careers: ["Civil Engineer", "Construction Manager", "Structural Engineer", "Urban Planner"],
  },
  {
    title: "Psychology",
    duration: "3 Years",
    students: "60",
    rating: "4.7",
    description: "Understanding human behavior, mental processes, and therapeutic interventions.",
    highlights: ["Clinical Psychology", "Cognitive Science", "Research Methods", "Counseling Techniques"],
    careers: ["Clinical Psychologist", "Counselor", "Research Psychologist", "HR Specialist"],
  },
  {
    title: "Mass Communication",
    duration: "3 Years",
    students: "55",
    rating: "4.4",
    description: "Media studies, journalism, digital communication, and content creation.",
    highlights: ["Digital Media", "Journalism", "Public Relations", "Content Strategy"],
    careers: ["Journalist", "Content Creator", "PR Specialist", "Media Producer"],
  },
]

export default function UndergraduatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Undergraduate Programs
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Bachelor's <span className="text-primary">Degrees</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              Build a strong foundation for your career with our comprehensive undergraduate programs designed to
              prepare you for the challenges of tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/admissions">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Get Information</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground">Undergraduate Programs</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">3-4</div>
              <div className="text-sm text-muted-foreground">Years Duration</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Employment Rate</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">1:15</div>
              <div className="text-sm text-muted-foreground">Faculty-Student Ratio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Available Programs</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Choose from our diverse range of undergraduate programs, each designed to provide comprehensive knowledge
              and practical skills.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {undergraduatePrograms.map((program, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">Undergraduate</Badge>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm ml-1">{program.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{program.title}</CardTitle>
                  <CardDescription className="text-base">{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        Duration:
                      </span>
                      <span className="font-medium">{program.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Enrolled:
                      </span>
                      <span className="font-medium">{program.students} Students</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Highlights:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {program.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3 mr-1 text-primary" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Career Opportunities:</h4>
                    <div className="flex flex-wrap gap-1">
                      {program.careers.slice(0, 2).map((career, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {career}
                        </Badge>
                      ))}
                      {program.careers.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{program.careers.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                    variant="outline"
                  >
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Admission Requirements</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                General requirements for undergraduate program admission.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-primary" />
                    Academic Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">High School Diploma or equivalent</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">Minimum GPA of 3.0</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">SAT/ACT scores (if applicable)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">English proficiency test (international students)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-primary" />
                    Application Materials
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">Completed application form</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">Official transcripts</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">Letters of recommendation (2)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm">Personal statement/essay</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Begin Your Undergraduate Journey?</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Join thousands of successful graduates who started their careers with an ISMT College degree.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/admissions">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/contact">Schedule Campus Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">ISMT College</span>
              </div>
              <p className="text-muted-foreground text-pretty">
                Empowering minds and shaping futures through excellence in education since 1995.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/about" className="block text-muted-foreground hover:text-foreground">
                  About Us
                </Link>
                <Link href="/academics" className="block text-muted-foreground hover:text-foreground">
                  Academic Programs
                </Link>
                <Link href="/admissions" className="block text-muted-foreground hover:text-foreground">
                  Admissions
                </Link>
                <Link href="/faculty" className="block text-muted-foreground hover:text-foreground">
                  Faculty
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Student Resources</h3>
              <div className="space-y-2">
                <Link href="/services/library" className="block text-muted-foreground hover:text-foreground">
                  Library
                </Link>
                <Link href="/services/it-support" className="block text-muted-foreground hover:text-foreground">
                  IT Support
                </Link>
                <Link href="/services/counseling" className="block text-muted-foreground hover:text-foreground">
                  Counseling
                </Link>
                <Link href="/services/career" className="block text-muted-foreground hover:text-foreground">
                  Career Services
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Contact Info</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <div className="h-4 w-4" />
                  <span className="text-sm">123 Education Street, Knowledge City</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <div className="h-4 w-4" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <div className="h-4 w-4" />
                  <span className="text-sm">info@ismtcollege.edu</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 ISMT College. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
