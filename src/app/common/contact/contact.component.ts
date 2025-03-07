import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  lat = 22.4064172;
  long = 69.0750171;
  zoom = 10;
  markers = [
    {
      lat: 12.935600,
      lng: 77.574220,
      label: 'India Sales - Shop No 1, Deepak Arcade, # 228/2, Near BBMP Office, Horamavu Kalkere Road, Jayanti Nagar Circle, Bangalore-560043'
    },
    {
      lat: 13.014790,
      lng: 77.652760,
      label: 'Unique Hardware & Plywood - 19/1B, R.M. Nagar main road, Dodda Banaswadi, Landmark: Near New Baldwin School, Bangalore- 560043'
    }
    ,
    {
      lat: 13.0320863,
      lng: 77.6683743,
      label: 'Siddhi Decor World Co - Shop no 2, site no 500, 80ft Road, Kalkere Main Road, Opp Green Gardenia Restaurant & Bar, Bangalore-560043'
    }
    ,
    {
      lat: 13.0119922,
      lng: 77.6647026,
      label: 'Balaji Hardware & Plywood No 5C 410, Opp to D Mart, Rammurthy nagar main road, Kasturi nagar,Bangalore-560016'
    }
    ,
    {
      lat: 12.9951305,
      lng: 77.6938266,
      label: 'Shree Raghuvanshi Timbers No 106 & 107, Mahadevapura Post,Main road, Beside DSR Bangalore-560048'
    }
    ,
    {
      lat: 12.9824247,
      lng: 77.7543732,
      label: 'Raghuvanshi Home Mart Plot No 1/352-A, Channasandra Main Road Beside DSR Apartment, Channasandra Main Rd, Channasandra, Bengaluru, Karnataka 560067'
    }
    ,
    {
      lat: 13.0409101,
      lng:77.6085027,
      label: 'Akash Plywood -  Kanaka nagar main road (Near Lumbini garden), Errayanapalya post, Bangalore-560045 '
    }
    ,
    {
      lat:13.0553176,
      lng: 77.6000837,
      label: 'Shiv shakti Enterprises #68, NPK main road, Dasarahalli, HA Farm Post, Bangalore-560024 '
    }
    ,
    {
      lat: 13.1706453,
      lng: 77.5512198,
      label: 'Mathrushree Associates  Shop no 1 & 2, Kakolu main road, Rajanukunte, Bengaluru-560064'
    }
    ,
    {
      lat: 13.1358184,
      lng: 77.5649749,
      label: 'Shree Maruthi Hardware Plywood # 49/3, Singanayakanahalli Post, Avalahalli, Yelahanka, Bangalore-560064 '
    }
    ,
    {
      lat:13.165036,
      lng:77.5632221,
      label: 'Laxmi Glass & Plywoods # 11/2, Doddaballapura main road, near HP Petrol Bunk, Rajanukunte, Bangalore-560064 '
    }
    ,
    {
      lat: 12.9950559,
      lng: 77.5480566,
      label: 'Jindal Plywoods  # 28, West of chord road, Manjunatha nagar, 1st stage, 2nd phase, Rajaji nagar, Bangalore-560010'
    }
    ,
    {
      lat: 12.9954215,
      lng: 77.5474969,
      label: 'Chetan Plylam # 108, 40 feet road, Manjunathanagar, West of Chord Road, Bangalore- 560010 '
    }
    ,
    {
      lat: 12.922657,
      lng: 77.6435017,
      label: 'Hindustan Hardware & Plywoods  No 1569, Ground floor, HSR Layout, 1st sector, service road, Outer ring road, Bangalore-560102'
    }
    ,
    {
      lat: 12.9067825,
      lng:77.6334915,
      label: ' Hanuman wood Industries  # 26/1, Mangammanapalya road, Bommanahalli, Bangalore-560068'
    }
    ,
    {
      lat: 12.9068034,
      lng: 77.6334915,
      label: 'Mahadev Plywood & Hardware  # 84/11, Mangammanapalya main road, near Udupi Aramane, Bommanahalli, Bengaluru- 560068'
    }
    ,
    {
      lat: 13.09243,
      lng: 77.63592,
      label: 'Kailash Timber Depot # 12/13, Thirumenahalli village, Hegde Nagar Main road, Near HP Petrol Pump, Jakkur post, Yelahanka Hobli, Bangalore-560064'
    }
    ,
    {
      lat: 13.1042974,
      lng: 77.615691,
      label: 'Byraveshwara Glass, Plywood & Hardware No1, Kogilu main road, opp to kogillu bus stand, Yelahanka, Bangalore- 560064'
    }
  ];

  ngOnInit() {
    navigator.geolocation.getCurrentPosition((position) => {
      // const currentPosition = position.coords;
      // this.lat = currentPosition.latitude;
      // this.long = currentPosition.longitude;
      this.lat = 12.971599;
      this.long = 77.594566;
    })
  }
}
