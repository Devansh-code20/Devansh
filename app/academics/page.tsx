import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, BookOpen, Users, Award, Clock, MapPin, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Academic Excellence
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Academic <span className="text-primary">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              Discover our comprehensive range of programs designed to prepare you for success in your chosen field with
              cutting-edge curriculum and industry-relevant skills.
            </p>
          </div>
        </div>
      </section>

      {/* Program Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Choose Your Path</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              From undergraduate foundations to advanced research, find the program that matches your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl">Undergraduate Programs</CardTitle>
                <CardDescription className="text-base">
                  Bachelor's degrees that provide strong foundations in your chosen field with hands-on learning
                  experiences.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">3-4 Years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Programs:</span>
                    <span className="font-medium">25+ Options</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Mode:</span>
                    <span className="font-medium">Full-time</span>
                  </div>
                </div>
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground" asChild>
                  <Link href="/academics/undergraduate">
                    Explore Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-secondary/20">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                  <BookOpen className="h-10 w-10 text-secondary" />
                </div>
                <CardTitle className="text-2xl">Postgraduate Programs</CardTitle>
                <CardDescription className="text-base">
                  Master's and doctoral programs for advanced study and specialization in your field of expertise.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">1-3 Years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Programs:</span>
                    <span className="font-medium">15+ Options</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Mode:</span>
                    <span className="font-medium">Full/Part-time</span>
                  </div>
                </div>
                <Button
                  className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                  variant="outline"
                  asChild
                >
                  <Link href="/academics/postgraduate">
                    Explore Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-accent/20">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Award className="h-10 w-10 text-accent" />
                </div>
                <CardTitle className="text-2xl">Professional Courses</CardTitle>
                <CardDescription className="text-base">
                  Industry-focused certifications and diplomas designed for career advancement and skill development.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">6 Months - 2 Years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Programs:</span>
                    <span className="font-medium">20+ Options</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Mode:</span>
                    <span className="font-medium">Flexible</span>
                  </div>
                </div>
                <Button
                  className="w-full group-hover:bg-accent group-hover:text-accent-foreground bg-transparent"
                  variant="outline"
                  asChild
                >
                  <Link href="/academics/professional">
                    Explore Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Most Popular Programs</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Our top-rated programs with high student satisfaction and excellent career outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Undergraduate</Badge>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm ml-1">4.8</span>
                  </div>
                </div>
                <CardTitle>Computer Science & Engineering</CardTitle>
                <CardDescription>
                  Comprehensive program covering software development, AI, machine learning, and cybersecurity.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />4 Years • Full-time
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  120 Students enrolled
                </div>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/undergraduate/computer-science">
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Undergraduate</Badge>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm ml-1">4.7</span>
                  </div>
                </div>
                <CardTitle>Business Administration</CardTitle>
                <CardDescription>
                  Strategic business education with focus on leadership, finance, marketing, and entrepreneurship.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />4 Years • Full-time
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  95 Students enrolled
                </div>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/undergraduate/business-administration">
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">Postgraduate</Badge>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm ml-1">4.9</span>
                  </div>
                </div>
                <CardTitle>Master of Data Science</CardTitle>
                <CardDescription>
                  Advanced program in data analytics, machine learning, and big data technologies.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />2 Years • Full-time
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  45 Students enrolled
                </div>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/postgraduate/data-science">
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose ISMT */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose ISMT Academic Programs?</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Our programs are designed with your success in mind, combining academic rigor with practical application.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Expert Faculty</h3>
              <p className="text-muted-foreground text-pretty">
                Learn from industry professionals and renowned academics with real-world experience.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Modern Curriculum</h3>
              <p className="text-muted-foreground text-pretty">
                Updated programs that reflect current industry trends and future demands.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Industry Partnerships</h3>
              <p className="text-muted-foreground text-pretty">
                Strong connections with leading companies for internships and job placements.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Career Support</h3>
              <p className="text-muted-foreground text-pretty">
                Comprehensive career services from resume building to job placement assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Start Your Academic Journey?</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Explore our programs and take the first step toward your future career.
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
                <Link href="/contact">Get More Info</Link>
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
                  <MapPin className="h-4 w-4" />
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
