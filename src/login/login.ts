import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html'
})
export class Login {
  f = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private http: HttpClient, private router: Router) {}

  submit() {
    if (this.f.invalid) return alert('Nhập thiếu thông tin!');
    const { email, password } = this.f.value;
    this.http.get<any[]>(`http://localhost:3000/users?email=${email}&password=${password}`).subscribe({
      next: (users) => {
        if (users.length === 0) return alert('Sai email hoặc mật khẩu!');
        localStorage.setItem('token', 'logged-in');
        localStorage.setItem('user', JSON.stringify(users[0]));
        alert('Đăng nhập OK');
        this.router.navigate(['/tasks']);
      },
      error: () => alert('Không kết nối được server!')
    });
  }
}