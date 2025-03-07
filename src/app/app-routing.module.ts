import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CatalogComponent } from './common/catalog/catalog.component';
import { ContactComponent } from './common/contact/contact.component';
import { PlaygroundComponent } from './common/playground/playground.component';
import { AboutComponent } from './shared/about/about.component';
import { HomeComponent } from './shared/home/home.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'catalog', component: CatalogComponent },
  { path: 'playground', component: PlaygroundComponent },
  { path: '', component: HomeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
