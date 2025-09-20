import { Component, Input, OnInit } from '@angular/core';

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

  ngOnInit() {
    if(this.isLoading){
      this.startLoading();
    }
  }

  startLoading() {
    const interval = setInterval(()=>{
      if(this.progress<100){
        this.progress+=5;
      }
      else{
        clearInterval(interval);
      }

      if(this.progress == 100){
        this.isLoading = false;
      }
    },600)
  }

}
