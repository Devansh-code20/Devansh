import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  BookOpen,
  Search,
  Clock,
  Users,
  Database,
  Wifi,
  Coffee,
  ArrowRight,
  CheckCircle,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Library Services
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              ISMT College <span className="text-primary">Library</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              Your gateway to knowledge with extensive collections, digital resources, and collaborative study spaces
              designed to support your academic success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#catalog-search">
                  Search Catalog <Search className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#digital-resources">Digital Resources</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Library Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">50,000+</div>
              <div className="text-sm text-muted-foreground">Books & Journals</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground">Digital Databases</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">500</div>
              <div className="text-sm text-muted-foreground">Study Seats</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Online Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Search */}
      <section id="catalog-search" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Library Catalog</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Search our comprehensive collection of books, journals, and digital resources.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">Search Library Resources</CardTitle>
                <CardDescription className="text-center">
                  Find books, articles, databases, and more from our extensive collection
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search by title, author, subject, or keyword..." className="pl-10" />
                  </div>
                  <Button size="lg">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>

                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">All Resources</TabsTrigger>
                    <TabsTrigger value="books">Books</TabsTrigger>
                    <TabsTrigger value="journals">Journals</TabsTrigger>
                    <TabsTrigger value="digital">Digital</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="mt-6">
                    <div className="text-center text-muted-foreground">
                      Enter your search terms above to find resources across all collections
                    </div>
                  </TabsContent>

                  <TabsContent value="books" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold">Popular Books</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <BookOpen className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">Introduction to Computer Science</div>
                            <div className="text-sm text-muted-foreground">Available - 3rd Floor</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <BookOpen className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">Business Strategy Fundamentals</div>
                            <div className="text-sm text-muted-foreground">Available - 2nd Floor</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="journals" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold">Academic Journals</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Database className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">Journal of Computer Science</div>
                            <div className="text-sm text-muted-foreground">Digital Access Available</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Database className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">Business Review Quarterly</div>
                            <div className="text-sm text-muted-foreground">Digital Access Available</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="digital" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold">Digital Resources</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Download className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">IEEE Digital Library</div>
                            <div className="text-sm text-muted-foreground">Full Access Available</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Download className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">JSTOR Academic Collection</div>
                            <div className="text-sm text-muted-foreground">Full Access Available</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services & Facilities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Services & Facilities</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Modern facilities and comprehensive services to support your research and study needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Study Spaces</CardTitle>
                <CardDescription>Quiet and collaborative study areas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Individual study carrels</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Group study rooms</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Silent reading areas</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Reserve Space
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Digital Resources</CardTitle>
                <CardDescription>Access to online databases and e-books</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">25+ academic databases</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">E-book collections</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Online journals</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="#digital-resources">Access Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Research Support</CardTitle>
                <CardDescription>Expert assistance for your research needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Research consultations</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Citation assistance</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Database training</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Book Session
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wifi className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Technology</CardTitle>
                <CardDescription>Modern tech infrastructure and support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">High-speed WiFi</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Computer workstations</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Printing services</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Tech Support
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Comfort Amenities</CardTitle>
                <CardDescription>Comfortable environment for extended study</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Café & vending</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Comfortable seating</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Climate control</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Floor Plans
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Extended Hours</CardTitle>
                <CardDescription>Access when you need it most</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Open until 10 PM</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Weekend access</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">24/7 online resources</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Hours
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Hours & Contact */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-primary" />
                  Library Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Friday</span>
                    <span className="text-muted-foreground">8:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Saturday</span>
                    <span className="text-muted-foreground">10:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span className="text-muted-foreground">12:00 PM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Online Resources</span>
                    <span className="text-muted-foreground">24/7</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Hours may vary during holidays and exam periods. Check our website for updates.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary" />
                  Contact Library
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xs font-medium">📞</span>
                    </div>
                    <div>
                      <div className="font-medium">Phone</div>
                      <div className="text-sm text-muted-foreground">+1 (555) 123-4701</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xs font-medium">✉️</span>
                    </div>
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-sm text-muted-foreground">library@ismtcollege.edu</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xs font-medium">📍</span>
                    </div>
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-muted-foreground">Library Building, Main Campus</div>
                    </div>
                  </div>
                </div>
                <Button className="w-full">
                  Ask a Librarian <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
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
                  <span className="text-sm">123 Education Street, Knowledge City</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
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
