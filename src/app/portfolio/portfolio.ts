import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  images : string []=[
    "imges/poert1.png",
    "imges/port2.png",
    "imges/port3.png",
    "imges/poert1.png",
    "imges/port2.png",
    "imges/port3.png"
  ]
 
  selectedImgSrc: string = ""; 
  lightbBox:boolean=false;

getSrc(src: string) {
  this.selectedImgSrc = src;
  this.lightbBox= true;
  console.log("Selected image:", this.selectedImgSrc);
}
lightContainer(){
  this.lightbBox= false;
}
}
