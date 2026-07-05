import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Github, Linkedin, ExternalLink, Play } from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "PPE Detection System",
      description: "Real-time computer vision system for detecting Personal Protective Equipment to ensure workplace safety.",
      tags: ["YOLOv8", "OpenCV", "Real-time Processing"],
      link: "https://github.com/sayedel1",
      videoLink: ""
    },
    {
      title: "Predictive Maintenance for CNC",
      description: "Machine learning model to predict equipment failures using historical sensor data.",
      tags: ["Machine Learning", "Predictive Analytics", "Python"],
      link: "https://github.com/sayedel1/predictive-maintenance",
      videoLink: ""
    },
    {
      title: "Egyptian Sign Language (EGSL)",
      description: "Deep learning model for translating Egyptian Sign Language.",
      tags: ["Deep Learning", "Computer Vision", "MediaPipe"],
      link: "https://github.com/sayedel1/EGSL",
      videoLink: ""
    },
    {
      title: "Image Classification CNN",
      description: "Deep learning model for image classification, distinguishing between day and night images.",
      tags: ["CNN", "TensorFlow", "Image Processing"],
      link: "https://github.com/sayedel1/image-classification_cnn",
      videoLink: ""
    },
    {
      title: "Production Line Automation",
      description: "Computer vision solutions for automating production lines.",
      tags: ["Computer Vision", "Automation", "OpenCV"],
      link: "https://github.com/sayedel1",
      videoLink: ""
    },
    {
      title: "Rainfall Prediction",
      description: "Model to predict rainfall using publicly available NASA datasets.",
      tags: ["Data Analysis", "Prediction", "NASA Data"],
      link: "https://github.com/sayedel1",
      videoLink: ""
    }
  ];

  const skills = {
    "Programming": ["Python", "C++"],
    "ML/DL": ["TensorFlow", "PyTorch", "Neural Networks", "Deep Learning"],
    "Computer Vision": ["OpenCV", "MediaPipe", "YOLOv8", "Object Detection"],
    "Data Science": ["NumPy", "Pandas", "Matplotlib", "Seaborn", "SQL"],
    "Backend": ["FastAPI", "REST APIs", "Async APIs"],
    "Tools": ["Git", "GitHub", "Docker", "Linux"],
    "Mathematics": ["Linear Algebra", "Calculus", "Probability", "Statistics"]
  };

  const certifications = [
    "HCCDA - AI (Huawei Certified ICT Associate)",
    "Machine Learning with Huawei",
    "Deep Learning Specialization",
    "Google Developer Certification",
    "Digitopia Certification",
    "Digital Marketing Certification"
  ];

  const achievements = [
    "NASA Space Apps Challenge Participant",
    "Zagazig University Hackathon (ITI) Participant",
    "Innovegypt Business Program & Ideation Camp Participant"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Elsayed Hamada</h1>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#videos" className="hover:text-primary transition-colors">Videos</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section with Profile */}
      <section id="about" className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                Machine Learning & AI Systems Engineer
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Computer Science student at Zagazig University with expertise in Machine Learning, Deep Learning, and Computer Vision. Passionate about building innovative AI solutions and contributing to cutting-edge technology.
              </p>
              <div className="flex gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  View My Work
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Download CV
                </Button>
              </div>
              <div className="flex gap-6 mt-12">
                <a href="https://github.com/sayedel1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/elsayed-hamada-326777255" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:sayedel162@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
                <img 
                  src="/manus-storage/WhatsAppImage2026-07-05at3.03.07AM_119c10bb.jpeg" 
                  alt="Elsayed Hamada Mohamed" 
                  className="relative w-full max-w-sm rounded-2xl shadow-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 bg-card/30">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold mb-12 text-foreground">Featured Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <Card key={idx} className="bg-card border-border hover:shadow-lg transition-shadow duration-300 p-6">
                <h4 className="text-xl font-bold text-primary mb-3">{project.title}</h4>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm">
                    View Code <ExternalLink size={16} />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold mb-12 text-foreground">Project Videos & Demonstrations</h3>
          <div className="bg-card border border-border rounded-lg p-8">
            <p className="text-muted-foreground mb-6">
              Add links to your project demonstration videos from GitHub. You can upload videos to your GitHub repositories and link them here.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-background/50 rounded-lg border border-border">
                <Play size={24} className="text-accent" />
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Add Your Project Videos</h4>
                  <p className="text-sm text-muted-foreground">Upload demonstration videos to your GitHub repositories and paste the links here</p>
                </div>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Add Video
                </Button>
              </div>
            </div>
            <div className="mt-8 p-6 bg-accent/10 border border-accent/20 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">How to Add Videos:</h4>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-sm">
                <li>Upload your video files to your GitHub repository (in a videos or media folder)</li>
                <li>Get the raw GitHub link to your video file</li>
                <li>Update the projects array in Home.tsx with the videoLink property</li>
                <li>Videos will automatically appear in the project cards</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 bg-card/30">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold mb-12 text-foreground">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-card/50 border border-border rounded-lg p-6">
                <h4 className="text-lg font-bold text-primary mb-4">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, idx) => (
                    <Badge key={idx} variant="outline" className="border-primary/30 text-foreground">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Certifications</h3>
              <ul className="space-y-3">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Achievements</h3>
              <ul className="space-y-3">
                {achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-6 text-foreground">Get In Touch</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
          <div className="flex justify-center gap-4">
            <a href="mailto:sayedel162@gmail.com" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg transition-colors">
              <Mail size={20} />
              Send Email
            </a>
            <a href="https://github.com/sayedel1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg transition-colors">
              <Github size={20} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Elsayed Hamada Mohamed - Machine Learning Engineer | 2026</p>
        </div>
      </footer>
    </div>
  );
}
