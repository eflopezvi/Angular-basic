import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  user='';
  password='';
  error=false;


  constructor(private router:Router){}

  onSubmit(){
    if(this.user==='admin' && this.password==='123456'){
      localStorage.setItem('logged','true');
      this.router.navigateByUrl('/clients');
    }else{
      this.error=true
    }
  }

}
