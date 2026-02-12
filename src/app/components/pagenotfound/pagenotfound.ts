import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagenotfound',
  imports: [RouterLink],
  templateUrl: './pagenotfound.html',
  styleUrl: './pagenotfound.css'
})
export class Pagenotfound {
  constructor(public router : Router) {}
  goToChatBot(){
    this.router.navigate([''])
  }
}
