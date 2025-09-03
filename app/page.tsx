import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users, BookOpen, Award, Calendar, MapPin, Phone, Mail, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  Excellence in Education Since 1995
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Welcome to <span className="text-primary">ISMT College</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Empowering minds, shaping futures. Join our community of learners and discover your potential through
                  world-class education and innovative programs.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/admissions">
                    Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/academics">Explore Programs</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img src="/modern-college-campus-with-students.png" alt="ISMT College Campus" className="rounded-lg shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-4 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-semibold">Top Rated College</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">5000+</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">200+</div>
              <div className="text-sm text-muted-foreground">Faculty Members</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Programs</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Featured Academic Programs</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Discover our comprehensive range of programs designed to prepare you for success in your chosen field.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Business Administration</CardTitle>
                <CardDescription>
                  Comprehensive business education with focus on leadership, management, and entrepreneurship.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/business">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Computer Science</CardTitle>
                <CardDescription>
                  Cutting-edge technology education with hands-on experience in software development and AI.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/computer-science">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Social Sciences</CardTitle>
                <CardDescription>
                  Explore human behavior, society, and culture through interdisciplinary approaches.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="group-hover:text-primary" asChild>
                  <Link href="/academics/social-sciences">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Quick Access</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Find what you need quickly with our most popular services and resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Admissions</CardTitle>
                <CardDescription>Start your journey with us. Apply online and join our community.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full" asChild>
                  <Link href="/admissions">Apply Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Library</CardTitle>
                <CardDescription>
                  Access our extensive collection of books, journals, and digital resources.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/services/library">Visit Library</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Student Portal</CardTitle>
                <CardDescription>Access grades, schedules, and important announcements online.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/student-portal">Login</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all hover:scale-105">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Events</CardTitle>
                <CardDescription>Stay updated with upcoming seminars, workshops, and college events.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/news">View Events</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Latest Announcements</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Stay informed with the latest news and updates from ISMT College.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Admissions
                </Badge>
                <CardTitle className="text-lg">Fall 2024 Applications Now Open</CardTitle>
                <CardDescription>
                  Applications for Fall 2024 semester are now being accepted. Early bird discounts available until March
                  31st.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  March 15, 2024
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Events
                </Badge>
                <CardTitle className="text-lg">Annual Tech Conference 2024</CardTitle>
                <CardDescription>
                  Join us for our annual technology conference featuring industry leaders and innovative research
                  presentations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  April 20, 2024
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Achievement
                </Badge>
                <CardTitle className="text-lg">ISMT Students Win National Competition</CardTitle>
                <CardDescription>
                  Our computer science students secured first place in the National Programming Championship 2024.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  March 10, 2024
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link href="/news">
                View All News <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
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
