import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class User {

  userName : string = 'iyra vishwanath'

  constructor(){
    console.log("the service constructure is runing up and fine")
  }

  getName(){
    return this.userName
  }

  updateName(name : string){
    this.userName = name;
  }
}
