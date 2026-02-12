import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ChatBot } from './components/chat-bot/chat-bot';
import { Profile } from './components/profile/profile';
import { User } from './Services/user';
import { Header } from "./components/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, ChatBot, Profile, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private userService: User){

  }
  protected readonly title = signal('first-sample-project');
}
