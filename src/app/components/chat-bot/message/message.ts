import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class Message {
  // text = input()
  // time = input()
  // type: 'incoming' | 'outgoing' = 'incoming'
  @Input() text:string=''
  @Input() time:string=''
  @Input() type:'user' | 'bot' = 'bot';

  protected liked = false;

  toggleLike() {
    this.liked = !this.liked;
  }

  playEnterAnimation() {
    console.log('animate message ✨');
  }
}
