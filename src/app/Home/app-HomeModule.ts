import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';


import {RouterModule} from '@angular/router'
import { MainRoutes } from '../Routing/app.MainRouting';


import { MasterPageComponent } from '../Home/app.MasterComponent';
import { HomeComponent } from '../Home/app.HomeComponent';
import { BaseLogger, ConsoleLogger,DatabaseLogger,ILogger } from '../Utility/app.Logger';



@NgModule({
  declarations: [
    MasterPageComponent,
    HomeComponent

  ],
  imports: [
    RouterModule.forRoot(MainRoutes),
    BrowserModule,
    
    FormsModule
    
  ],
  providers: [
    //provideBrowserGlobalErrorListeners(),
    {
      provide: BaseLogger,
      useClass: ConsoleLogger
    },
    {provide: "1",  useClass: ConsoleLogger},
    {provide: "2",  useClass: DatabaseLogger}

  ],
  bootstrap: [MasterPageComponent]
})
export class AppMainModule { }
