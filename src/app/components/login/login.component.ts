import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/Service/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {

   constructor(private auth:AuthService, private router:Router){}

   faLock = faLock

    loginForm = new FormGroup({
    email: new FormControl('',Validators.required),
    password:new FormControl('',Validators.required),
  });

  ngOnInit(): void {
    if(this.auth.isLoggedIn()){
      this.router.navigate(['admin']);
    }
  }

  onsubmit(){
  if(this.loginForm.valid){
    this.auth.login(this.loginForm.value).subscribe(
      ()=>{
        this.router.navigate(['admin']);
      },
      (err:Error)=>{
        alert(err.message);
      }
    );
  }else{
    this.loginForm.markAllAsTouched();
  }
}

}
