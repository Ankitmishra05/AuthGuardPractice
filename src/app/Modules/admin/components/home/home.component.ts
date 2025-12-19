import { Component } from '@angular/core';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Service {
  title: string;
  description: string;
  image: string;
}


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

   heroData = {
    title: 'Build Powerful Digital Solutions',
    subtitle: 'We design, develop and deliver high-quality software solutions.',
    buttonText: 'Get Started'
  };

  features: Feature[] = [
    {
      icon: 'bi bi-lightning',
      title: 'Fast Performance',
      description: 'Optimized solutions with blazing fast speed.'
    },
    {
      icon: 'bi bi-shield-check',
      title: 'Secure',
      description: 'Top-level security practices and data protection.'
    },
    {
      icon: 'bi bi-phone',
      title: 'Responsive Design',
      description: 'Perfect experience on all devices.'
    }
  ];

  stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '300+', label: 'Happy Clients' },
    { value: '10+', label: 'Years Experience' },
    { value: '24/7', label: 'Support' }
  ];

  services: Service[] = [
    {
      title: 'Web Development',
      description: 'Modern and scalable web applications.',
      image: 'https://picsum.photos/400/250?1'
    },
    {
      title: 'Mobile Apps',
      description: 'Android & iOS mobile application development.',
      image: 'https://picsum.photos/400/250?2'
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered and modern designs.',
      image: 'https://picsum.photos/400/250?3'
    }
  ];

}
