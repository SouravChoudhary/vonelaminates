import { Component, ElementRef, ViewChild } from '@angular/core';
import Viewer from 'viewerjs';
import {NgxGalleryOptions} from '@kolkov/ngx-gallery';
import {NgxGalleryImage} from '@kolkov/ngx-gallery';
import {NgxGalleryAnimation} from '@kolkov/ngx-gallery';
@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent {
  pdfSrc:any;
  galleryOptions!: NgxGalleryOptions[];
  galleryImages!: NgxGalleryImage[];

  ngOnInit(): void { 
      this.galleryOptions = [
        {
          width: '600px',
          height: '400px',
          thumbnailsColumns: 4,
          imageAnimation: NgxGalleryAnimation.Slide,
          previewCloseOnClick: true,
          previewCloseOnEsc: true,
          previewBullets: true,
          previewKeyboardNavigation: true,
          previewSwipe: true,
          closeIcon: 'fa fa-times-circle',
          arrowNextIcon: 'fa fa-arrow-circle-right',
          arrowPrevIcon: 'fa fa-arrow-circle-left',
          spinnerIcon: 'fa fa-spinner fa-pulse fa-3x fa-fw'
        },
        // max-width 800
        {
          breakpoint: 800,
          width: '100%',
          height: '600px',
          imagePercent: 80,
          thumbnailsPercent: 20,
          thumbnailsMargin: 20,
          thumbnailMargin: 20,
        
        },
        // max-width 400
        {
          breakpoint: 400,
          preview: false
        }
      ];
  
      this.galleryImages =  [
        {
            small: 'assets/images/gallery/1.jpg',
            medium: 'assets/images/gallery/1.jpg',
            big: 'assets/images/gallery/1.jpg'
        },
        {
            small: 'assets/images/gallery/2.jpg',
            medium:'assets/images/gallery/2.jpg',
            big: 'assets/images/gallery/2.jpg',
        },
        {
            small: 'assets/images/gallery/3.jpg',
            medium: 'assets/images/gallery/3.jpg',
            big: 'assets/images/gallery/3.jpg',
        },
        {
            small: 'assets/images/gallery/4.jpg',
            medium: 'assets/images/gallery/4.jpg',
            big: 'assets/images/gallery/4.jpg',
        },
        {
            small: 'assets/images/gallery/5.jpg',
            medium: 'assets/images/gallery/5.jpg',
            big: 'assets/images/gallery/5.jpg',
        },
        {
            small: 'assets/images/gallery/6.jpg',
            medium: 'assets/images/gallery/6.jpg',
            big: 'assets/images/gallery/6.jpg',
        },
        {
            small: 'assets/images/gallery/7.jpg',
            medium: 'assets/images/gallery/7.jpg',
            big: 'assets/images/gallery/7.jpg',
        },
        {
            small: 'assets/images/gallery/8.jpg',
            medium: 'assets/images/gallery/8.jpg',
            big: 'assets/images/gallery/8.jpg',
        },
        {
            small: 'assets/images/gallery/9.jpg',
            medium: 'assets/images/gallery/9.jpg',
            big: 'assets/images/gallery/9.jpg',
        },
        {
            small: 'assets/images/gallery/10.jpg',
            medium: 'assets/images/gallery/10.jpg',
            big: 'assets/images/gallery/10.jpg',
        },
        {
            small: 'assets/images/gallery/11.jpg',
            medium: 'assets/images/gallery/11.jpg',
            big: 'assets/images/gallery/11.jpg',
        },
        {
            small: 'assets/images/gallery/12.jpg',
            medium: 'assets/images/gallery/12.jpg',
            big: 'assets/images/gallery/12.jpg',
        },
        {
            small: 'assets/images/gallery/13.jpg',
            medium: 'assets/images/gallery/13.jpg',
            big: 'assets/images/gallery/13.jpg',
        },
        {
            small: 'assets/images/gallery/14.jpg',
            medium: 'assets/images/gallery/14.jpg',
            big: 'assets/images/gallery/14.jpg',
        },
        {
            small: 'assets/images/gallery/15.jpg',
            medium: 'assets/images/gallery/15.jpg',
            big: 'assets/images/gallery/15.jpg',
        },
        {
            small: 'assets/images/gallery/16.jpg',
            medium: 'assets/images/gallery/16.jpg',
            big: 'assets/images/gallery/16.jpg',
        },
        {
            small: 'assets/images/gallery/17.jpg',
            medium: 'assets/images/gallery/17.jpg',
            big: 'assets/images/gallery/17.jpg',
        },
        {
            small: 'assets/images/gallery/18.jpg',
            medium: 'assets/images/gallery/18.jpg',
            big: 'assets/images/gallery/18.jpg',
        }
    ];
    }
pdfChangeOnclick=(pdfvalue:any)=>{
    console.log("in in")
this.pdfSrc = '../../assets/pdfs/'+pdfvalue;
}

   
} 
