import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html'
})
export class Register {
  f = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private http: HttpClient, private router: Router) {}

  submit() {
    if (this.f.invalid) return alert('Nhập thiếu hoặc sai email!');
    this.http.get<any[]>(`http://localhost:3000/users?email=${this.f.value.email}`).subscribe({
      next: (users) => {
        if (users.length > 0) return alert('Email đã tồn tại!');
        this.http.post('http://localhost:3000/users', this.f.value).subscribe({
          next: () => { alert('Đăng ký OK'); this.router.navigate(['/login']); },
          error: () => alert('Lỗi đăng ký!')
        });
      },
      error: () => alert('Không kết nối được server!')
    });
  }
}