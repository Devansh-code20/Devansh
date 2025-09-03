import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  Calendar,
  FileText,
  DollarSign,
  CheckCircle,
  Clock,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto">
              Admissions 2024
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance">
              Join <span className="text-primary">ISMT College</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
              Start your journey toward academic excellence and career success. Our streamlined admission process makes
              it easy to apply and join our community of learners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#application-form">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#admission-process">View Process</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Important Dates</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Mark your calendar with these key admission deadlines and dates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center border-2 border-primary/20">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Application Opens</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary mb-2">Jan 15, 2024</div>
                <p className="text-sm text-muted-foreground">Online applications begin</p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 border-secondary/20">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-lg">Early Decision</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary mb-2">Mar 31, 2024</div>
                <p className="text-sm text-muted-foreground">Early admission deadline</p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 border-accent/20">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Final Deadline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent mb-2">May 15, 2024</div>
                <p className="text-sm text-muted-foreground">Last date to apply</p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 border-primary/20">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Classes Begin</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary mb-2">Aug 20, 2024</div>
                <p className="text-sm text-muted-foreground">Fall semester starts</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section id="admission-process" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Admission Process</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Follow these simple steps to complete your application to ISMT College.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  1
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Complete Online Application</h3>
                  <p className="text-muted-foreground">
                    Fill out our comprehensive online application form with your personal information, academic history,
                    and program preferences.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  2
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Submit Required Documents</h3>
                  <p className="text-muted-foreground">
                    Upload official transcripts, letters of recommendation, personal statement, and any additional
                    documents required for your chosen program.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  3
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Pay Application Fee</h3>
                  <p className="text-muted-foreground">
                    Submit the non-refundable application fee of $50 through our secure online payment system. Fee
                    waivers available for eligible students.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  4
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Application Review</h3>
                  <p className="text-muted-foreground">
                    Our admissions committee will review your application holistically, considering academic
                    performance, extracurricular activities, and personal qualities.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                  5
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Admission Decision</h3>
                  <p className="text-muted-foreground">
                    Receive your admission decision via email and student portal. Accepted students will receive
                    enrollment instructions and next steps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Requirements */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Eligibility & Requirements</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Review the admission requirements for different program levels.
            </p>
          </div>

          <Tabs defaultValue="undergraduate" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="undergraduate">Undergraduate</TabsTrigger>
              <TabsTrigger value="postgraduate">Postgraduate</TabsTrigger>
              <TabsTrigger value="professional">Professional</TabsTrigger>
            </TabsList>

            <TabsContent value="undergraduate" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="h-5 w-5 mr-2 text-primary" />
                      Academic Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">High School Diploma or equivalent (12th grade)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Minimum 60% aggregate in qualifying examination</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Subject-specific requirements for certain programs</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">English proficiency (TOEFL/IELTS for international students)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Required Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Official high school transcripts</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Letters of recommendation (2)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Personal statement/essay</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Copy of passport/ID</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Passport-size photographs</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="postgraduate" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="h-5 w-5 mr-2 text-primary" />
                      Academic Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Bachelor's degree from recognized university</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Minimum 65% aggregate or equivalent GPA</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Relevant undergraduate degree for specialized programs</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Work experience (preferred for MBA programs)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Required Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Official undergraduate transcripts</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Letters of recommendation (3)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Statement of purpose</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Resume/CV</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Research proposal (for research programs)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="professional" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="h-5 w-5 mr-2 text-primary" />
                      Academic Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">High School Diploma (minimum requirement)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Relevant work experience (preferred)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Basic computer literacy</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Industry-specific prerequisites (varies by program)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Required Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Educational certificates</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Work experience certificates</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Professional references (2)</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-sm">Copy of ID/passport</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Fee Structure</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Transparent pricing for quality education with flexible payment options.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Undergraduate Programs</CardTitle>
                <CardDescription>Annual tuition fees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">$12,000</div>
                  <div className="text-sm text-muted-foreground">per year</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tuition Fee:</span>
                    <span>$10,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lab Fee:</span>
                    <span>$1,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Library Fee:</span>
                    <span>$500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Activity Fee:</span>
                    <span>$500</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-xl">Postgraduate Programs</CardTitle>
                <CardDescription>Annual tuition fees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">$15,000</div>
                  <div className="text-sm text-muted-foreground">per year</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tuition Fee:</span>
                    <span>$13,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Research Fee:</span>
                    <span>$1,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Library Fee:</span>
                    <span>$500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thesis Fee:</span>
                    <span>$500</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Professional Courses</CardTitle>
                <CardDescription>Course fees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">$2,500</div>
                  <div className="text-sm text-muted-foreground">per course</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Course Fee:</span>
                    <span>$2,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Material Fee:</span>
                    <span>$300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Certification:</span>
                    <span>$200</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>6-24 months</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-semibold mb-2">Financial Aid Available</h4>
                    <p className="text-sm text-muted-foreground">
                      We offer scholarships, grants, and flexible payment plans to make quality education accessible.
                      Contact our financial aid office for more information about available options.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Online Application Form</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Complete your application in minutes. All fields marked with * are required.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-center">ISMT College Application</CardTitle>
              <CardDescription className="text-center">
                Please fill out all required information accurately
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <form className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="Enter your first name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Enter your last name" required />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Textarea id="address" placeholder="Enter your complete address" required />
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2">Academic Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="program">Program Level *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select program level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="undergraduate">Undergraduate</SelectItem>
                          <SelectItem value="postgraduate">Postgraduate</SelectItem>
                          <SelectItem value="professional">Professional Course</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="intendedProgram">Intended Program *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your program" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="computer-science">Computer Science</SelectItem>
                          <SelectItem value="business-admin">Business Administration</SelectItem>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="psychology">Psychology</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="previousSchool">Previous School/College *</Label>
                      <Input id="previousSchool" placeholder="Name of your previous institution" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gpa">GPA/Percentage *</Label>
                      <Input id="gpa" placeholder="Your academic performance" required />
                    </div>
                  </div>
                </div>

                {/* Personal Statement */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2">Personal Statement</h3>
                  <div className="space-y-2">
                    <Label htmlFor="statement">Why do you want to join ISMT College? *</Label>
                    <Textarea
                      id="statement"
                      placeholder="Tell us about your goals, interests, and why you chose ISMT College (minimum 200 words)"
                      className="min-h-[120px]"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button type="submit" size="lg" className="flex-1">
                    Submit Application <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" size="lg">
                    Save as Draft
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Need Help with Your Application?</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Our admissions team is here to assist you throughout the application process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Speak with our admissions counselors</p>
                <p className="font-semibold">+1 (555) 123-4567</p>
                <p className="text-sm text-muted-foreground">Mon-Fri: 9 AM - 5 PM</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Get detailed information via email</p>
                <p className="font-semibold">admissions@ismtcollege.edu</p>
                <p className="text-sm text-muted-foreground">Response within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Visit Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Schedule a campus tour</p>
                <p className="font-semibold">123 Education Street</p>
                <p className="text-sm text-muted-foreground">Knowledge City</p>
                <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                  Schedule Visit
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
