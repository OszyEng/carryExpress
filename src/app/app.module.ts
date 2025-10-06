import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule} from './app-routing.module';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { App } from './app';
import { CreateOrder } from './create-order/create-order';
import { UpdateOrder } from './update-order/update-order';
import { TrackPackage } from './track-package/track-package';

@NgModule({
  imports: [  
    App,
    CreateOrder,
    UpdateOrder,
    TrackPackage,
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }