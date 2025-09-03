import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Users, Mail, Phone, MapPin, Search, BookOpen, Award, Star, ArrowRight } from "lucide-react"
import Link from "next/link"

const facultyData = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    title: "Professor & Head of Computer Science",
    department: "Computer Science",
    email: "s.johnson@ismtcollege.edu",
    phone: "+1 (555) 123-4501",
    office: "CS Building, Room 301",
    qualifications: ["Ph.D. Computer Science - MIT", "M.S. Software Engineering - Stanford"],
    specializations: ["Artificial Intelligence", "Machine Learning", "Data Science"],
    experience: "15 years",
    courses: ["Advanced AI", "Machine Learning Fundamentals", "Data Structures"],
    research: "AI applications in healthcare, Natural Language Processing",
    rating: "4.9",
    image: "/placeholder.svg?height=300&width=300&text=Dr.+Sarah+Johnson",
  },
  {
    id: 2,
    name: "Prof. Michael Chen",
    title: "Professor of Business Administration",
    department: "Business",
    email: "m.chen@ismtcollege.edu",
    phone: "+1 (555) 123-4502",
    office: "Business Building, Room 205",
    qualifications: ["Ph.D. Business Administration - Harvard", "MBA Finance - Wharton"],
    specializations: ["Strategic Management", "International Business", "Finance"],
    experience: "18 years",
    courses: ["Strategic Management", "International Business", "Corporate Finance"],
    research: "Global business strategies, Emerging market analysis",
    rating: "4.8",
    image: "/placeholder.svg?height=300&width=300&text=Prof.+Michael+Chen",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    title: "Associate Professor of Psychology",
    department: "Psychology",
    email: "e.rodriguez@ismtcollege.edu",
    phone: "+1 (555) 123-4503",
    office: "Psychology Building, Room 102",
    qualifications: ["Ph.D. Clinical Psychology - UCLA", "M.A. Counseling Psychology - Berkeley"],
    specializations: ["Clinical Psychology", "Cognitive Behavioral Therapy", "Research Methods"],
    experience: "12 years",
    courses: ["Clinical Psychology", "Research Methods", "Abnormal Psychology"],
    research: "Mental health interventions, Cognitive behavioral therapy effectiveness",
    rating: "4.9",
    image: "/placeholder.svg?height=300&width=300&text=Dr.+Emily+Rodriguez",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    title: "Professor of Electrical Engineering",
    department: "Engineering",
    email: "j.wilson@ismtcollege.edu",
    phone: "+1 (555) 123-4504",
    office: "Engineering Building, Room 401",
    qualifications: ["Ph.D. Electrical Engineering - Caltech", "M.S. Electronics - Georgia Tech"],
    specializations: ["Power Systems", "Renewable Energy", "Control Systems"],
    experience: "20 years",
    courses: ["Power Systems", "Control Theory", "Renewable Energy Systems"],
    research: "Smart grid technology, Solar energy optimization",
    rating: "4.7",
    image: "/placeholder.svg?height=300&width=300&text=Dr.+James+Wilson",
  },
  {
    id: 5,
    name: "Dr. Lisa Thompson",
    title: "Assistant Professor of Mass Communication",
    department: "Mass Communication",
    email: "l.thompson@ismtcollege.edu",
    phone: "+1 (555) 123-4505",
    office: "Media Building, Room 201",
    qualifications: ["Ph.D. Media Studies - Columbia", "M.A. Journalism - Northwestern"],
    specializations: ["Digital Media", "Journalism", "Public Relations"],
    experience: "8 years",
    courses: ["Digital Media Production", "Journalism Ethics", "Public Relations"],
    research: "Social media impact on journalism, Digital storytelling",
    rating: "4.6",
    image: "/placeholder.svg?height=300&width=300&text=Dr.+Lisa+Thompson",
  },
  {
    id: 6,
    name: "Dr. Robert Kumar",
    title: "Professor of Civil Engineering",
    department: "Engineering",
    email: "r.kumar@ismtcollege.edu",
    phone: "+1 (555) 123-4506",
    office: "Engineering Building, Room 302",
    qualifications: ["Ph.D. Civil Engineering - UC Berkeley", "M.S. Structural Engineering - Stanford"],
    specializations: ["Structural Engineering", "Construction Management", "Sustainable Design"],
    experience: "16 years",
    courses: ["Structural Analysis", "Construction Management", "Sustainable Engineering"],
    research: "Earthquake-resistant structures, Green building technologies",
    rating: "4.8",
    image: "/placeholder.svg?height=300&width=300&text=Dr.+Robert+Kumar",
  },
]

