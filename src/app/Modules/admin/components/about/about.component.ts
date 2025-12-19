import { Component } from '@angular/core';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

interface CompanyInfo {
  title: string;
  description: string;
  mission: string;
  vision: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
companyInfo: CompanyInfo = {
    title: "Welcome to TechNova",
    description: "TechNova is a leading technology company delivering innovative solutions worldwide.",
    mission: "To provide cutting-edge technology solutions that empower businesses and individuals.",
    vision: "To be a global leader in technology innovation and excellence."
  };

  teamMembers: TeamMember[] = [
    {
      name: "Ankit Mishra",
      role: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
      bio: "Ankit is a visionary leader with 10+ years in the tech industry."
    },
    {
      name: "Ruchi Sharma",
      role: "Chief Technology Officer",
      image: "https://randomuser.me/api/portraits/women/21.jpg",
      bio: "Ruchi drives innovation and leads the development team with expertise."
    },
    {
      name: "Neha Singh",
      role: "Lead Designer",
      image: "https://randomuser.me/api/portraits/women/31.jpg",
      bio: "Neha creates stunning designs and ensures a great user experience."
    },
    {
      name: "Rahul Verma",
      role: "Marketing Head",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
      bio: "Rahul builds strong marketing strategies to grow our global presence."
    }
  ];

  constructor() { }

  ngOnInit(): void { }
}
