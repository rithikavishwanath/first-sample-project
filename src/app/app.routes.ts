import { Routes } from '@angular/router';
import { ChatBot } from './components/chat-bot/chat-bot';
import { Profile } from './components/profile/profile';
import { Pagenotfound } from './components/pagenotfound/pagenotfound';

export const routes: Routes = [
  {path:"", component: ChatBot},
  {path:"profile", component: Profile},
  {path: "**" , component: Pagenotfound}
  // {path: "**" , redirectTo: ''}
];
