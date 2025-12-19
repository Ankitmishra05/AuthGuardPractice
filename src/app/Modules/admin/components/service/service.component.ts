import { Component } from '@angular/core';

interface Service {
  title: string;
  description: string;
  icon: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}


@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent {

hero = {
    title: 'Our Services',
    subtitle: 'We provide high-quality digital solutions to grow your business.'
  };

  services: Service[] = [
    {
      title: 'Web Development',
      description: 'Scalable, fast and modern web applications.',
      icon: 'bi bi-code-slash'
    },
    {
      title: 'Mobile App Development',
      description: 'Android & iOS apps with smooth performance.',
      icon: 'bi bi-phone'
    },
    {
      title: 'UI/UX Design',
      description: 'User-friendly and visually appealing designs.',
      icon: 'bi bi-palette'
    },
    {
      title: 'Cloud Solutions',
      description: 'Secure and scalable cloud infrastructure.',
      icon: 'bi bi-cloud'
    },
    {
      title: 'Digital Marketing',
      description: 'Grow your brand with data-driven marketing.',
      icon: 'bi bi-megaphone'
    },
    {
      title: 'IT Consulting',
      description: 'Expert guidance for your technology needs.',
      icon: 'bi bi-briefcase'
    }
  ];

  processSteps: ProcessStep[] = [
    {
      step: '01',
      title: 'Planning',
      description: 'Understanding requirements and defining goals.'
    },
    {
      step: '02',
      title: 'Design',
      description: 'Creating wireframes and UI designs.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Building scalable and secure solutions.'
    },
    {
      step: '04',
      title: 'Launch',
      description: 'Testing, deployment and support.'
    }
  ];

  whyChooseUs = [
    'Experienced Professional Team',
    'Modern Technology Stack',
    'On-time Project Delivery',
    '24/7 Support & Maintenance'
  ];


}
