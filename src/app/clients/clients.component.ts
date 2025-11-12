import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Client {
  name: string;
  email: string;
  phone: string;
  company: string;
}

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {
  loggedIn = localStorage.getItem('logged') == 'true';

  clients: Client[] = JSON.parse(localStorage.getItem('clients') || '[]');
  form: Client = { name: '', email: '', phone: '', company: '' };
  editIndex = -1;

  constructor(private router: Router) {

  }

  save() {
    if (this.editIndex === -1) this.clients.push({ ...this.form });
    else this.clients[this.editIndex] = { ...this.form };
    this.persist();
    this.clear();
  }

  edit(i: number) {
    this.form = { ...this.clients[i] };
    
    this.editIndex = i;
    window.scrollTo({ top: 0, behavior: 'smooth' });

  }

  remove(i: number) {
    if (confirm('¿are you sure to delete?')) {
      this.clients.splice(i, 1);

      this.persist();
    }
  }

  clear() {

    this.form = { name: '', email: '', phone: '', company: '' };

    this.editIndex = -1;
  }

  persist() {


    localStorage.setItem('clients', JSON.stringify(this.clients));

  }

  goLogin() {
    this.router.navigateByUrl('/login');
  }

}
