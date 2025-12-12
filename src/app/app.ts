import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fg_act1_monje_information_');
  title1 = "PERSONAL INFORMATION:";
  name = "GENESIS PAUL P. MONJE";
  age = 20;
  gender = "Male";
  date_of_birth = "April 29, 2005";
  place_of_birth = "Baguio City";
  contact_number = "0985643730";
  address = "Km 6, Asin Rd, Tadiangan, Tuba";
  
  title2 = "EDUCATION:";
  college = "August 2025 - Present <br> Bachelor of Science in Computer Science <br> University of Baguio <br> Baguio City";
  high_school = "August 2022 - 2023 <br> University of Baguio Science High School <br> Baguio City";
  elementary = "August 2018 <br> Visctory Baptist Academy <br> Palma, Urbano <br> Baguio City";
  
  title3 = 'AWARDS & RECOGNITION:';
  awards_awards_and_recognition = '- N/A';

  title4 = 'SKILLS & TALENTS:';
  skill_and_talent_list = '- N/A';
}