const staffData = [
  {
    name: "Jennifer Adams",
    title: "Registrar",
    department: "Academic Affairs",
    email: "j.adams@ismtcollege.edu",
    phone: "+1 (555) 123-4601",
    office: "Administration Building, Room 101",
  },
  {
    name: "David Martinez",
    title: "Director of Student Services",
    department: "Student Affairs",
    email: "d.martinez@ismtcollege.edu",
    phone: "+1 (555) 123-4602",
    office: "Student Center, Room 201",
  },
  {
    name: "Susan Lee",
    title: "Head Librarian",
    department: "Library Services",
    email: "s.lee@ismtcollege.edu",
    phone: "+1 (555) 123-4603",
    office: "Library, Room 301",
  },
  {
    name: "Mark Thompson",
    title: "IT Director",
    department: "Information Technology",
    email: "m.thompson@ismtcollege.edu",
    phone: "+1 (555) 123-4604",
    office: "IT Building, Room 101",
  },
  {
    name: "Rachel Green",
    title: "Career Services Coordinator",
    department: "Career Services",
    email: "r.green@ismtcollege.edu",
    phone: "+1 (555) 123-4605",
    office: "Career Center, Room 102",
  },
  {
    name: "Thomas Brown",
    title: "Financial Aid Officer",
    department: "Financial Aid",
    email: "t.brown@ismtcollege.edu",
    phone: "+1 (555) 123-4606",
    office: "Administration Building, Room 205",
  },
]

export default function FacultyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Faculty & Staff
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Meet Our <span className="text-primary">Expert Team</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              Our distinguished faculty and dedicated staff are committed to providing exceptional education and support
              to help you achieve your academic and career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">200+</div>
              <div className="text-sm text-muted-foreground">Faculty Members</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">85%</div>
              <div className="text-sm text-muted-foreground">Hold Ph.D. Degrees</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">15:1</div>
              <div className="text-sm text-muted-foreground">Student-Faculty Ratio</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Find Faculty & Staff</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Search by name, department, or specialization to find the right person.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name, specialization, or keyword..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="computer-science">Computer Science</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="psychology">Psychology</SelectItem>
                  <SelectItem value="mass-communication">Mass Communication</SelectItem>
                </SelectContent>
              </Select>
              <Button>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty and Staff Tabs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="faculty" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="staff">Staff</TabsTrigger>
            </TabsList>

            <TabsContent value="faculty" className="mt-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {facultyData.map((faculty) => (
                  <Card key={faculty.id} className="group hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardHeader className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-muted">
                        <img
                          src={faculty.image || "/placeholder.svg"}
                          alt={faculty.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-center mb-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm ml-1">{faculty.rating}</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {faculty.name}
                      </CardTitle>
                      <CardDescription className="text-base font-medium">{faculty.title}</CardDescription>
                      <Badge variant="secondary" className="w-fit mx-auto">
                        {faculty.department}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Specializations:</h4>
                        <div className="flex flex-wrap gap-1">
                          {faculty.specializations.slice(0, 2).map((spec, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                          {faculty.specializations.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{faculty.specializations.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Experience:</h4>
                        <p className="text-sm text-muted-foreground">{faculty.experience}</p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Contact:</h4>
                        <div className="space-y-1">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Mail className="h-3 w-3 mr-2" />
                            {faculty.email}
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Phone className="h-3 w-3 mr-2" />
                            {faculty.phone}
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-2" />
                            {faculty.office}
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                      >
                        View Full Profile <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Faculty <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="staff" className="mt-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {staffData.map((staff, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="h-10 w-10 text-primary" />
                      </div>
                      <CardTitle className="text-lg text-center">{staff.name}</CardTitle>
                      <CardDescription className="text-center font-medium">{staff.title}</CardDescription>
                      <Badge variant="secondary" className="w-fit mx-auto">
                        {staff.department}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Contact Information:</h4>
                        <div className="space-y-1">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Mail className="h-3 w-3 mr-2 flex-shrink-0" />
                            <span className="break-all">{staff.email}</span>
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Phone className="h-3 w-3 mr-2 flex-shrink-0" />
                            {staff.phone}
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-2 flex-shrink-0" />
                            {staff.office}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Contact <Mail className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Academic Departments</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explore our academic departments and their distinguished faculty members.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Computer Science</CardTitle>
                <CardDescription>Leading-edge research and education in computing technologies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Faculty:</span>
                    <span className="font-medium">25 Members</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Programs:</span>
                    <span className="font-medium">5 Degrees</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Research Areas:</span>
                    <span className="font-medium">AI, ML, Cybersecurity</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  View Department
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Business Administration</CardTitle>
                <CardDescription>Comprehensive business education with global perspective</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Faculty:</span>
                    <span className="font-medium">20 Members</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Programs:</span>
                    <span className="font-medium">4 Degrees</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Research Areas:</span>
                    <span className="font-medium">Strategy, Finance, Marketing</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  View Department
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Engineering</CardTitle>
                <CardDescription>Innovation-driven engineering education and research</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Faculty:</span>
                    <span className="font-medium">35 Members</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Programs:</span>
                    <span className="font-medium">6 Degrees</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Research Areas:</span>
                    <span className="font-medium">Civil, Electrical, Mechanical</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  View Department
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Connect with Our Faculty</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Our faculty members are always available to guide and mentor students. Reach out to discuss your academic
              interests and career goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Contact Faculty <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/academics">View Programs</Link>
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
