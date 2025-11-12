import { Component } from '@angular/core';
import {RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  constructor(private router:Router){}

  get loggedIn(){
    return localStorage.getItem('logged')==='true';

  }

  logout(){
    localStorage.removeItem('logged');
    this.router.navigateByUrl('/login')
  }
}
