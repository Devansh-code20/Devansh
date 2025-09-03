import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  BookOpen,
  Monitor,
  Heart,
  Briefcase,
  Clock,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Library Services",
    description: "Comprehensive academic resources and research support",
    icon: BookOpen,
    href: "/services/library",
    features: ["Digital Resources", "Research Assistance", "Study Spaces", "24/7 Online Access"],
    stats: { books: "50,000+", journals: "500+", databases: "25+" },
    hours: "Mon-Fri: 8 AM - 10 PM, Sat-Sun: 10 AM - 8 PM",
  },
  {
    title: "IT Support",
    description: "Technical assistance and digital infrastructure support",
    icon: Monitor,
    href: "/services/it-support",
    features: ["Help Desk", "Software Support", "Network Access", "Device Setup"],
    stats: { tickets: "98%", response: "< 2 hours", satisfaction: "4.8/5" },
    hours: "Mon-Fri: 8 AM - 6 PM, Emergency: 24/7",
  },
  {
    title: "Counseling Services",
    description: "Mental health support and academic guidance",
    icon: Heart,
    href: "/services/counseling",
    features: ["Personal Counseling", "Academic Guidance", "Crisis Support", "Group Sessions"],
    stats: { counselors: "15", sessions: "1000+", satisfaction: "4.9/5" },
    hours: "Mon-Fri: 9 AM - 5 PM, Crisis: 24/7",
  },
  {
    title: "Career Services",
    description: "Job placement assistance and career development",
    icon: Briefcase,
    href: "/services/career",
    features: ["Job Placement", "Resume Building", "Interview Prep", "Networking Events"],
    stats: { placement: "95%", employers: "200+", events: "50+" },
    hours: "Mon-Fri: 9 AM - 5 PM",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Student Services
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Supporting Your <span className="text-primary">Success</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              From academic resources to career guidance, our comprehensive student services are designed to support you
              throughout your educational journey and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Services</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Comprehensive support services to enhance your academic experience and prepare you for success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="h-3 w-3 mr-2 text-primary flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Quick Stats:</h4>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {Object.entries(service.stats).map(([key, value], idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="text-lg font-bold text-primary">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        {service.hours}
                      </div>
                    </div>

                    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground" asChild>
                      <Link href={service.href}>
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Quick Access</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Get immediate help with our most requested services and resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Emergency Help</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">24/7 crisis support and emergency assistance</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Call Now
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Online Library</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Access digital resources and databases</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/services/library">Access Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Monitor className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">IT Help Desk</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Submit technical support tickets</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/services/it-support">Get Help</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Job Portal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Browse job opportunities and internships</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/services/career">Browse Jobs</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Hours */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Service Hours</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Find out when our services are available to assist you.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Operating Hours</CardTitle>
                <CardDescription className="text-center">
                  All times are in local timezone. Emergency services available 24/7.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2">Regular Services</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-2 text-primary" />
                          Library
                        </span>
                        <span className="text-sm text-muted-foreground">8 AM - 10 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <Monitor className="h-4 w-4 mr-2 text-primary" />
                          IT Support
                        </span>
                        <span className="text-sm text-muted-foreground">8 AM - 6 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <Heart className="h-4 w-4 mr-2 text-primary" />
                          Counseling
                        </span>
                        <span className="text-sm text-muted-foreground">9 AM - 5 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-2 text-primary" />
                          Career Services
                        </span>
                        <span className="text-sm text-muted-foreground">9 AM - 5 PM</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2">Weekend & Emergency</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Library (Weekend)</span>
                        <span className="text-sm text-muted-foreground">10 AM - 8 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>IT Emergency</span>
                        <span className="text-sm text-muted-foreground">24/7</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Crisis Counseling</span>
                        <span className="text-sm text-muted-foreground">24/7</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Online Resources</span>
                        <span className="text-sm text-muted-foreground">24/7</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Contact Our Services</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Get in touch with the right department for your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Library Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    +1 (555) 123-4701
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-2" />
                    library@ismtcollege.edu
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    Library Building
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Monitor className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>IT Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    +1 (555) 123-4702
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-2" />
                    helpdesk@ismtcollege.edu
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    IT Building, Room 101
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Counseling</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    +1 (555) 123-4703
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-2" />
                    counseling@ismtcollege.edu
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    Student Center, Room 201
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Career Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    +1 (555) 123-4704
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-2" />
                    careers@ismtcollege.edu
                  </div>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    Career Center, Room 102
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Need Help? We're Here for You</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Our dedicated student services team is committed to supporting your success. Don't hesitate to reach out
              whenever you need assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/services/library">Visit Library</Link>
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
