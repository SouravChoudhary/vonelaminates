import { Component } from '@angular/core';

@Component({
  selector: 'app-playground',
  templateUrl: './playground.component.html',
  styleUrls: ['./playground.component.scss']
})
export class PlaygroundComponent {
  sampleColors =
    [{name:'complement',
      colorScheme: [
        { colorname: "color1", colorCode: '2F1C0D' },
      { colorname: "color2", colorCode: 'bb3d00' },
      { colorname: "color3", colorCode: '9D9B8A' },
      { colorname: "color4", colorCode: '371134' },
      { colorname: "color5", colorCode: '00546A' },
      { colorname: "color6", colorCode: '725c4d' },
      { colorname: "color7", colorCode: '777775' },
      { colorname: "color8", colorCode: 'CB6D83' },
      { colorname: "color9", colorCode: '260D20' },
      { colorname: "color10", colorCode: '90887B' },
      { colorname: "color11", colorCode: '4E0131' },
      { colorname: "color12", colorCode: '04080D' },
      { colorname: "color13", colorCode: '85466C' },
      { colorname: "color14", colorCode: '333537' },
      { colorname: "color15", colorCode: 'F3F3F2' },
      { colorname: "color16", colorCode: '7A6B50' }
     
    ]
    },
    // {name:'subtle',
    // colorScheme: [ 
    //   { colorname: "color2", colorCode: '884a44' },
    //   { colorname: "color3", colorCode: 'aa6355' },
    //   { colorname: "color4", colorCode: '442225' },
    //   { colorname: "color5", colorCode: '221114' }]
    // }
    ]
    templeteImage=[
      {url:'/assets/banner/trans_img1.png',text: 'Solid Sample'},
      {url:'/assets/banner/trans_img2.png',text: 'Solid Sample'},
      {url:'/assets/banner/playground_image2.png',text: 'Solid Sample'},
      {url:'/assets/banner/playground_image.png',text: 'Solid Sample'},
      {url:'/assets/banner/glitter_trans.png',text: 'Glitter Sample'},
    
    ]
   
  selectedColor: any;
  checkmark: boolean = false;
  templateScheme:any;
  backgroundImageUrl:any;
  dummayImagePlaceholder="https://via.placeholder.com/860 ";

  ngOnInit() {

  }
  colorSelect = (color: string, scheme:string) => {
    // this.checkmark= !this.checkmark;
    this.templateScheme=scheme;
    this.selectedColor = color;
  }

  getBackgroundColor = (selectedColor: string) => {
    return '#' + selectedColor
  }
  changeImageUrl(url:string){
    this.backgroundImageUrl=url;
  }
}