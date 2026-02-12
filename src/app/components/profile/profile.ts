import { Component, ElementRef, input, Output, ViewChild } from '@angular/core';
import { User } from '../../Services/user';
import { Header } from '../header/header';

@Component({
  selector: 'app-profile',
  imports: [Header],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  user : string = ''
  constructor(public userService : User){
    this.user = this.userService.getName()
  }

  isEditing = false;

  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;

  startEdit(){
    this.isEditing = true;

    setTimeout(() => {
      this.nameInput.nativeElement.focus();
      this.nameInput.nativeElement.select();
    });
  }

  saveName(input : HTMLInputElement){
    this.isEditing = false
    this.userService.userName = input.value.trim()
  }

}
