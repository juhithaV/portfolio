import { Component, Input, OnInit } from '@angular/core';
import { randomInt } from 'crypto';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})
export class LoaderComponent implements OnInit {

  @Input() isLoading: boolean = true;
  progress: number = 0;
  loadingTime: number = 300;

  ngOnInit() {
    if(this.isLoading){
      this.startLoading();
    }
  }

  startLoading() {
    const interval = setInterval(()=>{
      if(this.progress<100){
        this.progress+=this.progress+Math.floor(Math.random()*7);
      }
      else{
        clearInterval(interval);
        this.isLoading = false;
      }
    },this.loadingTime)
  }

}
