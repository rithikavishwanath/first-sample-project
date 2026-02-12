import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Message } from './message/message';
import { Prompt } from './prompt/prompt';
import { Header } from '../header/header';


interface ChatMessage {
  text: string;
  time: string;
  type: 'user' | 'bot';
}

@Component({
  selector: 'app-chat-bot',
  imports: [Message, Prompt, Header],
  templateUrl: './chat-bot.html',
  styleUrl: './chat-bot.css'
})

export class ChatBot {
  @ViewChild('chatBody') chatBody!: ElementRef<HTMLDivElement>

  messages: ChatMessage[] = [
    { text: 'heyy 💕', time: '10:32 AM', type: 'user' },
    { text: 'hi!! how are you 🥰', time: '10:33 AM', type: 'bot' },
    { text: 'Do you need my assistance?', time: '10:33 AM', type: 'bot' }
  ];

  onSendMessage(text: string){
    const time = Date().slice(16, 21)

    this.messages.push({
      text,
      time,
      type: 'user'
    });

    setTimeout(() => {
      this.scrollToBottom()
    });
  }

  scrollToBottom() {
    const el = this.chatBody.nativeElement;
    el.scrollTop = el.scrollHeight;
  }
}
